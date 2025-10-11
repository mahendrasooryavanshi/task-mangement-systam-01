import { Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/create-auth.dto';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { JwtTokenService } from './jwt/jwt.service';

@Injectable()
export class AuthService {

  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly jwtTokenService: JwtTokenService
  ) {
  }

  async login(loginDto: LoginDto) {
    const { email, password } = loginDto;

    const user = await this.usersService.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }


    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid Password');
    }

    const payload = {
      _id: user._id.toString(),
      email: user.email,
      role: user.role,
      status: user.status
    };

    const userDetails = {
      email: user.email,
      role: user.role,
      status: user.status
    }
    return {
      userDetails: userDetails,
      access_token: this.jwtTokenService.generateAccessToken(payload),
      refesh_token: this.jwtTokenService.generateRefreshToken(payload),

    };
  }

}
