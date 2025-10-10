import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './modules/users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TasksModule } from './modules/tasks/tasks.module';
import { SeedersModule } from './database/seeders/seeders.module';
import { TeamsModule } from './modules/teams/teams.module';
import { AuthModule } from './modules/auth/auth.module';
import { JwtTokenModule } from './modules/jwt/jwt.module';
import { HealthModule } from './modules/health/health.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: Number(process.env.DB_PORT) || 5432,
      username: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASS || 'password',
      database: process.env.DB_NAME || 'taskdb',
      autoLoadEntities: true,
      synchronize: false,
    }),
    HealthModule,
    UsersModule,
    TasksModule,
    SeedersModule,
    TeamsModule,
    AuthModule,
    JwtTokenModule,
  ],
})
export class AppModule { }
