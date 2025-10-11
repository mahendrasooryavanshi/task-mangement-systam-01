import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto, FindUsersQueryDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../../entity/user.entity';
import * as bcrypt from 'bcrypt'
import { ObjectId } from 'mongodb';
@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) { }

  async create(createUserDto: CreateUserDto) {

    const existingUser = await this.userRepository.findOne({ where: { email: createUserDto.email } });
    if (existingUser) {
      throw new BadRequestException('Email already registered');
    }
    createUserDto.password = await bcrypt.hash(createUserDto.password, Number(process.env.SALT_ROUND) ?? 10);

    // Create user entity
    const user = this.userRepository.create(createUserDto);

    // Save user in DB
    const result = await this.userRepository.save(user);

    //Remove sensitive data
    delete result.password;

    return result
  }

  async findAll({ status, search, page = 1, limit = 10 }: FindUsersQueryDto) {
    const skip = (page - 1) * limit;
    const where: any = {};

    if (status) where.status = status;
    const [users, total] = await this.userRepository.findAndCount({
      where: where,
      take: limit,
      skip,
      select: ['_id', 'email', 'firstName', 'lastName', 'status', 'role'],
      order: { createdAt: 'DESC' },
    });
    return {
      data: users,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }


  async findOne(id: string): Promise<User> {

    if (!ObjectId.isValid(id)) {
      throw new BadRequestException('Invalid user ID format');
    }
    const user = await this.userRepository.findOne({
      where: {
        _id: new ObjectId(id)
      }
    });

    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }

    return user;

  }

  async findByEmail(email: string): Promise<User> {
    const user = await this.userRepository.findOne({ where: { email } });
    if (!user) throw new NotFoundException(`User with email ${email} not found`);
    return user;
  }

}
