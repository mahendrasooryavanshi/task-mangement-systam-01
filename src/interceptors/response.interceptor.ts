// import {
//   Injectable,
//   NestInterceptor,
//   ExecutionContext,
//   CallHandler,
//   HttpStatus,
// } from "@nestjs/common";
// import { Observable, map } from "rxjs";

// // Formats successful responses with consistent structure
// @Injectable()
// export class ResponseInterceptor implements NestInterceptor {
//   intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
//     const ctx = context.switchToHttp();
//     const response = ctx.getResponse();
//     const request = ctx.getRequest();
//     if (request.method === "POST") {
//       response.status(HttpStatus.OK);
//     }
//     return next.handle().pipe(
//       map((data) => ({
//         status: response.statusCode,
//         data: data?.data ? { ...data } : data,
//         message:
//           request.method === "GET"
//             ? "Document retrieved successfully"
//             : data?.message,
//       }))
//     );
//   }
// }
