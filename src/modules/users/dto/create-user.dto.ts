import { IsString, MinLength, IsNotEmpty, IsOptional, IsEmail, IsNumber, Min, IsEnum } from 'class-validator';
import { UserRole, UserStatus } from '../../../entity/user.entity';
import { Type } from 'class-transformer';

export class CreateUserDto {

    @IsString({ message: 'First name must be a string' })
    @MinLength(2, { message: 'First name must be at least 2 characters' })
    @IsNotEmpty({ message: 'First name is required' })
    firstName: string;

    @IsString({ message: 'Last name must be a string' })
    @IsOptional()
    lastName: string;

    @IsEmail({}, { message: 'Email must be valid' })
    @IsNotEmpty({ message: 'Email is required' })
    email: string;

    @IsString({ message: 'Password must be a string' })
    @MinLength(8, { message: 'Password must be at least 8 characters' })
    @IsNotEmpty({ message: 'Password is required' })
    password: string;

    @IsString({ message: 'Role can be s must be a string' })
    @IsOptional()
    role: UserRole;
}

export class FindUsersQueryDto {
    @IsOptional()
    @IsEnum(UserStatus)
    status?: UserStatus;

    @IsOptional()
    @IsString()
    search?: string;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    @Min(1)
    page?: number = 1;

    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    @Min(1)
    limit?: number = 10;
}
