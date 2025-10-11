import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, BeforeInsert, ObjectIdColumn } from 'typeorm';
import { TeamMember } from './team-member.entity';
import { ObjectId } from 'mongodb';
// import { TeamMember } from './team-member.entity';

@Entity()
export class Team {
    @ObjectIdColumn()
    id: ObjectId;

    @Column({ type: 'timestamp', nullable: false })
    title: string;

    @OneToMany(() => TeamMember, (member) => member.team, { cascade: true })
    members: TeamMember[];

    @CreateDateColumn({ type: 'timestamp', nullable: true })
    createdAt: Date;

    @UpdateDateColumn({ type: 'timestamp', nullable: true })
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
