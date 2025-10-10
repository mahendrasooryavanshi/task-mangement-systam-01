import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Team } from './team.entity';
import { Task } from 'src/modules/tasks/entities/task.entity';
import { User } from 'src/modules/users/entities/user.entity';
// import { Task } from 'src/tasks/entities/task.entity';

@Entity('team_members')
export class TeamMember {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @ManyToOne(() => Team, (team) => team.members)
    team: Team;

    @OneToMany(() => Task, (task) => task.assigneeId)
    tasks: Task[];

    @ManyToOne(() => User)
    user: User;
}


