import { IsNotEmpty, IsEnum, IsOptional, IsDateString, IsNumber, IsString } from 'class-validator';
import { TaskStatus } from '../../../entity/task.entity';
import { User } from '../../../entity/user.entity';
import { Type } from 'class-transformer';
import { IsFutureDate } from '../../../common/validator/is-future-date.validator';


export class CreateTaskDto {
    @IsNotEmpty()
    description: string;

    @IsNotEmpty()
    title: string;

    @IsDateString()
    @IsOptional()
    @IsString()
    @Type(() => Date)
    @IsFutureDate({ message: 'Due date cannot be in the past' })
    dueDate?: Date;

    @IsOptional()
    @IsString()
    assigneeId?: string;

    @IsOptional()
    @IsEnum(TaskStatus)
    status?: TaskStatus;

    @IsOptional()
    createdById?: string;
}
