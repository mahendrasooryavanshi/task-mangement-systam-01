import { TeamMember } from 'src/modules/teams/entities/team-member.entity';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';

export enum TaskStatus {
    PENDING = 1,
    IN_PROGRESS = 2,
    COMPLETED = 3,
    REOPEN = 4,
}

@Entity()
export class Task {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: false })
    description: string;

    @Column({ type: 'timestamp', nullable: true }) // due_date can be empty
    due_date?: Date;

    @Column({ type: 'enum', enum: TaskStatus, default: TaskStatus.PENDING })
    status: TaskStatus;

    @ManyToOne(() => TeamMember, (member) => member.tasks, {
        nullable: true,       // assignee can be null
        onDelete: 'SET NULL', // if a member is deleted, task remains but assignee set to null
    })
    assigneeId?: TeamMember;
}
