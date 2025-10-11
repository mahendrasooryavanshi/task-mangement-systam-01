import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<T, any> {
    intercept(context: ExecutionContext, next: CallHandler<T>): Observable<any> {
        const ctx = context.switchToHttp();
        const response = ctx.getResponse();

        return next.handle().pipe(
            map((data: any) => {
                const statusCode = response.statusCode ?? 200;

                // 🟩 Handle "No Content"
                if (statusCode === 204) {
                    return {
                        success: true,
                        statusCode,
                        message: 'No content',
                    };
                }

                // 🟩 Extract custom message if present
                let message: string = 'Success';
                if (data && typeof data === 'object' && 'message' in data) {
                    message = String(data.message);
                    delete data.message;
                }

                // 🟩 Flatten paginated or structured data automatically
                const isPaginated =
                    data &&
                    typeof data === 'object' &&
                    'data' in data &&
                    'total' in data &&
                    'page' in data &&
                    'limit' in data;

                if (isPaginated) {
                    // Example: { data: [...], total, page, limit }
                    return {
                        success: true,
                        statusCode,
                        message,
                        ...data, // flatten to top level
                    };
                }

                // 🟩 Default structure for everything else
                return {
                    success: true,
                    statusCode,
                    message,
                    data,
                };
            }),
        );
    }
}
