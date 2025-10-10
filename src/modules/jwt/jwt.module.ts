import { Global, Module } from '@nestjs/common';
import { JwtModule as NestJwtModule } from '@nestjs/jwt';
import { JwtTokenService } from './jwt.service';

@Global() // ✅ makes it available app-wide (no need to import manually)
@Module({
  imports: [
    NestJwtModule.register({
      secret: process.env.JWT_SECRET || 'your_jwt_secret_key',
      signOptions: { expiresIn: '1h' },
    }),
  ],
  providers: [JwtTokenService],
  exports: [JwtTokenService, NestJwtModule],
})
export class JwtTokenModule { }
