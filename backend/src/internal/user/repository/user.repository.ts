import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entity/user.entity';
import { uuid } from 'aws-sdk/clients/customerprofiles';

@Injectable()
export class UserRepository {
  @InjectRepository(User)
  private readonly repository: Repository<User>;

  public create(body: User): Promise<User> {
    return this.repository.save(body);
  }

  public findById(_id: string): Promise<User> {
    return this.repository.findOneBy({
      id: _id
    });
  }

  async findByEmail(_email: string): Promise<User> {
    return this.repository.findOneBy({
      email: _email
    });
  }

  async findByDni(dni: number): Promise<User> {
    return this.repository.findOneBy({
      dni: dni
    });
  }

  async findRolesByEmail(_email: string): Promise<any> {
    return await this.repository.findOne({
      where: { email: _email },
      relations: ['roleAssignment', 'roleAssignment.role']
    });
  }

  async setUserAsActive(email: string, _isActive: boolean) {
    return this.repository.update({ email }, {
      isactive: _isActive,
      emailconfirmed: true
    });
  }

  async setUserAsBlocked(email: string, _isBlocked: boolean) {
    return this.repository.update({ email }, {
      isblocked: _isBlocked
    });
  }

  async updatePassword(_email: string, _password: string): Promise<User> {
    const result = await this.repository.createQueryBuilder()
      .update({
        password: _password,
        updatedat: new Date()
      })
      .where({
        email: _email
      })
      .returning('*')
      .execute()
    return result.raw[0];
  }

  async updateAvatar(_userId: string, _avatar: string): Promise<User> {
    const result = await this.repository.createQueryBuilder()
      .update({
        avatar: _avatar,
        updatedat: new Date()
      })
      .where({
        id: _userId
      })
      .returning('*')
      .execute()
    return result.raw[0];
  }

  async addToDiscountAmount(_amount: number, _user: User): Promise<any> {
    let auxDiscount = Number(_user.discount) + Number(_amount);
    const result = await this.repository.createQueryBuilder()
      .update({
        discount: auxDiscount
      })
      .where({
        id: _user.id
      })
      .returning('*')
      .execute()
    return result.raw[0];
  }
  async restartUserDiscount(_user: User): Promise<any> {
    const result = await this.repository.createQueryBuilder()
      .update({
        discount: 0
      })
      .where({
        id: _user.id
      })
      .returning('*')
      .execute()
    return result.raw[0];
  }
  
  async findSellers(): Promise<User[]> {
    try {
      const result = await this.repository.find({
        order: {
          createdat: "DESC"
        },
        where: {
          roleAssignment: {
            role: {
              name: "User"
            }
          },
        },
        select: {
          id: true,
          name: true,
          email: true,
          avatar: true,
          isactive: true,
          isblocked: true,
          emailconfirmed: true,
          createdat: true,
          updatedat: true,
          deletedat: true
        }
      });
      return result;
    }
    catch (error) {
      throw new HttpException(error.detail, HttpStatus.CONFLICT)
    }
  }

  async findAllUsers(): Promise<User[]> {
    try {
      const result = await this.repository.find({
        order: {
          createdat: "DESC"
        },
        where: {
          roleAssignment: {
            role: {
              name: "User"
            }
          },
        }
      });
      return result;
    }
    catch (error) {
      throw new HttpException(error.detail, HttpStatus.CONFLICT)
    }
  }
}