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

                if (statusCode === 204) {
                    return {
                        success: true,
                        statusCode,
                        message: 'No content',
                    };
                }

                // ✅ Safe extraction of message
                let message: string = 'Success';
                if (data && typeof data === 'object' && 'message' in data) {
                    message = String(data.message);
                    delete data.message;
                }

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
