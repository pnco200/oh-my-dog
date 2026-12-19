import { RoleService } from '@/internal/role/service/role.service';
import { UserService } from '@/internal/user/service/user.service';
import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { RoleAssignmentService } from '@/internal/roleAssignment/service/roleassignment.service';
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { DogsRepository } from '../repository/dogs.repository';
import { CreateCruzaDto, CreateDewormDto, CreateDogDto, CreateNurseryDto, CreateVaccineDto, CreateWalkerDto, CreateWeightDto, DeleteCruzaDto, FindMatchesDto, GetUserCruzasDto, UpdateNeuteredDto } from '../dto/dogs.dto';
import { Dogs } from '../entity/dogs.entity';
import { AuthHelper } from '@/api/auth/helper/auth.helper';
import { Deworm } from '../entity/deworm';
import { Vaccine } from '../entity/vaccine.entity';
import { Weight } from '../entity/weight.entity';
import { VaccineType } from '../entity/vaccine.type.entity';
import { integer } from 'aws-sdk/clients/cloudfront';
import { Walker } from '../entity/walker.entity';
import { Nursery } from '../entity/nursery.entity';
import { Cruza } from '../entity/cruza';

@Injectable()
export class DogsService {

  @Inject(DogsRepository)
  private readonly dogsRepository: DogsRepository;

  @Inject(UserService)
  private readonly userService: UserService;

  @Inject(AuthHelper)
  private readonly helper: AuthHelper;

  async createDog(body : CreateDogDto, image?:any): Promise<Dogs> {

    const user = await this.userService.getById(body.clientId);
    if(!user){
      throw new HttpException("Debe seleccionar un cliente primero.", HttpStatus.CONFLICT)
    }
    const isRepited = await this.dogsRepository.getDogByNameAndOwner(body.name,body.clientId);
    if(isRepited){
      throw new HttpException("El cliente ya tiene un perro con ese nombre.", HttpStatus.CONFLICT)
    }
    const dog : Dogs = new Dogs();
    const date = new Date();
    const birthDate = new Date(body.birthDate);

    if(birthDate > date){
      throw new HttpException("Error, la fecha de nacimiento debe ser menor a la actual.", HttpStatus.CONFLICT)
    }
    dog.owner = user;
    dog.birthDate = birthDate;
    dog.color = body.color;
    dog.detail = body.detail;
    dog.isNeutered = false;
    if(image){
      dog.image = image;
    }
    dog.medicalHistory = body.medicalHistory;
    dog.name = body.name;
    dog.race = body.race;
    return await this.dogsRepository.createDog(dog);
  }

  async createWalker(body : CreateWalkerDto): Promise<Walker> {

    const walker : Walker = new Walker();

    walker.contact = body.contact;
    walker.name = body.name;
    walker.location = body.location;

    return await this.dogsRepository.createWalker(walker);
  }

  async createNursery(body : CreateNurseryDto): Promise<Nursery> {

    const nursery : Nursery = new Nursery();

    nursery.information = body.information;
    nursery.name = body.name;
    nursery.location = body.location;

    return await this.dogsRepository.createNursery(nursery);
  }

  async createVaccine(body : CreateVaccineDto): Promise<Vaccine> {

    const vaccine : Vaccine = new Vaccine();
    const dog: Dogs = await this.dogsRepository.getDogById(body.dogId);
    if(!dog){
      throw new HttpException("Error, no se encontro dicho perro.", HttpStatus.CONFLICT)
    }
    const vaccineType: VaccineType = await this.dogsRepository.getVaccineTypeById(body.vaccineTypeId);
    if(!vaccineType){
      throw new HttpException("Error, no se encontro dicho tipo de vacuna.", HttpStatus.CONFLICT)
    }
    const vaccineDate = new Date(body.date);
    const canVaccinate = await this.canVaccinate(dog, vaccineType.id, vaccineDate);
    if(!canVaccinate){
      throw new HttpException("Error, todavia no se cumplio el tiempo de espera para vacunar al perro o es muy joven.", HttpStatus.CONFLICT)
    }
    vaccine.date = vaccineDate;
    vaccine.dog = dog;
    vaccine.type = vaccineType;

    return await this.dogsRepository.addVaccine(vaccine);
  }

  async createWeight(body : CreateWeightDto): Promise<Weight> {

    const weight : Weight = new Weight();
    const dog: Dogs = await this.dogsRepository.getDogById(body.dogId);
    if(!dog){
      throw new HttpException("Error, no se encontro dicho perro.", HttpStatus.CONFLICT)
    }
    if(body.weight <= 0){
      throw new HttpException("Error, El peso debe ser mayor a 0.", HttpStatus.CONFLICT)
    }
    const weightDate = new Date(body.date);
    weight.date = weightDate;
    weight.dog = dog;
    weight.weight = body.weight;

    return await this.dogsRepository.addWeight(weight);
  }

  async createDeworm(body : CreateDewormDto): Promise<Deworm> {

    const deworm : Deworm = new Deworm();
    const dog: Dogs = await this.dogsRepository.getDogById(body.dogId);
    if(!dog){
      throw new HttpException("Error, no se encontro dicho perro.", HttpStatus.CONFLICT)
    }
    const dewormDate = new Date(body.date);
    deworm.date = dewormDate;
    deworm.dog = dog;

    return await this.dogsRepository.addDeworm(deworm);
  }


