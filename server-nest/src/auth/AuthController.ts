import { Body, Controller, Post } from '@nestjs/common';
import {
    ApiBody,
    ApiOperation,
    ApiOkResponse,
    ApiTags,
    ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AuthService } from './AuthService';
import { LoginDto, LoginResponseDto } from './dto';
import { LoginResponse } from './interfaces';

@ApiTags("Auth")
@Controller("auth")
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post("login")
    @ApiOperation({ summary: "Authenticate user and return JWT token" })
    @ApiBody({ type: LoginDto })
    @ApiOkResponse({
        description: "User successfully authenticated",
        type: LoginResponseDto,
    })
    @ApiUnauthorizedResponse({
        description: "Invalid username or password",
    })
    public login(@Body() payload: LoginDto): LoginResponse {
        return this.authService.login(payload);
    }
}
