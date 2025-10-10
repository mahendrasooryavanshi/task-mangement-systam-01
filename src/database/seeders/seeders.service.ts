import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DeepPartial } from 'typeorm';
import { User } from 'src/modules/users/entities/user.entity';
import * as bcrypt from 'bcrypt';
import * as constants from '../../constants/constant.json';

@Injectable()
export class SeedersService {
    private readonly logger = new Logger(SeedersService.name);

    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
    ) { }

    async seedAdmin(): Promise<void> {
        this.logger.log('🌱 Checking for admin user...');

        const existingAdmin = await this.userRepository.findOne({
            where: { email: 'admin@gmail.com' },
        });

        if (existingAdmin) {
            this.logger.log('✅ Admin already exists.');
            return;
        }

        const hashedPassword = await bcrypt.hash('Admin@123', 10);

        const admin = this.userRepository.create({
            username: 'Super Admin',
            email: 'admin@gmail.com',
            password: hashedPassword,
            role: constants.ROLE.ADMIN,
        } as DeepPartial<User>);

        await this.userRepository.save(admin);

        this.logger.log('🚀 Admin user created successfully!');
    }
}
