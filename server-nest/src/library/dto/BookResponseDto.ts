import { ApiProperty } from '@nestjs/swagger';

export class BookResponseDto {
    @ApiProperty({
        example: 1,
        description: "Book identifier",
    })
    public id!: number;

    @ApiProperty({
        example: "War and Peace",
        description: "Book title",
    })
    public title!: string;

    @ApiProperty({
        example: 1869,
        description: "Publication year",
    })
    public year!: number;

    @ApiProperty({
        example: true,
        description: "Book availability status",
    })
    public isAvailable!: boolean;

    @ApiProperty({
        example: "printed",
        description: "Book type",
    })
    public type!: number;
}
