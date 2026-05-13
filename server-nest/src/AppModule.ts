import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import configuration from './config/configuration';
import { envValidationSchema } from './config/validation';
import { AuthModule } from './auth/AuthModule';
import { LibraryModule } from './library/LibraryModule';

@Module({
    imports: [
        ConfigModule.forRoot({
            isGlobal: true,
            load: [configuration],
            validationSchema: envValidationSchema,
        }),
        AuthModule,
        LibraryModule,
    ],
})

export class AppModule {}
