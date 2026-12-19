import { MigrationInterface, QueryRunner } from "typeorm";

export class stage2Migrations1684786847513 implements MigrationInterface {
    name = 'stage2Migrations1684786847513'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "motive" ("id" SERIAL NOT NULL, "name" character varying, "price" numeric, CONSTRAINT "PK_659acf617a1493948ea3936197a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "appointment" ("id" SERIAL NOT NULL, "isConfirmed" boolean NOT NULL DEFAULT false, "isMorning" boolean NOT NULL DEFAULT false, "message" character varying, "date" TIMESTAMP WITH TIME ZONE, "userId" uuid, "motiveId" integer, CONSTRAINT "PK_e8be1a53027415e709ce8a2db74" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "vaccine_type" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "seniorDays" numeric NOT NULL, "juniorDays" numeric NOT NULL, "olderThanMonths" numeric NOT NULL, CONSTRAINT "PK_cfcd3c9e2653d296fa54c36052e" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "vaccine" ("id" SERIAL NOT NULL, "date" TIMESTAMP WITH TIME ZONE, "typeId" integer, "dogId" integer, CONSTRAINT "PK_3879829f8d2e396157ebffab918" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "weight" ("id" SERIAL NOT NULL, "weight" numeric NOT NULL, "date" TIMESTAMP WITH TIME ZONE, "dogId" integer, CONSTRAINT "PK_d62a2bdd27e5c173f24c4c73a41" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "dogs" ("id" SERIAL NOT NULL, "name" character varying, "detail" character varying, "medicalHistory" character varying, "color" character varying, "race" character varying, "birthDate" TIMESTAMP WITH TIME ZONE, "image" bytea, CONSTRAINT "PK_c0911b1d44db6cdd303c6d6afc9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "deworm" ("id" SERIAL NOT NULL, "date" TIMESTAMP WITH TIME ZONE, "dogId" integer, CONSTRAINT "PK_44b1dd1a2778bddb5bb28d36445" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "appointment" ADD CONSTRAINT "FK_2a990a304a43ccc7415bf7e3a99" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "appointment" ADD CONSTRAINT "FK_c6e59eb90bba87329573aed101c" FOREIGN KEY ("motiveId") REFERENCES "motive"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "vaccine" ADD CONSTRAINT "FK_9c5c2bbd244f9beec4fad847c7e" FOREIGN KEY ("typeId") REFERENCES "vaccine_type"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "vaccine" ADD CONSTRAINT "FK_9b2413f5c86781064586ab36a68" FOREIGN KEY ("dogId") REFERENCES "dogs"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "weight" ADD CONSTRAINT "FK_db72794f66f9ec2b81a3ef24d6e" FOREIGN KEY ("dogId") REFERENCES "dogs"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "deworm" ADD CONSTRAINT "FK_a8ccf4ed927d786df94855bbdeb" FOREIGN KEY ("dogId") REFERENCES "dogs"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "deworm" DROP CONSTRAINT "FK_a8ccf4ed927d786df94855bbdeb"`);
        await queryRunner.query(`ALTER TABLE "weight" DROP CONSTRAINT "FK_db72794f66f9ec2b81a3ef24d6e"`);
        await queryRunner.query(`ALTER TABLE "vaccine" DROP CONSTRAINT "FK_9b2413f5c86781064586ab36a68"`);
        await queryRunner.query(`ALTER TABLE "vaccine" DROP CONSTRAINT "FK_9c5c2bbd244f9beec4fad847c7e"`);
        await queryRunner.query(`ALTER TABLE "appointment" DROP CONSTRAINT "FK_c6e59eb90bba87329573aed101c"`);
        await queryRunner.query(`ALTER TABLE "appointment" DROP CONSTRAINT "FK_2a990a304a43ccc7415bf7e3a99"`);
        await queryRunner.query(`DROP TABLE "deworm"`);
        await queryRunner.query(`DROP TABLE "dogs"`);
        await queryRunner.query(`DROP TABLE "weight"`);
        await queryRunner.query(`DROP TABLE "vaccine"`);
        await queryRunner.query(`DROP TABLE "vaccine_type"`);
        await queryRunner.query(`DROP TABLE "appointment"`);
        await queryRunner.query(`DROP TABLE "motive"`);
    }

}
