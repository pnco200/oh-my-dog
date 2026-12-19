import { MigrationInterface, QueryRunner } from "typeorm";

export class AdoptionAndNeuteredMigrations1687211880489 implements MigrationInterface {
    name = 'AdoptionAndNeuteredMigrations1687211880489'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "adoption" ("id" SERIAL NOT NULL, "dogName" character varying NOT NULL, "dogColor" character varying NOT NULL, "birthDate" TIMESTAMP WITH TIME ZONE, "dogRace" character varying NOT NULL, "dogHistory" character varying NOT NULL, "dogDetail" character varying NOT NULL, "contactName" character varying NOT NULL, "contactPhone" character varying, "contactEmail" character varying, "creatorId" uuid, CONSTRAINT "PK_bf86d90324541b197d4ac5362a5" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "dogs" ADD "isNeutered" character varying DEFAULT false`);
        await queryRunner.query(`ALTER TABLE "dogs" ADD "neteuredDate" TIMESTAMP WITH TIME ZONE`);
        await queryRunner.query(`ALTER TABLE "adoption" ADD CONSTRAINT "FK_a05e8890dccaa58aecbda124359" FOREIGN KEY ("creatorId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "adoption" DROP CONSTRAINT "FK_a05e8890dccaa58aecbda124359"`);
        await queryRunner.query(`ALTER TABLE "dogs" DROP COLUMN "neteuredDate"`);
        await queryRunner.query(`ALTER TABLE "dogs" DROP COLUMN "isNeutered"`);
        await queryRunner.query(`DROP TABLE "adoption"`);
    }

}
