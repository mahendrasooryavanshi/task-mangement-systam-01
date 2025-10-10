import { BadRequestException, Body, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TeamMember } from '../teams/entities/team-member.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
    @InjectRepository(TeamMember)
    private memberRepository: Repository<TeamMember>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) { }

  async create(createDTO: CreateTaskDto, userId: number): Promise<Task> {
    if (!createDTO.description) {
      throw new BadRequestException('Task description is required');
    }

    // 1. Fetch the creator (the user creating or assigning the task)
    const creator = await this.userRepository.findOne({
      where: { id: userId },
      relations: ['team'],
    });
    console.log(">>>>>>>>>>>11111 ", creator)
    if (!creator) {
      throw new NotFoundException('Creator (team member) not found');
    }

    // 2. Initialize the task with creator info
    const task: Task = this.taskRepository.create({
      description: createDTO.description,
      due_date: createDTO?.due_date || null,
    });

    if (createDTO.assigneeId) {
      const assignee = await this.memberRepository.findOne({
        where: { id: createDTO.assigneeId },
        relations: ['team'],
      });

      if (!assignee) {
        throw new NotFoundException('Assignee team member not found');
      }

      // if (creator.team.id !== assignee.team.id) {
      //   throw new ForbiddenException(
      //     'Cannot assign task to a member of another team'
      //   );
      // }

      task.assigneeId = assignee;
    }


    return await this.taskRepository.save(task);
  }


  findAll() {
    return this.taskRepository.find({ relations: ['assignee'] });
  }

  findOne(id: number) {
    return this.taskRepository.findOne({ where: { id }, relations: ['assignee'] });
  }

  async update(id: number, dto: UpdateTaskDto) {
    const task = await this.findOne(id);
    if (!task) throw new NotFoundException('Task not found');

    Object.assign(task, dto);

    if (dto.assigneeId) {
      const member = await this.memberRepository.findOne({ where: { id: dto.assigneeId } });
      if (!member) throw new NotFoundException('Team member not found');
      task.assigneeId = member;
    }

    return this.taskRepository.save(task);
  }

  async remove(id: number) {
    const task = await this.findOne(id);
    if (!task) throw new NotFoundException('Task not found');
    return this.taskRepository.remove(task);
  }
}
