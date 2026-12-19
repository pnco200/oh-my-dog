import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Adoption } from '../entity/adoption.entity';
import { uuid } from 'aws-sdk/clients/customerprofiles';

@Injectable()
export class AdoptionRepository {
  @InjectRepository(Adoption)
  private readonly adoptionRepository: Repository<Adoption>;

  async createAdoption(_adoption :Adoption): Promise<Adoption> {
    return await this.adoptionRepository.save(_adoption);
  }

  async getAdoptionsUser(_clientId :uuid): Promise<Adoption[]> {
    return await this.adoptionRepository.find({
      where:{
        creator:{
          id:_clientId
        }
      }
    });
  }
  async getAdoptionById(_id :number): Promise<Adoption> {
    return await this.adoptionRepository.findOne({
      where:{
        id:_id
      }
    });
  }
  async getAdoptionByDogNameAndOwnerMail(_dogName:string, _ownerMail:string): Promise<Adoption> {
    const posts = await this.adoptionRepository.createQueryBuilder("adoption")
    .where("LOWER(adoption.dogName) = LOWER(:dogName)", { dogName: _dogName })
    .andWhere("LOWER(adoption.contactEmail) = LOWER(:name)", { name: _ownerMail })
    .getMany(); 
    if(posts.length > 0){
      return posts[0];
    }else{
      return null;
    }
  }
  async getAllAdoptions(): Promise<Adoption[]> {
    return await this.adoptionRepository.find();
  }
  async deleteAdoption(_adoptionId:number){
    await this.adoptionRepository.delete({id:_adoptionId});
  }
  async closeAdoption(_adoptionId:number): Promise<any> {
    const result = await this.adoptionRepository.createQueryBuilder()
    .update({
      isAdopted:true
    })
    .where({
      id:_adoptionId
    })
    .returning('*')
    .execute()
    return result.raw[0];  
  }
}