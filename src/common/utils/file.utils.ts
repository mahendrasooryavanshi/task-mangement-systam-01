// import * as fs from "fs";
// import * as path from "path";
// import { v4 as uuidv4 } from "uuid";
// import { Client } from "basic-ftp";
// import { Readable } from "stream";
// import * as ejs from "ejs";
// import * as puppeteer from "puppeteer";
// import { CreateOrderBillDto } from "src/modules/order/dto/create-order-bill.dto";
// import { asyncWrapper } from "./error-handler.util";
// import axios from "axios";
// import { LocalDate } from "./local-date";

// export async function writeFile(
//   file: Express.Multer.File,
//   entityId: string,
//   entityName: string
// ) {
//   let url;
//   const fileId = uuidv4();
//   const basePath = path.join(__dirname, "..", "..", "..", "public", "media");
//   const entityPath = `${basePath}/${entityName}`;
//   const entityFolder = `${entityPath}/${entityId}`;
//   !fs.existsSync(entityPath) && fs.promises.mkdir(entityPath);
//   !fs.existsSync(entityFolder) && fs.promises.mkdir(entityFolder);
//   let filePath;
//   if (file) {
//     filePath = `${entityPath}/${entityId}/${fileId}.${file.mimetype?.split("/")[1]}`;
//     await fs.promises.writeFile(filePath, file.buffer);
//     url = `${entityId}/${fileId}.${file.mimetype?.split("/")[1]}`;
//     return url;
//   }
// }

// // export async function writeFileToHostinger(
// //   file: Express.Multer.File,
// //   entityId: string,
// //   entityName: string
// // ): Promise<string | undefined> {
// //   return asyncWrapper(async () => {
// //     if (!file) return "";

// //     const fileId = uuidv4();
// //     const ext = file.mimetype.split("/")[1];
// //     const fileName = `${uuidv4()}_${LocalDate.now()}.${ext}`;
// //     const pathSegments = ["demo", entityName, entityId];

// //     const client = new Client();
// //     try {
// //       await client.access({
// //         host: "ftp.evennela.com", // Replace with your FTP host
// //         user: "u946245675.demo946245675", // Your FTP username
// //         password: "[yg1igLezJH0JBo2", // FTP password
// //         secure: false,
// //       });

// //       // Ensure directory structure exists
// //       // Step-by-step directory creation
// //       for (const segment of pathSegments) {
// //         try {
// //           await client.cd(segment);
// //         } catch {
// //           await client.send(`MKD ${segment}`);
// //           await client.cd(segment);
// //         }
// //       }
// //       const files = await client.list();
// //       const existingFile = files.find((f) => f.name === fileName);

// //       if (existingFile) {
// //         console.log(`File ${fileName} exists. Deleting before upload...`);
// //         await client.remove(fileName);
// //       }
// //       // Upload the file into the final directory
// //       await client.uploadFrom(Readable.from(file.buffer), fileName);
// //       return `${entityName}/${entityId}/${fileName}`;
// //     } catch (err) {
// //       console.log("FTP Upload ERROR:", err);
// //       return "";
// //     } finally {
// //       client.close();
// //     }
// //   });
// // }

// export async function writeFileToHostinger(
//   file: Express.Multer.File,
//   entityId: string,
//   entityName: string
// ): Promise<string | undefined> {
//   return asyncWrapper(async () => {
//     if (!file) return "";

//     const fileId = uuidv4();
//     const ext = file.mimetype.split("/")[1];
//     const fileName = `${fileId}_${LocalDate.now()}.${ext}`;

//     // Base path where files should be written
//     const basePath = "/var/www/html/media";
//     const dirPath = path.join(basePath, entityName, entityId);

//     try {
//       // Ensure directory exists
//       await fs.promises.mkdir(dirPath, { recursive: true });

//       // Full file path
//       const fullPath = path.join(dirPath, fileName);

//       // Write buffer to disk
//       await fs.promises.writeFile(fullPath, file.buffer);

//       // Return the public URL path (relative to Apache's DocumentRoot)
//       return `${entityName}/${entityId}/${fileName}`;
//     } catch (err) {
//       console.error("File Write ERROR:", err);
//       return "";
//     }
//   });
// }
// // export async function deleteFileFromHostinger(
// //   storedPath: string
// // ): Promise<boolean> {
// //   const client = new Client();

// //   try {
// //     await client.access({
// //       host: "ftp.evennela.com",
// //       user: "u946245675.demo946245675",
// //       password: "[yg1igLezJH0JBo2",
// //       secure: false,
// //     });

// //     const baseDir = "demo";
// //     const fullDir = path.join(baseDir, path.dirname(storedPath)); // e.g. public_html/demo/orders/6890fa01...
// //     const fileName = path.basename(storedPath); // e.g. 30dc8056-74f5-4378-92cd-5ec0d84df33f.mp4

// //     await client.cd(fullDir); // One-shot navigation
// //     await client.remove(fileName);

// //     return true;
// //   } catch (err) {
// //     console.error("FTP delete error:", err);
// //     return false;
// //   } finally {
// //     client.close();
// //   }
// // }

// export async function deleteFileFromHostinger(
//   storedPath: string
// ): Promise<boolean> {
//   try {
//     // storedPath will be something like: media/orders/6890fa01/file.mp4
//     const basePath = "/var/www/html"; // Apache's DocumentRoot
//     const fullPath = path.join(basePath, storedPath);

//     await fs.promises.unlink(fullPath);
//     return true;
//   } catch (err: any) {
//     if (err.code === "ENOENT") {
//       console.warn("File not found:", storedPath);
//       return false;
//     }
//     console.error("File delete error:", err);
//     return false;
//   }
// }
// export async function generateInvoicePdf(
//   data: CreateOrderBillDto
// ): Promise<string> {
//   const templatePath = path.resolve(
//     process.cwd(),
//     "src",
//     "templates",
//     "invoice.pdf.ejs"
//   );
//   data = JSON.parse(JSON.stringify(data));
//   if (data.order_booking_pics) {
//     const fullUrl = `${process.env.MEDIA_URL}${data.order_booking_pics}`;
//     data.order_booking_pics = await toBase64Image(fullUrl);
//   } else {
//     data.order_booking_pics = "";
//   }
//   const html = await ejs.renderFile(templatePath, data);

//   const browser = await puppeteer.launch({
//     headless: true,
//     executablePath: process.env.CHROMIUM_PATH, // use system chromium
//     args: ["--no-sandbox", "--disable-setuid-sandbox"],
//   });

//   const page = await browser.newPage();
//   await page.setContent(html as string, { waitUntil: "domcontentloaded" });

//   const pdfBuffer = await page.pdf({ format: "A4", printBackground: true });
//   await browser.close();

//   const fileName = `${data?.order_id}`;
//   const fakeMulterFile: Express.Multer.File = {
//     fieldname: "file",
//     originalname: fileName,
//     encoding: "7bit",
//     mimetype: "application/pdf",
//     buffer: Buffer.from(pdfBuffer),
//     size: pdfBuffer.length,
//     destination: "",
//     filename: fileName,
//     path: "",
//     stream: null,
//   };
//   const fileUrl = await writeFileToHostinger(
//     fakeMulterFile,
//     fileName,
//     "invoices"
//   );

//   return fileUrl;
// }

// async function toBase64Image(url: string): Promise<string> {
//   const response = await axios.get(url, { responseType: "arraybuffer" });
//   const mimeType = response.headers["content-type"] || "image/png";
//   const base64 = Buffer.from(response.data, "binary").toString("base64");
//   return `data:${mimeType};base64,${base64}`;
// }
