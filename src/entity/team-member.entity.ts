import {
    Entity,
    ObjectIdColumn,
    ManyToOne,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
    BeforeInsert,
    Column,
} from 'typeorm';
import { User } from './user.entity';
import { Team } from './team.entity';
import { ObjectId } from 'mongodb';

@Entity('team_members')
export class TeamMember {
    @ObjectIdColumn()
    _id: ObjectId;

    @Column()
    memberId: string;

    @Column()
    teamId: string;

    @Column({ default: false })
    isAdmin: boolean;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn()
    deletedAt?: Date;

    @BeforeInsert()
    setTimestamps() {
        const now = new Date();
        this.createdAt = this.createdAt || now;
        this.updatedAt = this.updatedAt || now;
    }
    @ManyToOne(() => Team, (team) => team.members)
    team: Team;

    @ManyToOne(() => User, (user) => user.teamMemberships)
    user: User;
}
