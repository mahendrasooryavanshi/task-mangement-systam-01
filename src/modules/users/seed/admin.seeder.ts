import { AppDataSource } from '../../../data-source';
import * as bcrypt from 'bcrypt';
import * as dotenv from 'dotenv';
import { User, UserRole } from '../../../entity/user.entity';
dotenv.config();

//need to fix seeder
export async function seedAdmin() {
    if (!AppDataSource.isInitialized) {
        await AppDataSource.initialize();
    }

    const existingAdmin = await AppDataSource.manager.findOne(User, {
        where: { email: process.env.ADMIN_EMAIL },
    });

    if (existingAdmin) return console.log('Admin already exists');

    const admin = new User();
    admin.firstName = 'Super-Admin';
    admin.lastName = '';
    admin.email = process.env.ADMIN_EMAIL ?? 'admin@example.com';
    admin.role = UserRole.ADMIN;
    admin.password = await bcrypt.hash(
        process.env.ADMIN_PASSWORD ?? 'password',
        Number(process.env.SALT_ROUND) || 10
    );

    await AppDataSource.manager.save(admin);
    console.log('Admin created successfully');

    if (AppDataSource.isInitialized) await AppDataSource.destroy();
}
