import { AuthModule } from '@/api/auth/module/auth.module';
import { RoleModule } from '@/internal/role/module/role.module';
import { RoleAssignmentModule } from '@/internal/roleAssignment/module/roleassignment.module';
import { UserModule } from '@/internal/user/module/user.module';
import { Module } from '@nestjs/common';
import { AdminController } from '../controller/admin.controller';
import { AdminService } from '../service/admin.service';

@Module({
  imports: [AuthModule, RoleModule, RoleAssignmentModule, UserModule],
  controllers: [AdminController],
  providers: [AdminService]
})
export class AdminModule { }