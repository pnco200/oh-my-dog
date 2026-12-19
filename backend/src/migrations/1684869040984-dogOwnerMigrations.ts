import { MigrationInterface, QueryRunner } from "typeorm";

export class dogOwnerMigrations1684869040984 implements MigrationInterface {
    name = 'dogOwnerMigrations1684869040984'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "dogs" ADD "ownerId" uuid`);
        await queryRunner.query(`ALTER TABLE "dogs" ADD CONSTRAINT "FK_1661fdbf2ed1ae0d748307e0e01" FOREIGN KEY ("ownerId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "dogs" DROP CONSTRAINT "FK_1661fdbf2ed1ae0d748307e0e01"`);
        await queryRunner.query(`ALTER TABLE "dogs" DROP COLUMN "ownerId"`);
    }

}
