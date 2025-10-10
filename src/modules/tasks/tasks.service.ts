import { BadRequestException, Body, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeepPartial, Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TeamMember } from '../teams/entities/team-member.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
    @InjectRepository(TeamMember)
    private memberRepository: Repository<TeamMember>,
  ) { }

  async create(@Body() createDTO: CreateTaskDto, userId: number): Promise<Task> {

    // Create task object 
    if (!createDTO.description) {
      throw new BadRequestException('Task description is required');
    }
    // 1. Fetch the creator (user who is creating/assigning the task)
    const creator = await this.memberRepository.findOne({
      where: { id: userId },
      relations: ['team'], // make sure 'team' relation exists
    });

    console.log(creator, 'creator');

    if (!creator) throw new NotFoundException('Creator not found');

    const task: Task = this.taskRepository.create(createDTO as DeepPartial<Task>);


    // 2. If an assignee is provided
    // Assign team member if provided
    if (createDTO.assigneeId) {
      const member = await this.memberRepository.findOne({ where: { id: createDTO.assigneeId } });
      if (!member) throw new NotFoundException('Team member not found');
      task.assigneeId = member;
    }

    if (!task.assigneeId) throw new NotFoundException('Team member not found');

    // 3. Check if assignee is in the same team as creator
    if (creator.team.id !== task.assigneeId.team.id) {
      throw new ForbiddenException(
        'You cannot assign a task to a member of another team'
      );
    }

    task.assigneeId = task.assigneeId;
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
