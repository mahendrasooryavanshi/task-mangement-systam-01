import { AppDataSource } from '../data-source';
import { seedAdmin } from '../modules/users/seed/admin.seeder';

async function runSeeder() {
    await AppDataSource.initialize();
    await seedAdmin();
    process.exit(0);
}

runSeeder();
