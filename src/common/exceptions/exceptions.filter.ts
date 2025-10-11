import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();

        // Default values
        let status = HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Internal server error';
        let errorName = 'InternalServerError';

        // Handle known (Http) exceptions
        if (exception instanceof HttpException) {
            const res: any = exception.getResponse();

            status = exception.getStatus();
            message =
                typeof res === 'string'
                    ? res
                    : res.message || res.error || message;

            errorName = exception.name;
        } else if (exception instanceof Error) {
            // 🟧 Handle generic JS errors
            message = exception.message || message;
            errorName = exception.name;
        }

        // 🟩 Consistent error structure
        const errorResponse = {
            success: false,
            statusCode: status,
            error: errorName,
            message,
            timestamp: new Date().toISOString(),
            path: ctx.getRequest().url,
        };

        response.status(status).json(errorResponse);
    }
}
