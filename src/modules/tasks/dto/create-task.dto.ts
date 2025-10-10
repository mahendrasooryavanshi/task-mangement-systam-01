import { TaskStatus } from "../entities/task.entity";
import { IsString, IsNotEmpty, IsOptional, IsEnum, IsInt } from "class-validator";

export class CreateTaskDto {
    @IsString()
    @IsNotEmpty()
    description: string;

    @IsOptional()
    @IsString()
    due_date?: string;

    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @IsOptional()
    @IsInt()
    assigneeId?: number;
}
