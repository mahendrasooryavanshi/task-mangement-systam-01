import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTeamDto, TeamDto } from './dto/create-team.dto';
import { ObjectId } from 'mongodb';
import { In, Repository } from 'typeorm';
import { Team } from '../../entity/team.entity';
import { User, UserRole, UserStatus } from '../../entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { TeamMember } from '../../entity/team-member.entity';
import { TeamMemberInfo, TeamWithMembers } from './interface/team-interface';
import { UpdateTeamDto } from './dto/update-team.dto';

@Injectable()
export class TeamsService {
  constructor(
    @InjectRepository(Team)
    private readonly teamRepository: Repository<Team>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(TeamMember)
    private readonly teamMemberRepository: Repository<TeamMember>,
  ) {
  }

  async create(createTeamDto: CreateTeamDto, creatorId: string): Promise<any> {
    const { title, members = [] } = createTeamDto;

    // 1. Validate memberIds
    const validUsers: User[] = [];
    for (const memberId of members) {
      const user = await this.userRepository.findOne({
        where: {
          _id: new ObjectId(memberId),
          status: UserStatus.ACTIVE,
        },
      });

      if (!user) {
        throw new NotFoundException(`User not found: ${memberId}`);
      }

      validUsers.push(user);
    }

    // 2. Combine all memberIds (creator + invited members)
    const allMemberIds = [creatorId, ...validUsers.map((u) => u._id.toString())];

    // 3. Create and save team
    const team = this.teamRepository.create({
      title,
      memberIds: allMemberIds,
    });

    const savedTeam = await this.teamRepository.save(team);

    // 4. Create team_members entries
    const teamMembers: Partial<TeamMember>[] = [
      {
        teamId: savedTeam._id.toString(),
        memberId: creatorId,
        isAdmin: true,
      },
      ...validUsers.map((u) => ({
        teamId: savedTeam._id.toString(),
        memberId: u._id.toString(),
        isAdmin: false,
      })),
    ];

    await this.teamMemberRepository.insert(teamMembers);

    // 5. Fetch all team members with their user info
    const membersWithUser = await this.teamMemberRepository.find({
      where: { teamId: savedTeam._id.toString() },
    });

    return savedTeam;
  }

  async findAll(page = 1, limit = 10, order: 'ASC' | 'DESC' = 'DESC') {
    const skip = (page - 1) * limit;
    console.log(`\nRequest path: /teams`);

    // Step 1: Fetch teams
    const [teams, total] = await this.teamRepository.findAndCount({
      order: { createdAt: order },
      skip,
      take: limit,
    });

    console.log(`✅ Total Teams Found: ${total}`);
    console.log(
      `✅ Team IDs:`,
      teams.map((t) => t._id?.toHexString()),
    );

    const data = [];

    for (const team of teams) {
      console.log(`\n🔍 Fetching members for team: ${team.title} (${team._id})`);

      // Step 2: Fetch all members for this team
      const members = await this.teamMemberRepository.find({
        where: { teamId: team._id.toHexString() },
      });

      console.log(`📋 Raw members:`, members);

      if (members.length === 0) {
        data.push({
          _id: team._id.toHexString(),
          title: team.title,
          members: [],
        });
        continue;
      }

      // Step 3: Convert memberIds safely to ObjectId
      const userIds = members
        .map((m) => {
          try {
            return new ObjectId(m.memberId);
          } catch (e) {
            return null;
          }
        })
        .filter(Boolean);

      console.log(`👥 User IDs:`, userIds);

      // Step 4: Fetch user documents
      const allUsers = await this.userRepository.find();

      // 🧠 Manual filter (because TypeORM sometimes fails with ObjectId type matching)
      const users = allUsers.filter((u) =>
        userIds.some((id) => id.toString() === u._id.toString()),
      );

      console.log(`🧑‍💻 Users Found:`, users);

      // Step 5: Combine user + member info
      const memberDetails = members
        .map((member) => {
          const user = users.find(
            (u) => u._id.toString() === member.memberId.toString(),
          );
          if (!user) return null;

          return {
            _id: user._id.toHexString(),
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            isAdmin: member.isAdmin,
          };
        })
        .filter(Boolean);

      // Step 6: Push team + members
      data.push({
        _id: team._id.toHexString(),
        title: team.title,
        members: memberDetails,
      });
    }

    return { total, page, limit, data };
  }




  async findOne(id: string): Promise<TeamWithMembers> {
    // 1️⃣ Fetch the team
    const team = await this.teamRepository.findOne({
      where: { _id: new ObjectId(id) },
    });
    if (!team) throw new NotFoundException('Team not found');

    // 2️⃣ Fetch all members for this team
    const members = await this.teamMemberRepository.find({
      where: { teamId: team._id.toHexString() },
    });

    if (members.length === 0) {
      return {
        _id: team._id.toHexString(),
        title: team.title,
        createdAt: team.createdAt,
        updatedAt: team.updatedAt,
        members: [],
      };
    }

    // 3️⃣ Convert memberIds safely to ObjectId
    const userIds = members
      .map((m) => {
        try {
          return new ObjectId(m.memberId);
        } catch (e) {
          return null;
        }
      })
      .filter(Boolean) as ObjectId[];

    // 4️⃣ Fetch users by IDs
    const allUsers = await this.userRepository.find();
    const users = allUsers.filter((u) =>
      userIds.some((id) => id.toString() === u._id.toString()),
    );

    // 5️⃣ Merge members + user info
    const memberDetails: TeamMemberInfo[] = members
      .map((member) => {
        const user = users.find(
          (u) => u._id.toString() === member.memberId.toString(),
        );
        if (!user) return null;
        return {
          memberId: member.memberId,
          isAdmin: member.isAdmin,
          user: {
            _id: user._id.toHexString(),
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
          },
        };
      })
      .filter(Boolean) as TeamMemberInfo[];

    return {
      _id: team._id.toHexString(),
      title: team.title,
      members: memberDetails,
    };
  }

  async updateTeam(teamId: string, updateTeamDto: UpdateTeamDto, loginUserId: string): Promise<any> {
    const { title, members } = updateTeamDto;

    const team = await this.teamRepository.findOne({ where: { _id: new ObjectId(teamId) } });
    if (!team) throw new NotFoundException('Team not found');

    //1️⃣ Update title if provided
    if (title) team.title = title;

    //2️⃣ Handle members
    if (members && members.length > 0) {
      const validUsers: string[] = [];

      for (const memberId of members) {
        const user = await this.userRepository.findOne({
          where: {
            _id: new ObjectId(memberId),
            status: UserStatus.ACTIVE,
          },
        });
        console.log(user, ">>>>>>>>>>>>>>>>>> user")
        if (!user) {
          throw new NotFoundException(`User not found: ${memberId}`);
        }

        const isAlreadyMember = await this.teamMemberRepository.findOne({
          where: {
            teamId: teamId,
            memberId: memberId
          },
        });
        if (isAlreadyMember) {
          throw new NotFoundException(`User with id: ${memberId} already team member `);
        }
        validUsers.push(memberId);
      }


      // 4️⃣ Insert new TeamMember docs
      const teamMembersToAdd = members.map((m) => ({
        teamId: team._id.toHexString(),
        memberId: m,
        isAdmin: false,
      }));
      await this.teamMemberRepository.insert(teamMembersToAdd);

      // 5️⃣ Update team.memberIds array
      team.memberIds.push(...validUsers);
    }
    console.log(team, ">>>>>>>>>>>>>>>>>")
    //6️⃣ Save team
    return await this.teamRepository.save(team);
  }



}
