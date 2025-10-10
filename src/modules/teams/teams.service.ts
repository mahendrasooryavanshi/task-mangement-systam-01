import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Team } from './entities/team.entity';
import { TeamMember } from './entities/team-member.entity';
import { AddMemberDto, CreateTeamDto, TeamResponseDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { User } from '../users/entities/user.entity';
// import { CreateTeamDto, UpdateTeamDto, AddMemberDto } from './dto';

@Injectable()
export class TeamsService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>,
    @InjectRepository(TeamMember)
    private readonly memberRepository: Repository<TeamMember>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  // Create a team and make creator a member
  async create(dto: CreateTeamDto, userId: number): Promise<TeamResponseDto> {

    if (!dto.name) {
      throw new BadRequestException('Team name is required');
    }

    // Fetch the user (creator)
    const creator = await this.userRepository.findOne({ where: { id: userId } });
    // Create team with the creator as the first member
    const team = this.teamRepository.create({
      ...dto,
      members: [creator],
    });

    return this.teamRepository.save(team);
  }


  async findAll(): Promise<TeamResponseDto[]> {
    const teams = await this.teamRepository.find({ relations: ['members'] });

    return teams.map((team) => ({
      id: team.id,
      name: team.name,
      members: team.members
        .filter((member) => member.status === 'active') // only active members
        .map((member) => ({
          id: member.id,
          username: member.username,
          role: member.role,
          status: member.status,
        })),
    }));
  }


  // Get one team
  async findOne(id: number): Promise<Team> {
    const team = await this.teamRepository.findOne({
      where: { id },
      relations: ['members'],
    });
    if (!team) throw new NotFoundException('Team not found');
    return team;
  }

  // Update a team
  async update(id: number, dto: UpdateTeamDto): Promise<Team> {
    const team = await this.findOne(id);
    Object.assign(team, dto);
    return this.teamRepository.save(team);
  }

  // Delete a team
  async remove(id: number): Promise<void> {
    const team = await this.findOne(id);
    await this.teamRepository.remove(team);
  }

  // Add a member to a team
  async addMember(teamId: number, dto: AddMemberDto): Promise<TeamMember> {
    const team = await this.findOne(teamId);
    const member = this.memberRepository.create({ ...dto, team });
    return this.memberRepository.save(member);
  }
}
