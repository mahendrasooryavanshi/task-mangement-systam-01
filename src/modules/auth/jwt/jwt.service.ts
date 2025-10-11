import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';

@Injectable()
export class JwtTokenService {
    constructor(private readonly jwtService: NestJwtService) { }

    generateAccessToken(payload: any) {

        const token = this.jwtService.sign(payload, {
            secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
            expiresIn: '8h',
        });
        console.log('token :', token)
        console.log('object :', process.env.JWT_SECRET)
        return token
    }

    generateRefreshToken(payload: any) {
        return this.jwtService.sign(payload, {
            secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
            expiresIn: '7d',
        });
    }

    validateAccessToken(token: string) {
        try {
            const payload = this.jwtService.verify(token, {
                secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
            });
            console.log(payload)
            return payload
        } catch (err) {
            throw new UnauthorizedException('Invalid or expired access token');
        }
    }

    validateRefreshToken(token: string) {
        try {
            return this.jwtService.verify(token, {
                secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
            });
        } catch (err) {
            throw new UnauthorizedException('Invalid or expired refresh token');
        }
    }

    decodeToken(token: string) {
        return this.jwtService.decode(token);
    }
}
