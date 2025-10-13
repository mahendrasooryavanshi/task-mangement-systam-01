// import {
//     Entity,
//     ObjectIdColumn,
//     Column,
//     OneToMany,
//     CreateDateColumn,
//     UpdateDateColumn,
//     DeleteDateColumn,
//     BeforeInsert,
// } from 'typeorm';
// import { TeamMember } from './team-member.entity';
// import { ObjectId } from 'mongodb';

// @Entity('teams')
// export class Team {
//     @ObjectIdColumn()
//     _id: ObjectId;

//     @Column()
//     title: string;

//     @OneToMany(() => TeamMember, (member) => member.team, { cascade: true })
//     members: TeamMember[];

//     @CreateDateColumn()
//     createdAt: Date;

//     @UpdateDateColumn()
//     updatedAt: Date;

//     @DeleteDateColumn()
//     deletedAt?: Date;

//     @BeforeInsert()
//     setTimestamps() {
//         const now = new Date();
//         this.createdAt = this.createdAt || now;
//         this.updatedAt = this.updatedAt || now;
//     }
// }

import {
    Entity,
    ObjectIdColumn,
    Column,
    OneToMany,
    CreateDateColumn,
    UpdateDateColumn,
    DeleteDateColumn,
} from 'typeorm';
import { TeamMember } from './team-member.entity';
import { ObjectId } from 'mongodb';

@Entity('teams')
export class Team {
    @ObjectIdColumn()
    _id: ObjectId;

    @Column()
    title: string;

    // ✅ Store array of member ObjectId strings
    @Column({ type: 'array', default: [] })
    memberIds: string[];

    @OneToMany(() => TeamMember, (member) => member.team, { cascade: true })
    members: TeamMember;

    @CreateDateColumn()
    createdAt: Date;

    @UpdateDateColumn()
    updatedAt: Date;

    @DeleteDateColumn()
    deletedAt?: Date;
}
