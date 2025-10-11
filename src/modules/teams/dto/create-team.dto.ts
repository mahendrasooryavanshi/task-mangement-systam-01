import { IsString, IsNotEmpty, IsOptional, IsArray } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateTeamMemberDto {
    @IsString()
    @IsNotEmpty()
    userId: string; // MongoDB ObjectId of the user
}

export class CreateTeamDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsOptional()
    @IsArray()
    @Type(() => CreateTeamMemberDto)
    members?: CreateTeamMemberDto[];
}
