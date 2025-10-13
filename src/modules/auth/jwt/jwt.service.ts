// import { Injectable, UnauthorizedException } from '@nestjs/common';
// import { JwtService as NestJwtService } from '@nestjs/jwt';

// @Injectable()
// export class JwtTokenService {
//     constructor(private readonly jwtService: NestJwtService) { }

//     generateAccessToken(payload: any) {

//         const token = this.jwtService.sign(payload, {
//             secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
//             expiresIn: '8h',
//         });
//         console.log('token :', token)
//         console.log('object :', process.env.JWT_SECRET)
//         return token
//     }

//     generateRefreshToken(payload: any) {
//         return this.jwtService.sign(payload, {
//             secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
//             expiresIn: '7d',
//         });
//     }

//     validateAccessToken(token: string) {
//         try {
//             const payload = this.jwtService.verify(token, {
//                 secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
//             });
//             console.log(payload)
//             return payload
//         } catch (err) {
//             throw new UnauthorizedException('Invalid or expired access token');
//         }
//     }

//     validateRefreshToken(token: string) {
//         try {
//             return this.jwtService.verify(token, {
//                 secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
//             });
//         } catch (err) {
//             throw new UnauthorizedException('Invalid or expired refresh token');
//         }
//     }

//     decodeToken(token: string) {
//         return this.jwtService.decode(token);
//     }
// }

import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtTokenService {
    constructor(
        private readonly jwtService: NestJwtService,
        private readonly configService: ConfigService, // Use ConfigService
    ) { }

    private getSecret(): string {
        const secret = this.configService.get<string>('JWT_SECRET');
        if (!secret) {
            console.warn('JWT_SECRET not found in .env, using fallback "secret_jwt_key"');
        }
        return secret || 'secret_jwt_key';
    }

    generateAccessToken(payload: any) {
        const secret = this.getSecret();
        const token = this.jwtService.sign(payload, {
            secret,
            expiresIn: '8h',
        });
        // console.log('Generated access token:', token);
        // console.log('Using secret:', secret);
        return token;
    }

    generateRefreshToken(payload: any) {
        const secret = this.getSecret();
        const token = this.jwtService.sign(payload, {
            secret,
            expiresIn: '7d',
        });
        // console.log('Generated refresh token:', token);
        return token;
    }

    validateAccessToken(token: string) {
        const secret = this.getSecret();
        try {
            const payload = this.jwtService.verify(token, { secret });
            // console.log('Access token verified payload:', payload);
            return payload;
        } catch (err) {
            console.error('Access token verification error:', err.message);
            throw new UnauthorizedException('Invalid or expired access token');
        }
    }

    validateRefreshToken(token: string) {
        const secret = this.getSecret();
        try {
            const payload = this.jwtService.verify(token, { secret });
            // console.log('Refresh token verified payload:', payload);
            return payload;
        } catch (err) {
            console.error('Refresh token verification error:', err.message);
            throw new UnauthorizedException('Invalid or expired refresh token');
        }
    }

    decodeToken(token: string) {
        const decoded = this.jwtService.decode(token);
        console.log('Decoded token (without verification):', decoded);
        return decoded;
    }
}
