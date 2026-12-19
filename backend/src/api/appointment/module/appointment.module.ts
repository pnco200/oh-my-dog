import { Module } from "@nestjs/common";
import { Appointment } from "../entity/appointment.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AppointmentService } from "../service/appointment.service";
import { AppointmentController } from "../controller/appointment.controller";
import { AppointmentRepository } from "../repository/appointment.repository";
import { UserRepository } from "@/internal/user/repository/user.repository";
import { AuthHelper } from "@/api/auth/helper/auth.helper";
import { AuthModule } from "@/api/auth/module/auth.module";
import { UserModule } from "@/internal/user/module/user.module";
import { UserService } from "@/internal/user/service/user.service";
import { Motive } from "../entity/motive.entity";
import { DogsModule } from "@/api/dogs/module/dogs.module";

@Module({
  imports: [TypeOrmModule.forFeature([Appointment, Motive]), AuthModule, UserModule, DogsModule],
  exports: [AppointmentService],
  controllers: [AppointmentController],
  providers: [AppointmentService,AppointmentRepository]
})
export class AppointmentModule { }