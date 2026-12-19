import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ForgotPassword } from '../entity/forgotpassword.entity';

@Injectable()
export class ForgotPasswordRepository {
  @InjectRepository(ForgotPassword)
  private readonly repository: Repository<ForgotPassword>;

  public async create(body: ForgotPassword): Promise<ForgotPassword> {
    return this.repository.save(body);
  }

  public async findById(_id: string): Promise<ForgotPassword> {
    return this.repository.findOneBy({
      id: _id
    });
  }

  async updateIsUsedById(_id: string): Promise<ForgotPassword> {
    const result = await this.repository.createQueryBuilder()
      .update({
        isused: true
      })
      .where({
        id: _id
      })
      .returning('*')
      .execute()
    return result.raw[0];
  }
}