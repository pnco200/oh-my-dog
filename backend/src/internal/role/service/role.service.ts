import { Injectable, Inject } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { Role } from '../entity/role.entity';
import { RoleRepository } from '../repository/role.repository';

@Injectable()
export class RoleService {
  @Inject(RoleRepository)
  private roleRepository: RoleRepository;

  async createRole(_name: string): Promise<Role> {
    let role: Role = new Role();
    role.id = uuidv4();
    role.name = _name;
    role.createdat = new Date();
    return await this.roleRepository.create(role);
  }

  async getRoleByName(_name: string): Promise<Role> {
    return await this.roleRepository.findByName(_name);
  }

  async getRoleById(_id: string): Promise<Role> {
    return await this.roleRepository.findById(_id);
  }

  async getRoles(): Promise<Role[]> {
    return await this.roleRepository.findAll();
  }

  async deleteRole(_id: string): Promise<Role> {
    return await this.roleRepository.delete(_id);
  }
}