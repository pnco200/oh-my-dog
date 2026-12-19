import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "@/api/auth/module/auth.module";
import { UserModule } from "@/internal/user/module/user.module";

import { Adoption } from "../entity/adoption.entity";
import { AdoptionService } from "../service/adoption.service";
import { AdoptionRepository } from "../repository/adoption.repository";
import { AdoptionController } from "../controller/adoption.controller";

@Module({
  imports: [TypeOrmModule.forFeature([Adoption]), AuthModule, UserModule],
  exports: [AdoptionService],
  controllers: [AdoptionController],
  providers: [AdoptionRepository, AdoptionService]
})
export class AdoptionModule { }