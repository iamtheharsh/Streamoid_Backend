export const validateProductRow = (row) => {
  const errors = [];
  const requiredFields = ["sku", "name", "brand", "mrp", "price"];

  requiredFields.forEach((field) => {
    if (!row[field] || row[field].trim() === "") {
      errors.push(`${field} is missing`);
    }
  });

  if (Number(row.price) > Number(row.mrp)) errors.push("price cannot exceed mrp");
  if (Number(row.quantity) < 0) errors.push("quantity cannot be negative");

  return errors;
};
