import { IsNotEmpty, IsEnum, IsOptional, IsDateString, IsNumber, IsString } from 'class-validator';
import { TaskStatus } from '../../../entity/task.entity';
import { User } from '../../../entity/user.entity';


export class CreateTaskDto {
    @IsNotEmpty()
    description: string;

    @IsNotEmpty()
    title: string;

    @IsDateString()
    @IsOptional()
    dueDate?: Date;

    @IsOptional()
    @IsString()
    assigneeId?: User['_id'];

    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @IsOptional()
    createdBy?: User['_id'];
}