  async getDogsOfUser(token : string): Promise<Dogs[]> {
    const userId = await this.helper.decode(token);
    if(!userId){
      return []
    }
    const user = await this.userService.getById(userId.id);
    if(!user){
      return []
    }
    return await this.dogsRepository.getUserDogs(user.id);
  }
  async getAllWalkers(): Promise<Walker[]> {
    return await this.dogsRepository.findAllWalkers();
  }

  async getAllNurseries(): Promise<Nursery[]> {
    return await this.dogsRepository.findAllNurseries();
  }
  async updateDogNeutered(_body:UpdateNeuteredDto): Promise<any> { 
    return await this.dogsRepository.updateNeutered(_body.dogId, _body.isNeutered, new Date(_body.date));
  }

  async getDogOFUserByIds(_userId : string, _dogId: number): Promise<Dogs> {
    return await this.dogsRepository.getDogOfUserByIds(_userId, _dogId);
  }
  
  async getMatches(_body:number): Promise<any> {
    const cruza = await this.dogsRepository.getCruzaById(_body);
    if(!cruza){
      throw new HttpException("Error, no se encontro dicha cruza.", HttpStatus.CONFLICT)
    }
    const cruzasGender : Cruza[] = await this.dogsRepository.getMatchesByGender(cruza);
    const cruzasEspecie: Cruza[] = await this.dogsRepository.getMatchesByRace(cruza);

    const filteredArray2 = cruzasGender.filter(obj2 => !cruzasEspecie.some(obj1 => obj1.id === obj2.id));

    return {
      cruza: cruza,
      gender:filteredArray2,
      race:cruzasEspecie
    }
  }
  async getDogsForCruzaOfClientId(token:string): Promise<Dogs[]> {
    const userId = await this.helper.decode(token);
    if(!userId){
      return []
    }
    const user = await this.userService.getById(userId.id);
    if(!user){
      return []
    }
    const dogs = await this.dogsRepository.getDogsForCruzaOfClientId(userId.id);

    return dogs
  }
  async createCruza(body : CreateCruzaDto): Promise<Cruza> {
    const dog: Dogs = await this.dogsRepository.getDogById(body.dogId);
    if(!dog){
      throw new HttpException("Error, no se encontro dicho perro.", HttpStatus.CONFLICT)
    }
    const oldCruza : Cruza = await this.dogsRepository.getCruzaByDog(body.dogId);
    if(oldCruza){
      throw new HttpException("Error,este perro ya tiene una cruza pendiente.", HttpStatus.CONFLICT)
    }
    const cruza : Cruza = new Cruza();
    cruza.contact = body.contact;
    cruza.dog = dog;
    cruza.isMale = body.isMale;
    return await this.dogsRepository.createCruza(cruza);
  }
  async deleteCruzaById(body : DeleteCruzaDto) {
    await this.dogsRepository.deleteCruza(body.cruzaId);
  }
  async getAllDogs(): Promise<Dogs[]> {
    return await this.dogsRepository.getAllDogs();
  }
  async getAllCruzas(): Promise<Cruza[]> {
    return await this.dogsRepository.getAllCruzas();
  }
  async getUserCruzas(token:string): Promise<Cruza[]> {
    const userId = await this.helper.decode(token);
    if(!userId){
      return []
    }
    return await this.dogsRepository.getUserCruzas(userId.id);
  }
  async getSanitaryRecordOfDog(_dogId:number): Promise<any> {
    const dog : Dogs = await this.dogsRepository.getDogById(_dogId);
    return{dog};
  }

  async canVaccinate(dog:Dogs, _vaccineTypeId:number, _dateToAdd:Date): Promise<Boolean> {
      const ageInMonths = await this.calculateAgeInMonths(new Date(dog.birthDate));
      const vaccine : Vaccine[] = await this.dogsRepository.getVaccinesOfTypeOrderedDesc(_vaccineTypeId, dog.id);
      if(ageInMonths < 4 && _vaccineTypeId == 2){
        return false;
      }
      if(ageInMonths < 2 && _vaccineTypeId == 1){
        return false;
      }
      if((vaccine.length <= 0)){
        return true;
      }else{
        let daysBetweenDates = await this.calculateDaysBetweenDates(new Date(vaccine[0].date), _dateToAdd)
        if(_vaccineTypeId == 2){
          if(ageInMonths < 4){
            return false;
          }else if(daysBetweenDates < 365){
            return false
          }else{
            return true
          }
        }else{
          if(ageInMonths < 2){
            return false;
          }else if(ageInMonths <= 4){
            if(daysBetweenDates < 21){
              return false
            }else{
              return true;
            }
          }else{
            if(daysBetweenDates < 365){
              return false
            }else{
              return true
            }
          }
        }
      }
  }
  async calculateAgeInMonths(birthdate : Date):Promise<integer>{
    var today = new Date();

    var months = (today.getFullYear() - birthdate.getFullYear()) * 12;
    months -= birthdate.getMonth();
    months += today.getMonth();
  
    return months;
  }

  async calculateDaysBetweenDates(startDate: Date, endDate: Date):Promise<integer> {
    var oneDay = 24 * 60 * 60 * 1000; // Number of milliseconds in a day
    let diffInDays : integer;
    if (startDate <= endDate) {
      diffInDays = Math.round(Math.abs((startDate.getTime() - endDate.getTime()) / oneDay));
    } else {
      diffInDays = Math.round(Math.abs((endDate.getTime() - startDate.getTime()) / oneDay));
    }
    return diffInDays;
  }

}