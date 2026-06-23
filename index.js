require("dotenv").config();
const readline = require("readline");
const OpenAI = require("openai");
const convertUnit = require("./tools/convertUnit");
const convertUnitSchema = require("./toolSchemas/convertUnitSchema");

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const MODEL = process.env.MODEL || "gpt-4o-mini";

const SYSTEM_PROMPT = `你是一個實用的單位換算助手。使用者會用自然語言詢問單位換算問題，你需要判斷是否需要呼叫 convert_unit 工具來進行換算。

支援的換算類型：
- 溫度：攝氏 (celsius) ↔ 華氏 (fahrenheit)
- 距離：公里 (kilometer) ↔ 英里 (mile)
- 重量：公斤 (kilogram) ↔ 磅 (pound)

回覆時請使用繁體中文，語氣簡潔明瞭。如果使用者詢問不支援的換算，請禮貌說明目前支援的換算類型。`;

const messages = [{ role: "system", content: SYSTEM_PROMPT }];

const tools = [convertUnitSchema];

const toolFunctions = {
  convert_unit: convertUnit,
};

async function chat(userMessage) {
  messages.push({ role: "user", content: userMessage });

  let response = await client.chat.completions.create({
    model: MODEL,
    messages,
    tools,
  });

  let assistantMessage = response.choices[0].message;
  messages.push(assistantMessage);

  while (assistantMessage.tool_calls) {
    for (const toolCall of assistantMessage.tool_calls) {
      const fnName = toolCall.function.name;
      const args = JSON.parse(toolCall.function.arguments);

      console.log(`\n[Tool Call] ${fnName}(${JSON.stringify(args)})`);

      const fn = toolFunctions[fnName];
      const result = fn ? fn(args) : { success: false, error: "UNKNOWN_TOOL" };

      console.log(`[Tool Result] ${JSON.stringify(result)}`);

      messages.push({
        role: "tool",
        tool_call_id: toolCall.id,
        content: JSON.stringify(result),
      });
    }

    response = await client.chat.completions.create({
      model: MODEL,
      messages,
      tools,
    });

    assistantMessage = response.choices[0].message;
    messages.push(assistantMessage);
  }

  return assistantMessage.content;
}

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  console.log("=== 單位換算助手 ===");
  console.log("支援：溫度（攝氏↔華氏）、距離（公里↔英里）、重量（公斤↔磅）");
  console.log('輸入 "exit" 離開\n');

  const askQuestion = () => {
    rl.question("你：", async (input) => {
      const trimmed = input.trim();
      if (!trimmed) return askQuestion();
      if (trimmed.toLowerCase() === "exit") {
        console.log("再見！");
        rl.close();
        return;
      }

      try {
        const reply = await chat(trimmed);
        console.log(`\nAI：${reply}\n`);
      } catch (err) {
        console.error(`\n錯誤：${err.message}\n`);
      }

      askQuestion();
    });
  };

  askQuestion();
}

main();
