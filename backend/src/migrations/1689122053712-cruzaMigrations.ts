import { MigrationInterface, QueryRunner } from "typeorm";

export class cruzaMigrations1689122053712 implements MigrationInterface {
    name = 'cruzaMigrations1689122053712'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "cruza" ("id" SERIAL NOT NULL, "contact" character varying NOT NULL, "isMale" boolean NOT NULL, "dogId" integer, CONSTRAINT "REL_ff45db9c40c7266117f24fd232" UNIQUE ("dogId"), CONSTRAINT "PK_f593e08e13b68ad227c786ef640" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "cruza" ADD CONSTRAINT "FK_ff45db9c40c7266117f24fd232b" FOREIGN KEY ("dogId") REFERENCES "dogs"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cruza" DROP CONSTRAINT "FK_ff45db9c40c7266117f24fd232b"`);
        await queryRunner.query(`DROP TABLE "cruza"`);
    }

}
