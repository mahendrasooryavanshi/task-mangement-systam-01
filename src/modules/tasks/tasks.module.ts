import { Module } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { TasksController } from './tasks.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from '../../entity/task.entity';
import { User } from '../../entity/user.entity';
import { AuthModule } from '../auth/auth.module';
import { Team } from '../../entity/team.entity';
import { TeamMember } from '../../entity/team-member.entity';
import { AuthService } from '../auth/auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import { JwtTokenService } from '../auth/jwt/jwt.service';


@Module({
  imports: [TypeOrmModule.forFeature([User, Task, Team, TeamMember]), AuthModule],
  controllers: [TasksController],
  providers: [TasksService, AuthService, UsersService, JwtService, JwtTokenService],
})
export class TasksModule { }
