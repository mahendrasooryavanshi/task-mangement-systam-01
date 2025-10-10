// import * as crypto from "crypto";

// export function generateOTP() {
//   const digits = "0123456789";
//   let otp = "";

//   for (let i = 0; i <= 5; i++) {
//     const index = Math.floor(Math.random() * digits.length);
//     otp += digits[index];
//   }
//   return otp;
// }

// export function generateRandomToken() {
//   return crypto.randomBytes(32).toString("hex"); // 256-bit random
// }

// export function numberToAlpha(num: number): string {
//   let result = "";
//   while (num > 0) {
//     num--; // adjust because A=1 not 0
//     result = String.fromCharCode(65 + (num % 26)) + result;
//     num = Math.floor(num / 26);
//   }
//   return result;
// }
