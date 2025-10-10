import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PassportModule } from '@nestjs/passport';
import { UsersModule } from '../users/users.module';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User } from '../users/entities/user.entity';
import { JwtStrategyMh } from './jwt.strategy';
import { RefreshToken } from 'src/database/entities/refreshToken.entity';
import { AccessToken } from 'src/database/entities/accessToken.entity';

@Module({
  imports: [
    forwardRef(() => UsersModule),
    PassportModule,
    TypeOrmModule.forFeature([User, AccessToken, RefreshToken]),
  ],
  providers: [AuthService, JwtStrategyMh],
  controllers: [AuthController],
  exports: [AuthService, TypeOrmModule],
})
export class AuthModule { }

