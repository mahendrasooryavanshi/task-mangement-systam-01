import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    canActivate(context: ExecutionContext) {

        const req = context.switchToHttp().getRequest();
        console.log('🔐 JwtAuthGuard triggered for path:', req.path);
        console.log('🔐 Authorization header:', req.headers.authorization);
        // Allow Swagger (or any path you want)
        if (req.path.startsWith('/api-docs')) {
            console.log('Swagger path detected → skipping auth');
            return true;
        }
        return super.canActivate(context);
    }
    handleRequest(err, user, info) {
        console.log('🪣 handleRequest - err:', err);
        console.log('🪣 handleRequest - user:', user);
        console.log('🪣 handleRequest - info:', info);
        if (err || !user) {
            console.log('🚨 Unauthorized triggered');
            throw err || new UnauthorizedException();
        }
        return user;
    }
}
