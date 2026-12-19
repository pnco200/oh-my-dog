import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ConfirmEmail } from '../entity/confirmemail.entity';

@Injectable()
export class ConfirmEmailRepository {
  @InjectRepository(ConfirmEmail)
  private readonly repository: Repository<ConfirmEmail>;

  public async create(body: ConfirmEmail): Promise<ConfirmEmail> {
    return this.repository.save(body);
  }

  public async findById(_id: string): Promise<ConfirmEmail> {
    return this.repository.findOneBy({
      id: _id
    });
  }

  async updateIsConfirmedById(_id: string): Promise<ConfirmEmail> {
    const result = await this.repository.createQueryBuilder()
      .update({
        isconfirmed: true
      })
      .where({
        id: _id
      })
      .returning('*')
      .execute()
    return result.raw[0];
  }

  public async findNotUsedByEmail(_email: string): Promise<ConfirmEmail> {
    const result = await this.repository.createQueryBuilder()
      .where({
        emailaddress: _email,
        isconfirmed: false
      })
      .orderBy('createdat', 'DESC')
      .getOne()
    return result;
  }
}