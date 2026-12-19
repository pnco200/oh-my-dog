import { DataSource, DataSourceOptions } from "typeorm";
import * as dotenv from 'dotenv';
import { getEnvPath } from './common/helper/env.helper';
const envFilePath: string = getEnvPath(`${__dirname}/common/envs`);
dotenv.config({path: envFilePath});

const AppDataSource = new DataSource({
    type: 'postgres',
    host: process.env.DATABASE_HOST,
    port: Number(process.env.DATABASE_PORT),
    database: process.env.DATABASE_NAME,
    username: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    schema: process.env.DATABASE_SCHEMA,
    entities: ["dist/api/*/entity/*{.js,.ts}", "dist/internal/*/entity/*{.js,.ts}"],
    migrations: ['dist/migrations/*'],
    migrationsRun: process.env.DATABASE_RUN_MIGRATIONS === "true",
    migrationsTableName: process.env.DATABASE_MIGRATIONS_TABLE_NAME,
    //ssl:{
    //    rejectUnauthorized: process.env.REJECT_UNAUTHORIZED === "true"
    //},
    logging: 'all',
    logger: 'file',
    synchronize: process.env.DATABASE_SYNC === "true", 
    cli: {
        migrationsDir: ['src/migrations'],
        entitiesDir: ['src/api/*/entity/*{.js,.ts}', "src/internal/*/entity/*{.js,.ts}"]
    }
} as DataSourceOptions); 
export default AppDataSource;
