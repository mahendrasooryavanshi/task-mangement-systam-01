import { Entity, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, ObjectIdColumn, DeleteDateColumn, BeforeInsert } from 'typeorm';
import { ObjectId } from 'mongodb';
import { User } from './user.entity';

export enum TaskStatus {
    PENDING = 'pending',
    IN_PROGRESS = 'in_progress',
    COMPLETED = 'completed',
}

@Entity()
export class Task {
    @ObjectIdColumn()
    _id: ObjectId;

    @Column({ nullable: false })
    description: string;

    @Column({ nullable: false })
    title: string;

    @Column({ type: 'timestamp', nullable: true })
    dueDate: Date;

    @ManyToOne(() => User, (user) => user.tasks, { eager: true, nullable: true })
    assignee?: User['_id'];

    @Column({ nullable: false })
    status: TaskStatus = TaskStatus.PENDING;

    @ManyToOne(() => User, { eager: true })
    createdBy: User['_id'];

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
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

}
