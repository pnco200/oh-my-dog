import { Module } from '@nestjs/common';
import { TestController } from '../controller/test.controller';
import { TestService } from '../service/test.service';
import { TestRepository } from '../repository/test.repository';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PruebaIng } from '../entity/test.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PruebaIng])],
  controllers: [TestController],
  providers: [
    TestService, TestRepository
  ],
  exports: [TestService]
})
export class TestModule {}