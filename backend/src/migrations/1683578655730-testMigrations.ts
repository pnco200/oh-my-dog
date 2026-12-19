import { MigrationInterface, QueryRunner } from "typeorm";

export class testMigrations1683578655730 implements MigrationInterface {
    name = 'testMigrations1683578655730'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "pruebaing" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_ffbb5ed68fdb0fbee2888278921" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "pruebaing"`);
    }

}
