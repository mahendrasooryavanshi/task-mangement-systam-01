import { ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    async canActivate(context: ExecutionContext) {
        const req = context.switchToHttp().getRequest();

        // Debug request info
        console.log('Request path:', req.path);
        // console.log('Authorization header:', req.headers.authorization);

        // Skip auth for Swagger
        if (req.path.startsWith('/api-docs')) {
            console.log('Swagger path detected, skipping JWT auth');
            return true;
        }

        // Call default passport JWT guard
        const result = (await super.canActivate(context)) as boolean;
        // console.log('canActivate result (super):', result);
        return result;
    }

    handleRequest(err, user, info) {
        // console.log('handleRequest -> err:', err);
        // console.log('handleRequest -> user:', user);
        // console.log('handleRequest -> info:', info);

        if (err || !user) {
            console.log('Unauthorized access detected!');
            throw err || new UnauthorizedException();
        }

        // console.log('User authenticated:', user);
        return user;
    }
}
