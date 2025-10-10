import { ArgumentsHost, Catch, ExceptionFilter, HttpException } from "@nestjs/common";
import { Request, Response } from "express";

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: any, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getResponse<Request>();
        const status = exception.getStatus();
        const error = exception.getResponse()
        console.log(status)
        console.log(exception)
        response.status(status).json({
            status: status,
            message: Array.isArray(exception?.response?.message) ? exception?.response?.message?.join(", ") : exception?.response?.message,
            error: error["message"]
        });
    }
}