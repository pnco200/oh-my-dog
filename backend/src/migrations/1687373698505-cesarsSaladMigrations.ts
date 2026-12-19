import { MigrationInterface, QueryRunner } from "typeorm";

export class cesarsSaladMigrations1687373698505 implements MigrationInterface {
    name = 'cesarsSaladMigrations1687373698505'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "card" ("id" SERIAL NOT NULL, "cardNumber" character varying NOT NULL, "expire_month" character varying NOT NULL, "expire_year" character varying NOT NULL, "name" character varying NOT NULL, "securityCode" numeric NOT NULL, "balance" numeric NOT NULL, CONSTRAINT "PK_9451069b6f1199730791a7f4ae4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "payment" ("id" SERIAL NOT NULL, "amount" numeric NOT NULL, "date" TIMESTAMP WITH TIME ZONE NOT NULL, "cardId" integer, "donationId" integer, CONSTRAINT "PK_fcaec7df5adf9cac408c686b2ab" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "user" ADD "discount" numeric DEFAULT '0'`);
        await queryRunner.query(`ALTER TABLE "appointment" ADD "discount" numeric`);
        await queryRunner.query(`ALTER TABLE "payment" ADD CONSTRAINT "FK_b9cf26d1085774e247346886638" FOREIGN KEY ("cardId") REFERENCES "card"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "payment" ADD CONSTRAINT "FK_bc16d7c930014d8e3694fb1a20f" FOREIGN KEY ("donationId") REFERENCES "donation"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "payment" DROP CONSTRAINT "FK_bc16d7c930014d8e3694fb1a20f"`);
        await queryRunner.query(`ALTER TABLE "payment" DROP CONSTRAINT "FK_b9cf26d1085774e247346886638"`);
        await queryRunner.query(`ALTER TABLE "appointment" DROP COLUMN "discount"`);
        await queryRunner.query(`ALTER TABLE "user" DROP COLUMN "discount"`);
        await queryRunner.query(`DROP TABLE "payment"`);
        await queryRunner.query(`DROP TABLE "card"`);
    }

}
