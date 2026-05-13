import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService {
    private pool: Pool | null = null;

    constructor(private readonly configService: ConfigService) {}

    public getPool(): Pool {
        if (this.pool) {
            return this.pool;
        }

        const host = this.configService.get<string>("db.host");
        const port = this.configService.get<number>("db.port");
        const database = this.configService.get<string>("db.name");
        const user = this.configService.get<string>("db.user");
        const password = this.configService.get<string>("db.password");

        if (!host || !port || !database || !user || !password) {
            throw new Error("Database configuration is missing");
        }

        this.pool = new Pool({
            host,
            port,
            database,
            user,
            password,
        });

        return this.pool;
    }
}
