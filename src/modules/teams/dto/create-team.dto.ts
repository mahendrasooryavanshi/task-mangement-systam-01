
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsArray, ArrayNotEmpty, IsNumber } from 'class-validator';

export class CreateTeamDto {
    @IsString()
    name: string;

    @IsOptional()
    @IsArray()
    members?: number[];
}


export class AddMemberDto {
    @IsArray()
    @ArrayNotEmpty({ message: 'Members array cannot be empty' })
    @IsNumber({}, { each: true, message: 'Each member ID must be a number' })
    members: number[];
}

export class TeamResponseDto {
    id: number;
    name: string;
    members: {
        id: number;
        username: string;
        role: string;
        status: string;
    }[];
}


export class AddMembersDto {
    @ApiProperty()
    @IsNumber()
    team_id: number;

    @ApiProperty({ type: [Number] })
    @IsArray()
    @ArrayNotEmpty()
    membersId: number[];
}