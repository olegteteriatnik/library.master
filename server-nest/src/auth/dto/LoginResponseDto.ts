import { ApiProperty } from '@nestjs/swagger';

export class LoginResponseDto {
    @ApiProperty({
        example: "jwt-token",
        description: "JWT access token",
    })
    public token!: string;
}
