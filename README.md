# Unit Converter Function Calling Tool

單位換算 AI Agent — 使用 OpenAI Function Calling 實作單位轉換工具。

AI 助手能理解自然語言問題，擷取數值與單位，呼叫 `convert_unit` 工具，並回傳換算結果。

## 支援的換算類型

| 類型 | 單位 | 範例 |
|------|------|------|
| 溫度 | 攝氏 (celsius) ↔ 華氏 (fahrenheit) | 25°C → 77°F |
| 距離 | 公里 (kilometer) ↔ 英里 (mile) | 10 km → 6.2137 miles |
| 重量 | 公斤 (kilogram) ↔ 磅 (pound) | 70 kg → 154.3234 lb |

## 安裝與執行

```bash
# 安裝相依套件
npm install

# 複製環境變數檔並填入 API Key
cp .env.example .env

# 啟動程式
npm start
```

## 專案結構

```
unit-converter-agent/
├── tools/
│   └── convertUnit.js        # 單位換算邏輯
├── toolSchemas/
│   └── convertUnitSchema.js   # Function Calling JSON Schema 定義
├── index.js                   # 主程式（註冊工具、接收輸入、呼叫 AI）
├── .env.example               # 環境變數範例
├── package.json
└── README.md
```

## 工具定義（JSON Schema）

```json
{
  "type": "function",
  "function": {
    "name": "convert_unit",
    "description": "Convert a numeric value from one unit to another.",
    "parameters": {
      "type": "object",
      "properties": {
        "value": { "type": "number" },
        "from_unit": { "type": "string", "enum": ["celsius","fahrenheit","kilometer","mile","kilogram","pound"] },
        "to_unit": { "type": "string", "enum": ["celsius","fahrenheit","kilometer","mile","kilogram","pound"] }
      },
      "required": ["value", "from_unit", "to_unit"]
    }
  }
}
```

## 測試案例

### 正常換算

| 問題 | 工具參數 | 預期結果 |
|------|----------|----------|
| 25 度 C 是華氏幾度？ | `value: 25, from_unit: celsius, to_unit: fahrenheit` | 77°F |
| 10 公里等於幾英里？ | `value: 10, from_unit: kilometer, to_unit: mile` | 6.2137 miles |
| 70 公斤是幾磅？ | `value: 70, from_unit: kilogram, to_unit: pound` | 154.3234 lb |

### 錯誤處理

| 問題 | 預期結果 |
|------|----------|
| 10 公斤等於幾公里？ | 回傳不支援此單位換算 |
| 100 華氏是攝氏幾度？ | 約 37.7778°C |
| 3 英里等於幾公里？ | 約 4.828 km |

## 測試截圖

請參閱 `test-result/` 資料夾中的測試截圖。
