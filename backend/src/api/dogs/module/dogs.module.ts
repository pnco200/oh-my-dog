import { Module } from "@nestjs/common";
import { Dogs } from "../entity/dogs.entity";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DogsService } from "../service/dogs.service";
import { DogsController } from "../controller/dogs.controller";
import { DogsRepository } from "../repository/dogs.repository";
import { AuthModule } from "@/api/auth/module/auth.module";
import { UserModule } from "@/internal/user/module/user.module";
import { Vaccine } from "../entity/vaccine.entity";
import { VaccineType } from "../entity/vaccine.type.entity";
import { Weight } from "../entity/weight.entity";
import { Deworm } from "../entity/deworm";
import { Walker } from "../entity/walker.entity";
import { Nursery } from "../entity/nursery.entity";
import { Cruza } from "../entity/cruza";

@Module({
  imports: [TypeOrmModule.forFeature([Dogs, Vaccine, VaccineType, Weight, Deworm, Walker, Nursery, Cruza]), AuthModule, UserModule],
  exports: [DogsService],
  controllers: [DogsController],
  providers: [DogsService, DogsRepository]
})
export class DogsModule { }