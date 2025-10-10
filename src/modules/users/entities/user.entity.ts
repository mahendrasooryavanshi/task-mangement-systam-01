

import { AccessToken } from 'src/database/entities/accessToken.entity';
import { RefreshToken } from 'src/database/entities/refreshToken.entity';
import { Task } from 'src/modules/tasks/entities/task.entity';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';

import * as constants from '../../../constants/constant.json';

export enum Role {
    ADMIN = '1',
    USER = '2',
}

@Entity('users')
export class User {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 18 })
    username: string;

    @Column({ unique: true, length: 30, nullable: true })
    email: string;

    @Column()
    password: string;

    @Column({
        type: 'enum',
        enum: Role,
        default: Role.USER,
    })
    role: Role;

    @Column({ default: 'active' })
    status: string;

    @OneToMany(() => Task, (task) => task.assigneeId)
    tasks: Task[];

    @OneToMany(() => AccessToken, (token) => token.user)
    accessTokens: AccessToken[];

    @OneToMany(() => RefreshToken, (token) => token.user)
    refreshTokens: RefreshToken[];

    @CreateDateColumn({ type: 'timestamp' })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamp' })
    updatedAt: Date;
}
