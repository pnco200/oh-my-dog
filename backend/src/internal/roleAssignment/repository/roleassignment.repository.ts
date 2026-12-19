import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RoleAssignment } from '../entity/roleassignment.entity';

@Injectable()
export class RoleAssignmentRepository {
  @InjectRepository(RoleAssignment)
  private readonly repository: Repository<RoleAssignment>;

  async create(body: RoleAssignment): Promise<RoleAssignment> {
    return this.repository.save(body);
  }

  async findByUserAndRole(_userId: string, _roleId: string): Promise<RoleAssignment> {
    return this.repository.findOne({
      relations: ['user', 'role'],
      withDeleted: false,
      where: {
        user: {
          id: _userId
        },
        role: {
          id: _roleId
        }
      }
    })
  }

  async findAll(): Promise<RoleAssignment[]> {
    const roles = await this.repository.createQueryBuilder("roleassignment")
      .leftJoinAndSelect('roleassignment.user', 'user')
      .leftJoinAndSelect('roleassignment.role', 'role')
      .select([
        'roleassignment.id',
        'roleassignment.createdat',
        'user.id',
        'user.firstName',
        'user.lastName',
        'user.username',
        'user.email',
        'role.id',
        'role.name'
      ])
      .getRawMany()
    return roles;
  }

  async findByUser(user: string): Promise<RoleAssignment[]> {
    const roles = await this.repository.createQueryBuilder("roleassignment")
      .leftJoinAndSelect('roleassignment.user', 'user')
      .leftJoinAndSelect('roleassignment.role', 'role')
      .select([
        'roleassignment.id',
        'roleassignment.createdat',
        'user.id',
        'user.firstName',
        'user.lastName',
        'user.username',
        'user.email',
        'role.id',
        'role.name'
      ])
      .where('user.id = :id', { id: user })
      .getRawMany()
    return roles;
  }

  async delete(_id: string): Promise<any> {
    return this.repository.softDelete(_id);
  }
}