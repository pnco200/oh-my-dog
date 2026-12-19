import { MigrationInterface, QueryRunner } from "typeorm";

export class foundLostMigrations1689128310468 implements MigrationInterface {
    name = 'foundLostMigrations1689128310468'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "foundlost" ("id" SERIAL NOT NULL, "contact" character varying, "description" character varying, "isLost" character varying DEFAULT false, "isClosed" character varying DEFAULT false, "deletedat" TIMESTAMP WITH TIME ZONE, "image" bytea, "clientId" uuid, CONSTRAINT "PK_2db255bdea14cf93833fea5124d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "foundlost" ADD CONSTRAINT "FK_ecb75f4bf7644b0e5de333bd8f5" FOREIGN KEY ("clientId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "foundlost" DROP CONSTRAINT "FK_ecb75f4bf7644b0e5de333bd8f5"`);
        await queryRunner.query(`DROP TABLE "foundlost"`);
    }

}
