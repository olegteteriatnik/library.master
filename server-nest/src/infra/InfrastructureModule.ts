import { Module } from '@nestjs/common';
import { DatabaseService } from '../dataBase/DatabaseService';

@Module({
    providers: [DatabaseService],
    exports: [DatabaseService],
})

export class InfrastructureModule {}
