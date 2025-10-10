import { IsEmail, IsNotEmpty, IsOptional, IsString, IsNumber, Length, MinLength, IsEnum } from 'class-validator';
import { Role } from '../entities/user.entity';

export class CreateUserDto {
    @IsString()
    @IsNotEmpty()
    @Length(3, 18)
    username: string;

    @IsEmail()
    @IsOptional()
    @Length(5, 30)
    email?: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    password: string;

    @IsEnum(Role, { message: `Role must be one of: ${Object.values(Role).join(', ')}` })
    @IsOptional()
    role?: Role;
}
