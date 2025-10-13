import { IsOptional, IsEnum, IsDateString, IsNotEmpty, IsString } from 'class-validator';
import { TaskStatus } from '../../../entity/task.entity';
import { User } from '../../../entity/user.entity';


export class UpdateTaskDto {
    @IsOptional()
    description?: string;

    @IsOptional()
    @IsDateString()
    dueDate?: Date;

    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @IsNotEmpty()
    title?: string;

    @IsOptional()
    @IsString()
    assigneeId?: User['_id'];
}
