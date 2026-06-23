const convertUnitSchema = {
  type: "function",
  function: {
    name: "convert_unit",
    description:
      "Convert a numeric value from one unit to another. Supports temperature (celsius/fahrenheit), distance (kilometer/mile), and weight (kilogram/pound) conversion.",
    parameters: {
      type: "object",
      properties: {
        value: {
          type: "number",
          description: "The numeric value that needs to be converted.",
        },
        from_unit: {
          type: "string",
          description: "The original unit of the value.",
          enum: [
            "celsius",
            "fahrenheit",
            "kilometer",
            "mile",
            "kilogram",
            "pound",
          ],
        },
        to_unit: {
          type: "string",
          description: "The target unit to convert the value into.",
          enum: [
            "celsius",
            "fahrenheit",
            "kilometer",
            "mile",
            "kilogram",
            "pound",
          ],
        },
      },
      required: ["value", "from_unit", "to_unit"],
    },
  },
};

module.exports = convertUnitSchema;
