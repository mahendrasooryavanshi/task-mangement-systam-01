import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService as NestJwtService } from '@nestjs/jwt';

@Injectable()
export class JwtTokenService {
    constructor(private readonly jwtService: NestJwtService) { }

    generateAccessToken(payload: any) {
        return this.jwtService.sign(payload, {
            secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
            expiresIn: '8h',
        });
    }

    generateRefreshToken(payload: any) {
        return this.jwtService.sign(payload, {
            secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
            expiresIn: '7d',
        });
    }

    validateAccessToken(token: string) {
        try {
            return this.jwtService.verify(token, {
                secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
            });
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
        return this.jwtService.decode(token); // does not verify, just decodes
    }
}
