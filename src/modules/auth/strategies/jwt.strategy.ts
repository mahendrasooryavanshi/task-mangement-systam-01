// import { Injectable } from '@nestjs/common';
// import { PassportStrategy } from '@nestjs/passport';
// import { ExtractJwt, Strategy } from 'passport-jwt';
// import { ConfigService } from '@nestjs/config';

// @Injectable()
// export class JwtStrategy extends PassportStrategy(Strategy) {
//     constructor(private readonly configService: ConfigService) {
//         super({
//             jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
//             ignoreExpiration: false,
//             secretOrKey: String(process.env.JWT_SECRET)
//         });
//     }

//     async validate(payload: any) {
//         // The returned object will be attached to req.user
//         console.log(payload, ">>>>>>>>>>>payload")
//         return {
//             userId: payload.sub,
//             email: payload.email,
//             role: payload.role,
//         };
//     }
// }


import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private readonly configService: ConfigService) {
        const secret = configService.get<string>('JWT_SECRET') || 'default_secret';
        // console.log('JWT secret in JwtStrategy:', secret); // 🔹 Debug

        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: secret,
        });
    }

    async validate(payload: any) {
        // console.log('Decoded JWT payload:', payload); // 🔹 Debug
        // This object will be attached to req.user
        return {
            userId: payload._id,
            email: payload.email,
            role: payload.role,
        };
    }
}
