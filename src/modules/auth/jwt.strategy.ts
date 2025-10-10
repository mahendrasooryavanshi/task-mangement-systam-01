import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import * as dotenv from 'dotenv';
dotenv.config();

@Injectable()
export class JwtStrategyMh extends PassportStrategy(Strategy, 'jwt') {
    constructor() {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: process.env.JWT_SECRET, // ✅ same as token signing
        });

        if (!process.env.JWT_SECRET) {
            throw new Error(
                'JWT_SECRET is not defined in .env! Please set process.env.JWT_SECRET'
            );
        }
    }

    async validate(payload: any) {
        // Ensure payload has a proper user id
        const userId = payload.sub || payload.userId;
        if (!userId) {
            throw new Error('JWT payload does not contain sub or userId');
        }

        // This object becomes req.user in your controller
        return { userId, email: payload.email };
    }
}
