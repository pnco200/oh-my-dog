import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FoundLost } from '../entity/foundlost.entity';


@Injectable()
export class FoundLostRepository {
  @InjectRepository(FoundLost)
  private readonly foundLostRepository: Repository<FoundLost>;
  
  async createFoundLost(foundLost :FoundLost): Promise<FoundLost> {
    return await this.foundLostRepository.save(foundLost);
  }
  async getByDescriptionAndContact(description:string, contact: string): Promise<FoundLost> {
    const posts = await this.foundLostRepository.createQueryBuilder("foundlost")
    .where("LOWER(foundlost.contact) = LOWER(:contact)", { contact: contact })
    .andWhere("LOWER(foundlost.description) = LOWER(:description)", { description: description })
    .getMany();  
    if(posts.length > 0){
      return posts[0];
    }else{
      return null;
    }
  }

  async deleteFoundLost(_id :number) {
    await this.foundLostRepository.delete({id:_id});
  }
  async softDeleteFoundLost(_id :number) {
    await this.foundLostRepository.softDelete({id:_id});
  }
  async findAllFoundLost(): Promise<FoundLost[]> {
    return await this.foundLostRepository.find();
  }
  async findFoundLostById(_id:number): Promise<FoundLost> {
    return await this.foundLostRepository.findOne({
      where:{
        id:_id
      }
    });
  }
  async findFoundLostOfClientId(_clientId:string): Promise<FoundLost[]> {
    return await this.foundLostRepository.find({
      where:{
        client:{
          id:_clientId
        }
      }
    });  
  }

}