import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    canActivate(context: ExecutionContext) {

        const req = context.switchToHttp().getRequest();
        // Allow Swagger (or any path you want)
        if (req.path.startsWith('/api-docs')) {
            return true;
        }
        return super.canActivate(context);
    }
    handleRequest(err, user, info) {

        if (err || !user) {
            throw err || new UnauthorizedException();
        }
        return user;
    }
}
