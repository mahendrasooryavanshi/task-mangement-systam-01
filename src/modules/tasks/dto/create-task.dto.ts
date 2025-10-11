import { IsNotEmpty, IsEnum, IsOptional, IsDateString, IsNumber } from 'class-validator';
import { TaskStatus } from '../../../entity/task.entity';


export class CreateTaskDto {
    @IsNotEmpty()
    description: string;

    @IsNotEmpty()
    tittle: string;

    @IsDateString()
    @IsOptional()
    dueDate?: Date;

    @IsOptional()
    @IsNumber()
    assigneeId?: string;

    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;
}
