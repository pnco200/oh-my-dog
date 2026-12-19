import { MigrationInterface, QueryRunner } from "typeorm";

export class nurseryAndWalkerMigrations1687453564551 implements MigrationInterface {
    name = 'nurseryAndWalkerMigrations1687453564551'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "nursery" ("id" SERIAL NOT NULL, "name" character varying, "information" character varying, "location" character varying, CONSTRAINT "PK_24abd570fa2fb8244739b06eb1f" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "walker" ("id" SERIAL NOT NULL, "name" character varying, "contact" character varying, "location" character varying, CONSTRAINT "PK_44e727e603630c3787f95dd4424" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "walker"`);
        await queryRunner.query(`DROP TABLE "nursery"`);
    }

}
