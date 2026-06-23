function convertUnit({ value, from_unit, to_unit }) {
  if (from_unit === to_unit) {
    return {
      success: true,
      value,
      from_unit,
      to_unit,
      result: value,
      message: `${value} ${from_unit} is equal to ${value} ${to_unit}.`,
    };
  }

  let result;

  if (from_unit === "celsius" && to_unit === "fahrenheit") {
    result = (value * 9) / 5 + 32;
  } else if (from_unit === "fahrenheit" && to_unit === "celsius") {
    result = ((value - 32) * 5) / 9;
  } else if (from_unit === "kilometer" && to_unit === "mile") {
    result = value * 0.621371;
  } else if (from_unit === "mile" && to_unit === "kilometer") {
    result = value * 1.60934;
  } else if (from_unit === "kilogram" && to_unit === "pound") {
    result = value * 2.20462;
  } else if (from_unit === "pound" && to_unit === "kilogram") {
    result = value * 0.453592;
  } else {
    return {
      success: false,
      error: "UNSUPPORTED_UNIT_CONVERSION",
      message: `Unsupported conversion from ${from_unit} to ${to_unit}.`,
    };
  }

  const roundedResult = Math.round(result * 10000) / 10000;

  return {
    success: true,
    value,
    from_unit,
    to_unit,
    result: roundedResult,
    message: `${value} ${from_unit} is approximately ${roundedResult} ${to_unit}.`,
  };
}

module.exports = convertUnit;
