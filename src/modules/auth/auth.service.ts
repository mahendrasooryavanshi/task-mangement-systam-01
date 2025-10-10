import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { LoginDto, LoginResponseDto } from './login.dto';
import { JwtTokenService } from '../jwt/jwt.service';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
        private readonly jwtTokenService: JwtTokenService,
    ) { }


    async login(dto: LoginDto): Promise<LoginResponseDto> {
        try {
            const user = await this.usersService.findByEmail(dto.email);
            if (!user) {
                throw new BadRequestException('Invalid credentials');
            }

            // Compare hashed password
            const isPasswordValid = await bcrypt.compare(dto.password, user.password);
            if (!isPasswordValid) {
                throw new BadRequestException('Invalid credentials');
            }

            const payload = { sub: user.id, email: user.email, role: user.role, username: user.username };

            const accessToken = this.jwtTokenService.generateAccessToken(payload);
            const refreshToken = this.jwtTokenService.generateRefreshToken(payload);
            return {
                access_token: accessToken,
                refresh_token: refreshToken,
                user: { id: user.id, email: user.email, username: user.username, role: user.role },
            };
        } catch (error) {
            throw new BadRequestException('Failed to login');
        }
    }
}
