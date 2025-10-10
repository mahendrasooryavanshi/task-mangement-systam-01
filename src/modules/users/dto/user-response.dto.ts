export class UserResponseDto {
    id: number;
    email: string;
    role: string;
    accessToken: string;
    refreshToken: string;
    password?: string;
}