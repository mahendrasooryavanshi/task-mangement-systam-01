import {
    HttpException,
    InternalServerErrorException,
    Logger,
} from '@nestjs/common';
// Create a logger instance for error handling
const logger = new Logger('ErrorHandler');
/**
 * Wrapper function to handle async errors.
 * - Logs known HTTP exceptions as warnings.
 * - Logs unexpected errors and throws a generic Internal Server Error.
 */
export function asyncWrapper<T>(
    fn: () => Promise<T>,
    errorMessage = 'An unexpected error occurred',
): Promise<T> {
    return fn().catch((error) => {
        if (error instanceof HttpException) {
            // Log known HTTP exceptions as warnings
            logger.warn(`:warning: ${error.message}`);
            throw error;
        } else {
            throw new InternalServerErrorException({
                message: errorMessage || 'Unknown error',
                statusCode: 500,
                response: error,
            });
        }
    });
}