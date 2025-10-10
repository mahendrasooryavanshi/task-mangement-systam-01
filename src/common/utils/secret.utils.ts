import { LocalDate } from "./local-date";

export function generateCode(name: string) {
  const initials = name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .join("");

  const suffix = LocalDate.now().toString().slice(-5); // last 5 digits of timestamp
  return `${initials}-${suffix}`;
}
export function generateAlphaNumericId() {
  // Example: A1B9, 4 alphanumeric chars
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 4; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}
