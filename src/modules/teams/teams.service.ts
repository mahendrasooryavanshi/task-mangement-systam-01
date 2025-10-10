import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Team } from './entities/team.entity';
import { TeamMember } from './entities/team-member.entity';
import { AddMemberDto, AddMembersDto, CreateTeamDto, TeamResponseDto } from './dto/create-team.dto';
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

    // 1️ Ensure correct user is fetched
    const creator = await this.userRepository.findOne({ where: { id: userId } });
    if (!creator) {
      throw new NotFoundException(`User with id ${userId} not found`);
    }

    // 2️ Create a new team
    const team = this.teamRepository.create({
      name: dto.name,
    });

    // 3️ Save first to get team ID
    await this.teamRepository.save(team);

    // 4️  Add the creator as a member explicitly
    team.members = [creator];
    await this.teamRepository.save(team);

    // 5️ Reload team with relations
    const teamWithMembers = await this.teamRepository.findOne({
      where: { id: team.id },
      relations: ['members'],
    });

    return {
      id: teamWithMembers.id,
      name: teamWithMembers.name,
      members: teamWithMembers.members.map((m) => ({
        id: m.id,
        username: m.username,
        role: m.role,
        status: m.status,
      })),
    };
  }

  // Add multiple members to a team
  async addMembers(dto: AddMembersDto, userId: number): Promise<TeamResponseDto> {
    const { team_id, membersId } = dto;

    // 1️ Check if team exists
    const team = await this.teamRepository.findOne({
      where: { id: team_id },
      relations: ['members'],
    });

    if (!team) {
      throw new NotFoundException(`Team with id ${team_id} not found`);
    }

    // 2️ Check if the requester is a member of this team
    const isMember = team.members.some((member) => member.id !== userId);
    if (!isMember) {
      throw new ForbiddenException('You are not authorized to add members to this team');
    }

    // 3️ Fetch users to be added
    const usersToAdd = await this.userRepository.find({
      where: {
        id: In(membersId),
        status: 'active',
      },
    });

    if (usersToAdd.length !== membersId.length) {
      const foundIds = usersToAdd.map((u) => u.id);
      const missingIds = membersId.filter((id) => !foundIds.includes(id));
      throw new BadRequestException(`Some users not found or inactive: ${missingIds.join(', ')}`);
    }

    // 4️ Filter out members already in the team
    const existingIds = team.members.map((m) => m.id);
    const newMembers = usersToAdd.filter((u) => !existingIds.includes(u.id));

    if (newMembers.length === 0) {
      throw new BadRequestException('All provided users are already part of the team');
    }

    // 5️ Add new members
    team.members = [...team.members, ...newMembers];
    const updatedTeam = await this.teamRepository.save(team);

    // 6️ Return formatted response
    return {
      id: updatedTeam.id,
      name: updatedTeam.name,
      members: updatedTeam.members.map((m) => ({
        id: m.id,
        username: m.username,
        role: m.role,
        status: m.status,
      })),
    };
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

}
