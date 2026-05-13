import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { LibraryService } from './LibraryService';
import { BookEntity } from './interfaces';
import { BookResponseDto } from './dto';

@ApiTags("Library")
@Controller("library")
export class LibraryController {
    constructor(private readonly libraryService: LibraryService) {}

    @Get("list")
    @ApiOperation({ summary: "Get full list of books" })
    @ApiOkResponse({
        description: "List of books returned successfully",
        type: BookResponseDto,
        isArray: true,
    })
    public list(): Promise<BookEntity[]> {
        return this.libraryService.getBookList();
    }
}
