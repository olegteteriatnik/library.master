import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';

export class LoginDto {
    @ApiProperty({
        example: "admin",
        description: "Application username",
    })
    @IsString()
    @MinLength(1)
    public username!: string;

    @ApiProperty({
        example: "admin123",
        description: "Application password",
    })
    @IsString()
    @MinLength(4)
    public password!: string;
}
