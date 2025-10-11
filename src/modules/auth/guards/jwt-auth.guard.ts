import { ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthGuard } from "@nestjs/passport";

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    canActivate(context: ExecutionContext) {
        const req = context.switchToHttp().getRequest();

        // Step 1: Debug request path
        console.log('Request path:', req.path);
        console.log('Authorization header:', req.headers.authorization);

        // Allow Swagger (or any path you want)
        if (req.path.startsWith('/api-docs')) {
            console.log('Swagger path detected, skipping JWT auth');
            return true;
        }

        // Step 2: Call default passport JWT canActivate
        const result = super.canActivate(context);
        console.log('canActivate result (super):', result);
        return result;
    }

    handleRequest(err, user, info) {
        // Step 3: Debug incoming passport response
        console.log('handleRequest -> err:', err);
        console.log('handleRequest -> user:', user);
        console.log('handleRequest -> info:', info);

        if (err || !user) {
            console.log('Unauthorized access detected!');
            throw err || new UnauthorizedException();
        }

        console.log('User authenticated:', user);
        return user;
    }
}
