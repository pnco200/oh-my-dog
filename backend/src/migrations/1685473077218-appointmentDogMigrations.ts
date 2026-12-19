import { MigrationInterface, QueryRunner } from "typeorm";

export class appointmentDogMigrations1685473077218 implements MigrationInterface {
    name = 'appointmentDogMigrations1685473077218'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "appointment" ADD "dogId" integer`);
        await queryRunner.query(`ALTER TABLE "appointment" ADD CONSTRAINT "FK_f17d9121f4a40429a9c85bd7a67" FOREIGN KEY ("dogId") REFERENCES "dogs"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "appointment" DROP CONSTRAINT "FK_f17d9121f4a40429a9c85bd7a67"`);
        await queryRunner.query(`ALTER TABLE "appointment" DROP COLUMN "dogId"`);
    }

}
