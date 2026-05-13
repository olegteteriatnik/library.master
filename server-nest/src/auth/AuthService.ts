import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import jwt from 'jsonwebtoken';
import { LoginRequestPayload, LoginResponse } from './interfaces';

const TOKEN_EXPIRATION = "8h";

@Injectable()
export class AuthService {
    constructor(private readonly configService: ConfigService) {}

    public login(payload: LoginRequestPayload): LoginResponse {
        const username = this.configService.get<string>("auth.username");
        const password = this.configService.get<string>("auth.password");
        const secretKey = this.configService.get<string>("auth.secretKey");

        if (!username || !password || !secretKey) {
            throw new Error("Auth configuration is missing");
        }

        if (
            payload.username !== username ||
            payload.password !== password
        ) {
            throw new UnauthorizedException("Invalid username or password");
        }

        const token = jwt.sign({ username }, secretKey, { expiresIn: TOKEN_EXPIRATION });

        return { token };
    }
}
