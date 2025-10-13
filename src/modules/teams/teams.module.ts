import { Module } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { TeamsController } from './teams.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../../entity/user.entity';
import { Task } from '../../entity/task.entity';
import { AuthModule } from '../auth/auth.module';
import { UserService } from '../../../dist/user/user.service';
import { TeamMember } from '../../entity/team-member.entity';
import { Team } from '../../entity/team.entity';

@Module({
  imports: [TypeOrmModule.forFeature([User, Task, TeamMember, Team])],
  controllers: [TeamsController],
  providers: [TeamsService, UserService,],
})
export class TeamsModule { }
