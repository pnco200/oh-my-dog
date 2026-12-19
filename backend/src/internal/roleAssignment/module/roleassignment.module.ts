import { Module } from '@nestjs/common';
import { RoleAssignmentService } from '../service/roleassignment.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoleAssignment } from '../entity/roleassignment.entity';
import { RoleAssignmentRepository } from '../repository/roleassignment.repository';

@Module({
  imports: [TypeOrmModule.forFeature([RoleAssignment])],
  providers: [RoleAssignmentService, RoleAssignmentRepository],
  exports: [RoleAssignmentService]
})
export class RoleAssignmentModule { }