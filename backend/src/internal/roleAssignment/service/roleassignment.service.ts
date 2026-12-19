import { Role } from '@/internal/role/entity/role.entity';
import { User } from '@/internal/user/entity/user.entity';
import { Injectable, Inject } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { RoleAssignment } from '../entity/roleassignment.entity';
import { RoleAssignmentRepository } from '../repository/roleassignment.repository';

@Injectable()
export class RoleAssignmentService {
  @Inject(RoleAssignmentRepository)
  private roleAssignmentRepository: RoleAssignmentRepository;

  async createRoleAssignment(_user: User, _role: Role): Promise<RoleAssignment> {
    let roleAssignment: RoleAssignment = new RoleAssignment();
    roleAssignment.id = uuidv4();
    roleAssignment.role = _role;
    roleAssignment.user = _user;
    roleAssignment.createdat = new Date();
    return await this.roleAssignmentRepository.create(roleAssignment);
  }

  async findRoleAssignment(_userId: string, _roleId: string): Promise<RoleAssignment> {
    let roleAssignment: RoleAssignment = await this.roleAssignmentRepository.findByUserAndRole(_userId, _roleId);
    if (roleAssignment) {
      return roleAssignment;
    }
    return null
  }

  async getRoleAssignments(): Promise<RoleAssignment[]> {
    return await this.roleAssignmentRepository.findAll();
  }

  async getRoleAssignmentsForUser(userId: string): Promise<RoleAssignment[]> {
    return await this.roleAssignmentRepository.findByUser(userId);
  }

  async deleteRoleAssignment(_id: string): Promise<RoleAssignment> {
    return await this.roleAssignmentRepository.delete(_id);
  }
}