// // role-header.interceptor.ts
// import {
//   Injectable,
//   NestInterceptor,
//   ExecutionContext,
//   CallHandler,
// } from "@nestjs/common";
// import { Observable, from } from "rxjs";
// import { switchMap } from "rxjs/operators";
// import { InjectModel } from "@nestjs/mongoose";
// import { Model } from "mongoose";
// import { EmployeeModel } from "src/modules/vendor/employee/repositories/employee.model";

// @Injectable()
// export class RoleHeaderInterceptor implements NestInterceptor {
//   constructor(private readonly employeeModel: EmployeeModel) {}

//   intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
//     const req = context.switchToHttp().getRequest();
//     const res = context.switchToHttp().getResponse();
//     const excludedPaths = [
//       "/auth/login",
//       "/auth/forgot-password",
//       "/auth/reset-password",
//       "/vendors/auth/sign-up",
//       "/vendors/auth/validate-otp",
//       "/auth/validate-otp",
//       "/demos/request",
//       "/customers/auth/sign-up"
//     ];

//     // Skip if path matches any excluded one
//     if (excludedPaths.includes(req.path)) {
//       return next.handle();
//     }

//     const userId = req.user?._id; // populated by auth guard

//     return from(this.employeeModel.findByFields({ user: userId })).pipe(
//       switchMap((employee) => {
//         if (employee?.role_id) {
//           res.setHeader("x-role-id", employee.role_id.toString());
//         } else {
//           res.setHeader("x-role-id", req?.user?.scope);
//         }
//         return next.handle();
//       })
//     );
//   }
// }
