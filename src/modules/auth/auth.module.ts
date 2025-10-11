import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../entity/user.entity';
import { UsersService } from '../users/users.service';
import { JwtTokenService } from './jwt/jwt.service';
import { UserModule } from '../../../dist/user/user.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [TypeOrmModule.forFeature([User]),
  PassportModule.register({ defaultStrategy: 'jwt' }),
  JwtModule.registerAsync({
    imports: [ConfigModule],
    inject: [ConfigService],
    useFactory: async (config: ConfigService) =>
    ({
      secret: config.get<string>('JWT_SECRET') || 'secret_jwt_key',
      // secret: String(process.env.JWT_SECRET),
      signOptions: { expiresIn: '8h' },
    }),
  }),
    UserModule
  ],
  controllers: [AuthController,],
  providers: [AuthService, UsersService, JwtTokenService, JwtStrategy],
  exports: [AuthService, JwtStrategy],
})
export class AuthModule { }
