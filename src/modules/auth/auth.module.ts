import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { UsersModule } from '../users/users.module';
import { UserService } from '../../../dist/user/user.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../entity/user.entity';
import { UsersService } from '../users/users.service';
import { JwtTokenService } from './jwt/jwt.service';

@Module({
  imports: [TypeOrmModule.forFeature([User]),
  JwtModule.register({
    secret: String(process.env.JWT_SECRET) || 'secret_jwt_key',
    signOptions: { expiresIn: '1h' },
  }),
  ],
  controllers: [AuthController,],
  providers: [AuthService, UsersService, JwtTokenService],
})
export class AuthModule { }
