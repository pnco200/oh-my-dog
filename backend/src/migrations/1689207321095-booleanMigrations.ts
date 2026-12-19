import { MigrationInterface, QueryRunner } from "typeorm";

export class booleanMigrations1689207321095 implements MigrationInterface {
    name = 'booleanMigrations1689207321095'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "foundlost" DROP COLUMN "isLost"`);
        await queryRunner.query(`ALTER TABLE "foundlost" ADD "isLost" boolean DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "foundlost" DROP COLUMN "isClosed"`);
        await queryRunner.query(`ALTER TABLE "foundlost" ADD "isClosed" boolean DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "foundlost" DROP COLUMN "isClosed"`);
        await queryRunner.query(`ALTER TABLE "foundlost" ADD "isClosed" character varying DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "foundlost" DROP COLUMN "isLost"`);
        await queryRunner.query(`ALTER TABLE "foundlost" ADD "isLost" character varying DEFAULT false`);
    }

}
