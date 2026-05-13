import { Module } from '@nestjs/common';
import { LibraryController } from './LibraryController';
import { LibraryService } from './LibraryService';
import { InfrastructureModule } from '../infra/InfrastructureModule';

@Module({
    imports: [InfrastructureModule],
    controllers: [LibraryController],
    providers: [LibraryService],
    exports: [LibraryService],
})

export class LibraryModule {}
