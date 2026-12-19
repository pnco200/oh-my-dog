import { Role } from '@/internal/role/entity/role.entity';
import { User } from '@/internal/user/entity/user.entity';
import { RoleService } from '@/internal/role/service/role.service';
import { UserService } from '@/internal/user/service/user.service';
import { RoleAssignmentDto, RoleDto } from '../dto/admin.dto';
import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { RoleAssignmentService } from '@/internal/roleAssignment/service/roleassignment.service';
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';

@Injectable()
export class AdminService {
  @Inject(RoleService)
  private readonly roleService: RoleService;

  @Inject(RoleAssignmentService)
  private readonly roleAssignmentService: RoleAssignmentService;

  @Inject(UserService)
  private readonly userService: UserService;

  public async createRole(body: RoleDto): Promise<any | never> {
    const { name }: RoleDto = body;

    let role: Role = await this.roleService.getRoleByName(name);
    if (role) {
      throw new HttpException('A role with that name already exists', HttpStatus.BAD_REQUEST);
    }

    role = await this.roleService.createRole(name);

    if (role.createdat) {
      return {
        "message": "Role created successfully",
        "statusCode": HttpStatus.OK
      }
    }
  }

  public async assignRole(body: RoleAssignmentDto): Promise<any | never> {
    const { roleId, userId }: RoleAssignmentDto = body;
    //Check if the role exists
    const role: Role = await this.roleService.getRoleById(roleId);
    if (!role) {
      throw new HttpException('No role found', HttpStatus.NOT_FOUND);
    }
    //Check if the user exists
    const user: User = await this.userService.getById(userId);
    if (!user) {
      throw new HttpException('No user found', HttpStatus.NOT_FOUND);
    }
    //Check if the user already has the role
    let roleAssignment: RoleAssignment = await this.roleAssignmentService.findRoleAssignment(user.id, role.id);
    if (roleAssignment) {
      throw new HttpException('Role assignment already exists', HttpStatus.BAD_REQUEST);
    }
    roleAssignment = await this.roleAssignmentService.createRoleAssignment(user, role);
    if (roleAssignment) {
      return {
        "message": "Role assigned",
        "statusCode": HttpStatus.OK
      }
    }
  }

  public async getRoles(): Promise<Role[] | never> {
    return await this.roleService.getRoles();
  }

  public async getRoleAssignments(): Promise<RoleAssignment[] | never> {
    return await this.roleAssignmentService.getRoleAssignments();
  }

  public async getRoleAssignmentsForUser(userId: string): Promise<RoleAssignment[] | never> {
    
    return await this.roleAssignmentService.getRoleAssignmentsForUser(userId);
  }

  public async deleteRole(body: RoleDto): Promise<any | never> {
    const { name }: RoleDto = body;

    let role: Role = await this.roleService.getRoleByName(name);
    if (!role) {
      throw new HttpException('No role found', HttpStatus.NOT_FOUND);
    }

    role = await this.roleService.deleteRole(role.id);

    if (role) {
      return {
        "message": "Role deleted successfully",
        "statusCode": HttpStatus.OK
      }
    }
  }

  public async deleteRoleAssignment(body: RoleAssignmentDto): Promise<any | never> {
    const { roleId, userId }: RoleAssignmentDto = body;
    //Check if the role exists
    const role: Role = await this.roleService.getRoleById(roleId);
    if (!role) {
      throw new HttpException('No role found', HttpStatus.NOT_FOUND);
    }
    //Check if the user exists
    const user: User = await this.userService.getById(userId);
    if (!user) {
      throw new HttpException('No user found', HttpStatus.NOT_FOUND);
    }
    //Check if the user already has the role
    let roleAssignment: RoleAssignment = await this.roleAssignmentService.findRoleAssignment(user.id, role.id);
    if (!roleAssignment) {
      throw new HttpException('Role assignment not found', HttpStatus.NOT_FOUND);
    }

    roleAssignment = await this.roleAssignmentService.deleteRoleAssignment(roleAssignment.id);
    if (roleAssignment) {
      return {
        "message": "Role assignment deleted successfully",
        "statusCode": HttpStatus.OK
      }
    }
  }

  public async getAllSellers(): Promise<any | never> {
    //Check if the user exists
    const users: User[] = await this.userService.findAllSellers();
    if (!users) {
      throw new HttpException('No users found', HttpStatus.NOT_FOUND);
    }

    return users;
  }
}