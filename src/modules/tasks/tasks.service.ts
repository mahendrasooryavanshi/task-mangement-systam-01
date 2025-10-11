import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task, TaskStatus } from '../../entity/task.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { User, UserStatus } from '../../entity/user.entity';
import { Repository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { TaskFilter } from '../../interface/task-query.interface';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {
  }


  async create(createTaskDto: CreateTaskDto, creatorId: string): Promise<Task> {
    // Step 1: Find the creator
    const creator = await this.userRepository.findOne({
      where: { _id: new ObjectId(creatorId), status: UserStatus.ACTIVE }
    });
    if (!creator) throw new NotFoundException('Creator not found');
    // console.log(creator, ">>>>>>>>>>>>>creator")
    let assignee = null;

    // Step 2: Validate assignee if provided
    if (createTaskDto.assigneeId) {
      assignee = await this.userRepository.findOne({
        where: { _id: new ObjectId(createTaskDto.assigneeId), status: UserStatus.ACTIVE },
      });

      if (!assignee) throw new NotFoundException('Assignee not found');

      // Step 3: Check team match
      // if (assignee.teamId.toString() !== creator.teamId.toString()) {
      //   throw new ForbiddenException('Assignee must belong to the same team as creator');
      // }
    }

    // Step 4: Create task
    const task = this.taskRepository.create({
      description: createTaskDto.description,
      title: createTaskDto.title,
      dueDate: createTaskDto.dueDate || null,
      status: createTaskDto.status,
      createdBy: creatorId,
      assignee: assignee?._id || null,
    });
    return this.taskRepository.save(task);
  }


  async findAll(filter: TaskFilter = {}): Promise<
    {
      data: Task[];
      total: number;
      page: number;
      limit: number
    }
  > {
    const { status, page = 1, limit = 10 } = filter;

    // Build filter object
    const query: any = {};
    if (status) query.status = status;

    // Count total tasks matching filter
    const total = await this.taskRepository.count(query);

    // Find tasks with pagination
    const data = await this.taskRepository.find({
      where: query,
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
      relations: ['assignee', 'createdBy'], // eager relations
    });

    return { total, page, limit, data };
  }


  // async findOne(id: number): Promise<Task> {
  //   const task = await this.taskRepository.findOne({ where: { _id: id }, relations: ['assignee'] });
  //   if (!task) throw new NotFoundException('Task not found');
  //   return task;
  // }

  // async update(id: number, updateTaskDto: UpdateTaskDto): Promise<Task> {
  //   const task = await this.taskRepository.findOne(id);

  //   Object.assign(task, updateTaskDto);
  //   return this.taskRepository.save(task);
  // }

  // async remove(id: number): Promise<void> {
  //   const task = await this.findOne(id);
  //   await this.taskRepository.remove(task);
  // }
}
