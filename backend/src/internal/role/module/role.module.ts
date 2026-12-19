import { Module } from '@nestjs/common';
import { RoleService } from '../service/role.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Role } from '../entity/role.entity';
import { RoleRepository } from '../repository/role.repository';

@Module({
  imports: [TypeOrmModule.forFeature([Role])],
  providers: [RoleService, RoleRepository],
  exports: [RoleService]
})
export class RoleModule { }