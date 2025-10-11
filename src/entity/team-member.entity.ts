import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ObjectIdColumn, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, BeforeInsert } from 'typeorm';
import { User } from './user.entity';
import { Team } from './team.entity';
import { ObjectId } from 'mongodb';


@Entity()
export class TeamMember {
    @ObjectIdColumn()
    _id: ObjectId;

    @ManyToOne(() => User, { eager: true })
    user: User;

    @ManyToOne(() => Team, (team) => team.members)
    team: Team[];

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

}
