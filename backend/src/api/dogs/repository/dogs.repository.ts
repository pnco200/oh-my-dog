import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Dogs } from '../entity/dogs.entity';
import { uuid } from 'aws-sdk/clients/customerprofiles';
import { Vaccine } from '../entity/vaccine.entity';
import { Deworm } from '../entity/deworm';
import { Weight } from '../entity/weight.entity';
import { VaccineType } from '../entity/vaccine.type.entity';
import { Nursery } from '../entity/nursery.entity';
import { Walker } from '../entity/walker.entity';
import { Cruza } from '../entity/cruza';

@Injectable()
export class DogsRepository {
  @InjectRepository(Dogs)
  private readonly dogsRepository: Repository<Dogs>;
  @InjectRepository(Vaccine)
  private readonly vaccineRepository: Repository<Vaccine>;
  @InjectRepository(Deworm)
  private readonly dewormRepository: Repository<Deworm>;
  @InjectRepository(Weight)
  private readonly weightRepository: Repository<Weight>;
  @InjectRepository(VaccineType)
  private readonly vaccineTypeRepository: Repository<VaccineType>;
  @InjectRepository(Nursery)
  private readonly nurseryRepository: Repository<Nursery>;
  @InjectRepository(Walker)
  private readonly walkerRepository: Repository<Walker>;
  @InjectRepository(Cruza)
  private readonly cruzaRepository: Repository<Cruza>;
  async createDog(_dog: Dogs): Promise<Dogs> {
    return await this.dogsRepository.save(_dog);
  }
  async createCruza(cruza: Cruza): Promise<Cruza> {
    return await this.cruzaRepository.save(cruza);
  }
  async deleteCruza(_id: number) {
    await this.cruzaRepository.delete({ id: _id });
  }
  async getMatchesByRace(_cruza: Cruza): Promise<Cruza[]> {
    const posts = await this.cruzaRepository.createQueryBuilder("cruza")
      .innerJoinAndSelect("cruza.dog", "dog")
      .innerJoinAndSelect("dog.owner", "owner")
      .where("LOWER(dog.race) = LOWER(:race)", { race: _cruza.dog.race })
      .andWhere("cruza.isMale = :gender", { gender: !_cruza.isMale })
      .getMany();
    return posts;
  }
  async getMatchesByGender(_cruza: Cruza): Promise<Cruza[]> {
    const posts = await this.cruzaRepository.createQueryBuilder("cruza")
      .innerJoinAndSelect("cruza.dog", "dog")
      .innerJoinAndSelect("dog.owner", "owner")
      .where("cruza.isMale = :gender", { gender: !_cruza.isMale })
      .getMany();
    return posts;
  }
  async createNursery(_nursery: Nursery): Promise<Nursery> {
    return await this.nurseryRepository.save(_nursery);
  }
  async findAllNurseries(): Promise<Nursery[]> {
    return await this.nurseryRepository.find();
  }
  async findAllWalkers(): Promise<Walker[]> {
    return await this.walkerRepository.find();
  }
  async createWalker(_walker: Walker): Promise<Walker> {
    return await this.walkerRepository.save(_walker);
  }

  async getUserDogs(_clientId: uuid): Promise<Dogs[]> {
    return await this.dogsRepository.find({
      where: {
        owner: {
          id: _clientId
        }
      }
    });
  }
  async getUserCruzas(_clientId: uuid): Promise<Cruza[]> {
    return await this.cruzaRepository.find({
      where: {
        dog: {
          owner: {
            id: _clientId
          }
        }
      },
      relations:{dog:true}
    });
  }
  async getDogsForCruzaOfClientId(_clientId: uuid): Promise<Dogs[]> {
    const cruzas = await this.cruzaRepository.find({
      where: {
        dog:
        {
          owner: {
            id: _clientId
          },
          isNeutered: false
        }
      },
      relations:{dog:true}
    });
    let dogs = await this.dogsRepository.find({
      where: {
          owner: {
            id: _clientId
          },
          isNeutered: false
      }
    });
    const dogsInCruza : Dogs[] = [];
    for (let i = 0; i < cruzas.length; i++) {
      dogsInCruza.push(cruzas[i].dog);
    }
    const finalArray = dogs.filter(obj1 => !dogsInCruza.some(obj2 => obj2.id === obj1.id));
    
    return finalArray;
  }
  async getAllCruzas(): Promise<Cruza[]> {
    return await this.cruzaRepository.find({
      relations:{
        dog:{
          owner:true
        }
      }
    });
  }

  async getDogByNameAndOwner(_dogName: string, _ownerId: uuid): Promise<Dogs> {
    return await this.dogsRepository.findOne({
      where: {
        name: _dogName,
        owner: {
          id: _ownerId
        }
      }
    });
  }

  async updateNeutered(_dogId: number, _confirmation: boolean, _neuteredDate: Date): Promise<any> {
    const result = await this.dogsRepository.createQueryBuilder()
      .update({
        isNeutered: _confirmation,
        neteuredDate: _neuteredDate
      })
      .where({
        id: _dogId
      })
      .returning('*')
      .execute()
    return result.raw[0];
  }

  async getDogById(_dogId: number): Promise<Dogs> {
    return await this.dogsRepository.findOne({
      where: {
        id: _dogId
      }
    });
  }

  async getCruzaByDog(_dogId: number): Promise<Cruza> {
    return await this.cruzaRepository.findOne({
      where: {
        dog: {
          id: _dogId
        }
      }
    });
  }
  async getVaccineTypeById(_typeId: number): Promise<VaccineType> {
    return await this.vaccineTypeRepository.findOne({
      where: {
        id: _typeId
      }
    });
  }
  async getVaccinesOfTypeOrderedDesc(_typeId: number, _dogId: number): Promise<Vaccine[]> {
    return await this.vaccineRepository.find({
      where: {
        type: {
          id: _typeId
        },
        dog: {
          id: _dogId
        }
      },
      order: {
        date: "DESC"
      }
    });
  }

  async getDogOfUserByIds(_clientId: uuid, dogId: number): Promise<Dogs> {
    return await this.dogsRepository.findOneBy({
      id: dogId,
      owner: {
        id: _clientId
      }
    });
  }
  async getCruzaById(cruzaId: number): Promise<Cruza> {
    const result = await this.cruzaRepository.find({
      where: {
        id: cruzaId
      },
      relations: {
        dog: true
      }
    });
    return result.length > 0 ? result[0] : null;
  }
  async getVaccineOfDogById(_dogId: number): Promise<Vaccine[]> {
    return await this.vaccineRepository.find({
      where: {
        dog: {
          id: _dogId
        }
      }
    });
  }
  async getWeightsOfDogById(_dogId: number): Promise<Weight[]> {
    return await this.weightRepository.find({
      where: {
        dog: {
          id: _dogId
        }
      }
    });
  }
  async getDewormsOfDogById(_dogId: number): Promise<Deworm[]> {
    return await this.dewormRepository.find({
      where: {
        dog: {
          id: _dogId
        }
      }
    });
  }

  async getAllDogs(): Promise<Dogs[]> {
    return await this.dogsRepository.find();
  }

  async addVaccine(_vaccine: Vaccine): Promise<Vaccine> {
    return await this.vaccineRepository.save(_vaccine);
  }
  async addWeight(_weight: Weight): Promise<Weight> {
    return await this.weightRepository.save(_weight);
  }
  async addDeworm(_deworm: Deworm): Promise<Deworm> {
    return await this.dewormRepository.save(_deworm);
  }
}