import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../dataBase/DatabaseService';
import { BookEntity } from './interfaces';

@Injectable()
export class LibraryService {
    constructor(private readonly databaseService: DatabaseService) {}

    public async getBookList(): Promise<BookEntity[]> {
        const pool = this.databaseService.getPool();
        const result = await pool.query('SELECT * FROM books ORDER BY id ASC');

        return result.rows;
    }
}
