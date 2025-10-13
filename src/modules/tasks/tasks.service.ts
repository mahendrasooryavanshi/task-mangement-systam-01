import { ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { Task, TaskStatus } from '../../entity/task.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { User, UserStatus } from '../../entity/user.entity';
import { Repository } from 'typeorm';
import { ObjectId } from 'mongodb';
import { TaskFilter } from '../../interface/task-query.interface';
import { UpdateTaskDto } from './dto/update-task.dto';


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
    let assignee = null;

    // Step 2: Validate assignee if provided
    if (createTaskDto.assigneeId) {
      assignee = await this.userRepository.findOne({
        where: { _id: new ObjectId(createTaskDto.assigneeId), status: UserStatus.ACTIVE },
        select: ['firstName', 'lastName', 'email', 'role']
      });

      if (!assignee) throw new NotFoundException('Assignee not found');
    }

    // Create task
    const task = await this.taskRepository.create({ ...createTaskDto, createdById: creatorId })
    const result = await this.taskRepository.save(task);
    console.log(result, "result")

    return result
  }


  async findAll(filter: TaskFilter = {}): Promise<
    {
      data: any;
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
    const tasks = await this.taskRepository.find({
      where: query,
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
      relations: ['assignee'], // eager relations
    });
    // 4️ Populate assignee manually
    // const populatedTasks = await Promise.all(
    //   tasks.map(async (task) => {
    //     if (task.assigneeId) {
    //       const assignee = await this.userRepository.findOne({
    //         where: { _id: new ObjectId(task.assigneeId) },
    //         select: ['_id', 'firstName', 'lastName', 'email'],
    //       });
    //       task.assignee = assignee;
    //     }
    //     if (task.created_by) {
    //       const maker = await this.userRepository.findOne({
    //         where: { _id: new ObjectId(task.created_by) },
    //         select: ['_id', 'firstName', 'lastName', 'email'],
    //       });
    //       task.createdBy = maker;
    //     }
    //     return task;
    //   }),
    // );
    const populatedTasks = await Promise.all(
      tasks.map(async (task) => {
        if (task.assigneeId) {
          task.assignee = await this.userRepository.findOne({
            where: { _id: new ObjectId(task.assigneeId) },
            select: ['_id', 'firstName', 'lastName', 'email'],
          });
        }

        if (task.createdById) {
          task.createdBy = await this.userRepository.findOne({
            where: { _id: new ObjectId(task.createdById) },
            select: ['_id', 'firstName', 'lastName', 'email'],
          });
        }

        return task;
      }),
    );

    return { total, page, limit, data: populatedTasks };
  }


  async findOne(id: string): Promise<Task> {
    const task = await this.taskRepository.findOne({
      where: { _id: new ObjectId(id) },
    });
    if (!task) throw new NotFoundException('Task not found');
    // Populate assignee
    if (task.assigneeId) {
      task.assignee = await this.userRepository.findOne({
        where: { _id: new ObjectId(task.assigneeId) },
        select: ['_id', 'firstName', 'lastName', 'email'],
      });
    }

    // Populate createdBy
    if (task.createdById) {
      task.createdBy = await this.userRepository.findOne({
        where: { _id: new ObjectId(task.createdById) },
        select: ['_id', 'firstName', 'lastName', 'email'],
      });
    }
    return task;
  }

  async update(updateTaskDto: UpdateTaskDto, id: string): Promise<Task> {
    // 1️ Find the task first
    const task = await this.taskRepository.findOne({ where: { _id: new ObjectId(id) } });
    if (!task) {
      throw new NotFoundException(`Task with ID ${id} not found`);
    }

    // 2️ Merge updated fields
    Object.assign(task, updateTaskDto);

    // 3️ Save updated task
    return await this.taskRepository.save(task);
  }


  async delete(id: string): Promise<any> {
    const task = await this.findOne(id);
    const result = await this.taskRepository.remove(task);
    console.log(result)
    return {
      message: "Task deleted successFully"
    }
  }
}
