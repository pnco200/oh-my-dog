import { ConfigService } from '@nestjs/config';
import { TypeOrmOptionsFactory, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Injectable, Inject } from '@nestjs/common';

@Injectable()
export class DbModule implements TypeOrmOptionsFactory {
    @Inject(ConfigService)
    private readonly config: ConfigService;

    public createTypeOrmOptions(): TypeOrmModuleOptions {
        return {
            type: 'postgres',
            host: this.config.get('DATABASE_HOST'),
            port: this.config.get('DATABASE_PORT'),
            username: this.config.get('DATABASE_USER'),
            password: this.config.get('DATABASE_PASSWORD'),
            database: this.config.get('DATABASE_NAME'),
            schema: this.config.get('DATABASE_SCHEMA'),
            //ssl: {
            //    rejectUnauthorized: this.config.get('REJECT_UNAUTHORIZED') === "true"
            //},
            entities: ["dist/api/*/entity/*{.js,.ts}", "dist/internal/*/entity/*{.js,.ts}"],
            synchronize: this.config.get('DATABASE_SYNC') === "true",
            logging: false,
            retryAttempts: 0
        }
    }
};