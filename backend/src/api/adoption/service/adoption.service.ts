import { RoleService } from '@/internal/role/service/role.service';
import { UserService } from '@/internal/user/service/user.service';
import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { RoleAssignmentService } from '@/internal/roleAssignment/service/roleassignment.service';
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { AuthHelper } from '@/api/auth/helper/auth.helper';
import { AdoptionRepository } from '../repository/adoption.repository';
import { AdoptionDto, CloseAdoptionDto } from '../dto/adoption.dto';
import { Adoption } from '../entity/adoption.entity';


@Injectable()
export class AdoptionService {

  @Inject(AdoptionRepository)
  private readonly adoptionRepository: AdoptionRepository;

  @Inject(UserService)
  private readonly userService: UserService;

  @Inject(AuthHelper)
  private readonly helper: AuthHelper;

  async createAdoption(body : AdoptionDto): Promise<Adoption> {
    if(body.adoptionId){
      const oldAdoption : Adoption = await this.adoptionRepository.getAdoptionById(body.adoptionId);
      if(!oldAdoption){
        throw new HttpException("Error, no existe tal adopcion.", HttpStatus.CONFLICT)
      }
    }else{
      const existingAdoption : Adoption = await this.adoptionRepository.getAdoptionByDogNameAndOwnerMail(body.dogName, body.contactEmail);
      if(existingAdoption){
        throw new HttpException("Error, no puede generar una adopcion con el mismo nombre de perro y mail de contacto.", HttpStatus.CONFLICT)
      }
    }
    const userId = await this.helper.decode(body.token);
    if(!userId){
      throw new HttpException("Usuario no reconocido.", HttpStatus.CONFLICT)
    }
    const user = await this.userService.getById(userId.id);
    if(!user){
      throw new HttpException("Usuario no reconocido.", HttpStatus.CONFLICT)
    }

    const adoption : Adoption = new Adoption();
    const date = new Date();
    const birthDate = new Date(body.birthDate);

    if(birthDate > date){
      throw new HttpException("Error, la fecha de nacimiento debe ser menor a la actual.", HttpStatus.CONFLICT)
    }
    adoption.creator = user;
    adoption.isAdopted = false;
    adoption.birthDate = birthDate;
    adoption.dogColor = body.dogColor;
    adoption.dogDetail = body.dogDetail;
    adoption.dogName = body.dogName;
    if(body.adoptionId){
      adoption.id = body.adoptionId;
    }
    adoption.dogHistory = body.dogHistory;
    adoption.dogRace = body.dogRace;
    adoption.contactEmail = body.contactEmail;
    adoption.contactName = body.contactName;
    adoption.contactPhone = body.contactPhone;
    return await this.adoptionRepository.createAdoption(adoption);
  }

  async getAdoptionsOfUser(token : string): Promise<Adoption[]> {
    const userId = await this.helper.decode(token);
    if(!userId){
      return []
    }
    const user = await this.userService.getById(userId.id);
    if(!user){
      return []
    }
    return await this.adoptionRepository.getAdoptionsUser(user.id);
  }
  
  async getUserToken(token : string): Promise<String> {
    const userId = await this.helper.decode(token);
    if(!userId){
      return '';
    }
    return userId.id;
  }

  async closeAdoption(body:CloseAdoptionDto): Promise<String> {
    return await this.adoptionRepository.closeAdoption(body.adoptionId);
  }

  async deleteAdoption(body:CloseAdoptionDto){
    await this.adoptionRepository.deleteAdoption(body.adoptionId);
  }

  async getAllAdoptions(): Promise<Adoption[]> {
    return await this.adoptionRepository.getAllAdoptions();
  }
}