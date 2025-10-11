import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly configService: ConfigService) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: String(process.env.JWT_SECRET)
        });
    }

    async validate(payload: any) {
        // The returned object will be attached to req.user
        console.log(payload, ">>>>>>>>>>>payload")
        return {
            userId: payload.sub,
            email: payload.email,
            role: payload.role,
        };
    }
}
