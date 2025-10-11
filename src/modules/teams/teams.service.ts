import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { ObjectId } from 'mongodb';
import { Repository } from 'typeorm';
import { Team } from '../../entity/team.entity';
import { User } from '../../entity/user.entity';

@Injectable()
export class TeamsService {
  constructor(
    // private readonly teamRepository: Repository<Team>,
    // private readonly userRepository: Repository<User>
  ) {
  }
  async create(createTeamDto: CreateTeamDto): Promise<any> {
    // const { name, members } = createTeamDto;

    // const team = this.teamRepository.create({ name });

    // // Save the team first to get its ID
    // const savedTeam = await this.teamRepository.save(team);

    // // If members are provided, create TeamMember entries
    // if (members && members.length > 0) {
    //   for (const memberDto of members) {
    //     const user = await this.userRepository.findOne({
    //       where: { _id: new ObjectId(memberDto.userId) },
    //     });
    //     if (!user) throw new NotFoundException(`User with id ${memberDto.userId} not found`);

    //     const teamMember = this.teamMemberRepository.create({
    //       team: savedTeam,
    //       user,
    //     });
    //     await this.teamMemberRepository.save(teamMember);
    //   }
    // }

    // // Return the team with members loaded
    // return this.teamRepository.findOne({
    //   where: { _id: savedTeam.id },
    //   relations: ['members', 'members.user'],
    // });
    return createTeamDto;
  }

  findAll() {
    return `This action returns all teams`;
  }

  findOne(id: number) {
    return `This action returns a #${id} team`;
  }

  update(id: number, updateTeamDto: UpdateTeamDto) {
    return `This action updates a #${id} team`;
  }

  remove(id: number) {
    return `This action removes a #${id} team`;
  }
}
