import { MigrationInterface, QueryRunner } from "typeorm";

export class isAdoptedMigrations1687293005260 implements MigrationInterface {
    name = 'isAdoptedMigrations1687293005260'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "adoption" ADD "isAdopted" boolean DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "adoption" DROP COLUMN "isAdopted"`);
    }

}
