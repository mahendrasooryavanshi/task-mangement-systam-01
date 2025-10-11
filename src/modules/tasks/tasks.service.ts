import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task, TaskStatus } from '../../entity/task.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../../entity/user.entity';
import { Repository } from 'typeorm';
import { ObjectId } from 'mongodb';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {
  }


  async create(createTaskDto: CreateTaskDto, _id: string): Promise<any> {

    // const assignee = await this.userRepository.findOne({
    //   where: {
    //     _id: new ObjectId(createTaskDto?.assigneeId)
    //   }
    // });

    // if (!assignee) throw new NotFoundException('Assignee not found');

    // const task = this.taskRepository.create(createTaskDto);

    // return this.taskRepository.save(task);
    return createTaskDto
  }

  async findAll(): Promise<Task[]> {
    return this.taskRepository.find({ relations: ['assignee'] });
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
