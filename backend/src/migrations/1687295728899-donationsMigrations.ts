import { MigrationInterface, QueryRunner } from "typeorm";

export class donationsMigrations1687295728899 implements MigrationInterface {
    name = 'donationsMigrations1687295728899'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "donation" ("id" SERIAL NOT NULL, "title" character varying NOT NULL, "description" character varying NOT NULL, "contact" character varying, "motive" character varying NOT NULL, "startDate" TIMESTAMP WITH TIME ZONE, "finishDate" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_25fb5a541964bc5cfc18fb13a82" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "donation"`);
    }

}
