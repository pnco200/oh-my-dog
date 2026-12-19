import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "@/api/auth/module/auth.module";
import { UserModule } from "@/internal/user/module/user.module";
import { Donation } from "../entity/donation.entity";
import { DonationService } from "../service/donation.service";
import { DonationRepository } from "../repository/donation.repository";
import { DonationController } from "../controller/donation.controller";
import { Card } from "../entity/card.entity";
import { Payment } from "../entity/payment.entity";


@Module({
  imports: [TypeOrmModule.forFeature([Donation, Card, Payment]), AuthModule, UserModule],
  exports: [DonationService],
  controllers: [DonationController],
  providers: [DonationRepository, DonationService]
})
export class DonationModule { }