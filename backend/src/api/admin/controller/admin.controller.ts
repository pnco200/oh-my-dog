import { Body, Controller, Inject, Post, Get, ClassSerializerInterceptor, UseInterceptors, UseGuards, Req, HttpCode, Headers, Delete, Param } from '@nestjs/common';
import { RoleAssignmentDto, RoleDto } from '../dto/admin.dto';
import { AdminService } from '../service/admin.service';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import RoleGuard from '../guard/roles.guard';
import RoleEnum from '@/internal/role/enum/role.enum';
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { Role } from '@/internal/role/entity/role.entity';
import { User } from '@/internal/user/entity/user.entity';

@ApiTags('Admin')
@Controller('ing/admin')
export class AdminController {
  @Inject(AdminService)
  private readonly adminService: AdminService;

}