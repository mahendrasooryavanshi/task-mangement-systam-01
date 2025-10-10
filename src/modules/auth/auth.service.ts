import { BadRequestException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { LoginDto, LoginResponseDto } from './login.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService,
    ) { }

    async validateUser(email: string, password: string) {
        const user = await this.usersService.findByEmail(email);
        if (user && (await bcrypt.compare(password, user.password))) {
            const { password, ...result } = user;
            return result;
        }
        return null;
    }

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

            const payload = { sub: user.id, email: user.email };
            const accessToken = this.jwtService.sign(payload, { expiresIn: '1h' }); // 1 hour
            const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' }); // 7 days

            return {
                access_token: accessToken,
                refresh_token: refreshToken, // example
                expires_in: 3600, // example
                user: { id: user.id, email: user.email },
            };
        } catch (error) {
            throw new BadRequestException('Failed to login');
        }
    }

    async register(userData: { username: string; email: string; password: string }) {
        const hashedPassword = await bcrypt.hash(userData.password, 10);
        const user = await this.usersService.create({
            ...userData,
            password: hashedPassword,
        });
        const { password, ...result } = user;
        return result;
    }
}
