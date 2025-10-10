import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role, User } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import * as bcrypt from 'bcrypt';
import { JwtTokenService } from '../jwt/jwt.service';


@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
    private readonly jwtTokenService: JwtTokenService,
  ) { }

  async create(createUserDto: CreateUserDto): Promise<any> {
    // 1. Check if email already exists
    const existingUser = await this.usersRepository.findOne({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      // Proper NestJS exception
      throw new BadRequestException(`User with email ${createUserDto.email} already exists`);
    }


    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    createUserDto.password = hashedPassword;

    if (!createUserDto.role) {
      createUserDto.role = Role.USER; // default role
    }
    // 2. Create user entity
    const user = this.usersRepository.create(createUserDto);


    // 3. Save user
    const savedUser = await this.usersRepository.save(user);

    // 4. Generate JWT tokens
    const payload = { userId: savedUser.id, email: savedUser.email, role: savedUser.role, username: savedUser.username };
    const accessToken = this.jwtTokenService.generateAccessToken(payload);
    const refreshToken = this.jwtTokenService.generateRefreshToken(payload);

    // 5. Return required fields
    return {
      id: savedUser.id,
      email: savedUser.email,
      role: savedUser.role,
      accessToken,
      refreshToken,
    };
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }

  async findOne(id: number): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });
    if (!user) throw new NotFoundException(`User with ID ${id} not found`);
    return user;
  }

  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.findOne(id);
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }
    Object.assign(user, updateUserDto);
    return this.usersRepository.save(user);
  }

  async remove(id: number): Promise<void> {
    const user = await this.findOne(id);
    await this.usersRepository.remove(user);
  }

  async findByEmail(email: string): Promise<User | undefined> {
    return this.usersRepository.findOne({ where: { email } });
  }
}
