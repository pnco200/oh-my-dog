import { MigrationInterface, QueryRunner } from "typeorm";

export class initialMigration1683560943271 implements MigrationInterface {
    name = 'initialMigration1683560943271'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "forgotpassword" ("id" uuid NOT NULL, "emailaddress" character varying, "token" character varying, "isused" boolean NOT NULL DEFAULT false, "userid" uuid, CONSTRAINT "PK_3a2e950e2c1d569827effd54334" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "confirmemail" ("id" uuid NOT NULL, "emailaddress" character varying, "token" character varying, "isconfirmed" boolean NOT NULL DEFAULT false, "createdat" TIMESTAMP WITH TIME ZONE, "userid" uuid, CONSTRAINT "PK_d2f5644c837fb9026668791517c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "user" ("id" uuid NOT NULL, "name" character varying NOT NULL, "email" character varying NOT NULL, "avatar" character varying, "password" character varying NOT NULL, "isactive" boolean NOT NULL DEFAULT false, "isblocked" boolean NOT NULL DEFAULT false, "emailconfirmed" boolean NOT NULL DEFAULT false, "createdat" TIMESTAMP WITH TIME ZONE, "updatedat" TIMESTAMP WITH TIME ZONE, "deletedat" TIMESTAMP WITH TIME ZONE, CONSTRAINT "UQ_e12875dfb3b1d92d7d7c5377e22" UNIQUE ("email"), CONSTRAINT "PK_cace4a159ff9f2512dd42373760" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "roleassignment" ("id" uuid NOT NULL, "createdat" TIMESTAMP WITH TIME ZONE NOT NULL, "deletedat" TIMESTAMP WITH TIME ZONE, "roleId" uuid, "userId" uuid, CONSTRAINT "PK_618a6083b4a1bec42ed75a6c111" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "role" ("id" uuid NOT NULL, "name" character varying NOT NULL, "createdat" TIMESTAMP WITH TIME ZONE NOT NULL, "deletedat" TIMESTAMP WITH TIME ZONE, CONSTRAINT "PK_b36bcfe02fc8de3c57a8b2391c2" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "forgotpassword" ADD CONSTRAINT "FK_ca9bdf76923a21d255287188aa1" FOREIGN KEY ("userid") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "confirmemail" ADD CONSTRAINT "FK_44402cf51135685aa51f4db7108" FOREIGN KEY ("userid") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "roleassignment" ADD CONSTRAINT "FK_02d3adc2184274c75001154cafa" FOREIGN KEY ("roleId") REFERENCES "role"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "roleassignment" ADD CONSTRAINT "FK_5d883e5baf8fd97a14b3552dbfe" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "roleassignment" DROP CONSTRAINT "FK_5d883e5baf8fd97a14b3552dbfe"`);
        await queryRunner.query(`ALTER TABLE "roleassignment" DROP CONSTRAINT "FK_02d3adc2184274c75001154cafa"`);
        await queryRunner.query(`ALTER TABLE "confirmemail" DROP CONSTRAINT "FK_44402cf51135685aa51f4db7108"`);
        await queryRunner.query(`ALTER TABLE "forgotpassword" DROP CONSTRAINT "FK_ca9bdf76923a21d255287188aa1"`);
        await queryRunner.query(`DROP TABLE "role"`);
        await queryRunner.query(`DROP TABLE "roleassignment"`);
        await queryRunner.query(`DROP TABLE "user"`);
        await queryRunner.query(`DROP TABLE "confirmemail"`);
        await queryRunner.query(`DROP TABLE "forgotpassword"`);
    }

}
