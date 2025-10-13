import { IsOptional, IsString, IsArray, ArrayNotEmpty } from 'class-validator';


export class UpdateTeamDto {
    @IsOptional()
    @IsString()
    title?: string;

    @IsOptional()
    @IsArray()
    @IsString({ each: true })
    members?: string[];

}
