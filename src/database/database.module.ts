import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports: [
        TypeOrmModule.forRoot({
            type: 'mongodb',
            host: 'localhost',
            port: 27017,
            database: 'taskdb',
            autoLoadEntities: true,
            // useUnifiedTopology: true,
        }),
    ],
})
export class DatabaseModule { }
