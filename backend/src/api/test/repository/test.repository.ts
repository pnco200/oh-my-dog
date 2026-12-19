import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MoreThan, MoreThanOrEqual, Repository } from 'typeorm';
import { PruebaIng } from '../entity/test.entity';

@Injectable()
export class TestRepository {

  @InjectRepository(PruebaIng)
  private readonly repository: Repository<PruebaIng>;

  public create(body: PruebaIng){
    return this.repository.save(body);
  }


  public find(_name:string): Promise<PruebaIng[]>{
    return this.repository.find({
      where:{
        name:_name,
        id: MoreThanOrEqual(5)
      },
      order:{
        name:"DESC"
      }
    });
  }
}