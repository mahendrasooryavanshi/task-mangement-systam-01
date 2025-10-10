import { LocalDate } from "./local-date";

export function stripTime(date: Date) {
  return new LocalDate(date.getFullYear(), date.getMonth(), date.getDate());
}