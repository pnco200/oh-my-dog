import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from '../entity/role.entity';

@Injectable()
export class RoleRepository {
  @InjectRepository(Role)
  private readonly repository: Repository<Role>;

  public create(body: Role): Promise<Role> {
    return this.repository.save(body);
  }

  public findById(_id: string): Promise<Role> {
    return this.repository.findOneBy({
      id: _id
    });
  }

  public findByName(_name: string): Promise<Role> {
    return this.repository.findOneBy({
      name: _name
    });
  }

  public findAll(): Promise<Role[]> {
    return this.repository.find(undefined); //Undefined returns all
  }

  public delete(_id: string): Promise<any> {
    return this.repository.softDelete(_id);
  }
}