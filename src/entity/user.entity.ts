import { ObjectId } from "mongodb";
import { Entity, Column, ObjectIdColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, BeforeInsert, OneToMany, ManyToOne } from "typeorm"
import { Task } from "./task.entity";
import { TeamMember } from "./team-member.entity";

export enum UserRole {
    ADMIN = 'admin',
    USER = 'user',
    MANAGER = 'manager',
}

export enum UserStatus {
    ACTIVE = 'active',
    INACTIVE = 'in-active',
}

@Entity()
export class User {
    @ObjectIdColumn()
    _id: ObjectId;

    @Column({ nullable: false })
    firstName: string;

    @Column({ nullable: true })
    lastName: string;

    @Column({ nullable: false })
    password: string;

    @Column({ unique: true })
    email: string;

    @Column()
    role: UserRole = UserRole.USER;

    @Column()
    status: UserStatus = UserStatus.ACTIVE;

    @OneToMany(() => Task, (task) => task.assignee)
    tasks: Task[];

    @CreateDateColumn({ type: 'timestamp', nullable: false })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamp', nullable: false })
    updatedAt: Date;

    @DeleteDateColumn({ type: 'timestamp', nullable: true })
    deletedAt?: Date;

    // Optional: automatically set createdAt if missing (useful for MongoDB)
    @BeforeInsert()
    setTimestamps() {
        const now = new Date();
        this.createdAt = this.createdAt || now;
        this.updatedAt = this.updatedAt || now;
    }

    @OneToMany(() => TeamMember, (member) => member.user)
    teamMemberships: TeamMember[];
}

