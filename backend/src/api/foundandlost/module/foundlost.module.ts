import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "@/api/auth/module/auth.module";
import { UserModule } from "@/internal/user/module/user.module";

import { FoundLostService } from "../service/foundlost.service";
import { FoundLostController } from "../controller/foundlost.controller";
import { FoundLostRepository } from "../repository/foundlost.repository";
import { FoundLost } from "../entity/foundlost.entity";

@Module({
  imports: [TypeOrmModule.forFeature([FoundLost]), AuthModule, UserModule],
  exports: [FoundLostService],
  controllers: [FoundLostController],
  providers: [FoundLostService, FoundLostRepository]
})
export class FoundLostModule { }