import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtTokenService {
    private readonly accessTokenExpiry = '1h';
    private readonly refreshTokenExpiry = '7d';
    private readonly jwtSecret = process.env.JWT_SECRET;

    constructor(private readonly jwtService: JwtService) { }

    generateAccessToken(payload: any): string {
        return this.jwtService.sign(payload, {
            secret: this.jwtSecret,
            expiresIn: this.accessTokenExpiry,
        });
    }

    generateRefreshToken(payload: any): string {
        return this.jwtService.sign(payload, {
            secret: this.jwtSecret,
            expiresIn: this.refreshTokenExpiry,
        });
    }

    verifyToken(token: string): any {
        return this.jwtService.verify(token, { secret: this.jwtSecret });
    }

    decodeToken(token: string): any {
        return this.jwtService.decode(token);
    }
}
