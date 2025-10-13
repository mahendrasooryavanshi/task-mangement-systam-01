import { IsString, IsNotEmpty, IsOptional, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateTeamMemberDto {
    @IsString()
    @IsNotEmpty()
    userId: string;
}

export class CreateTeamDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    members?: string[];
}

// team-member.dto.ts
export class TeamMemberDto {
    userId: string;
    userName: string;
    isAdmin: boolean;
}

export class TeamDto {
    _id: string;
    title: string;
    members: TeamMemberDto[];
    isAdmin?: boolean;
}
