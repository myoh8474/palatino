export function required(fields, data) {
  const missing = fields.filter((f) => !String(data?.[f] ?? "").trim());
  return missing;
}

export function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value ?? "").trim());
}

export function isPhone(value) {
  return /^[0-9+\-\s]{7,20}$/.test(String(value ?? "").trim());
}
