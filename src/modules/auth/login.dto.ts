import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
    @IsEmail({}, { message: 'Email must be valid' })
    email: string;

    @IsString()
    @IsNotEmpty({ message: 'Password is required' })
    password: string;
}


export class LoginResponseDto {
    access_token: string;
    refresh_token: string; // optional
    expires_in?: number; // optional
    user?: {
        id: number;
        email: string;
        username?: string;
        roles?: number; // optional
    };
}
