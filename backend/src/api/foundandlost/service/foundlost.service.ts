import { RoleService } from '@/internal/role/service/role.service';
import { UserService } from '@/internal/user/service/user.service';
import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { RoleAssignmentService } from '@/internal/roleAssignment/service/roleassignment.service';
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { AuthHelper } from '@/api/auth/helper/auth.helper';
import { FoundLostRepository } from '../repository/foundlost.repository';
import { CreateFoundLostDto, DeleteFoundLostDto, UpdateFoundLostDto } from '../dto/foundlost.dto';
import { FoundLost } from '../entity/foundlost.entity';

@Injectable()
export class FoundLostService {

  @Inject(FoundLostRepository)
  private readonly foundLostRepository: FoundLostRepository;

  @Inject(UserService)
  private readonly userService: UserService;

  @Inject(AuthHelper)
  private readonly helper: AuthHelper;

  async createFoundLost(body : CreateFoundLostDto, image?:any): Promise<FoundLost> {
    const userId = await this.helper.decode(body.token);
    if(!userId){
      throw new HttpException("No existe el token.", HttpStatus.CONFLICT)
    }
    const user = await this.userService.getById(userId.id);
    if(!user){
      throw new HttpException("No existe el token.", HttpStatus.CONFLICT)
    }
    const oldFoundLost = await this.foundLostRepository.getByDescriptionAndContact(body.description, body.contact);
    if(oldFoundLost){
      throw new HttpException("Error, no puede crear una publicacion con misma descripcion y contacto.", HttpStatus.CONFLICT)
    }
    const foundLost : FoundLost = new FoundLost();

    foundLost.client = user;
    foundLost.contact = body.contact;
    foundLost.description = body.description;
    foundLost.isClosed = false;
    foundLost.isLost = body.isLost;
    if(image){
      foundLost.image = image;
    }
    return await this.foundLostRepository.createFoundLost(foundLost);
  }

  async updateFoundLost(body : UpdateFoundLostDto, image?:any): Promise<FoundLost> {
    const oldFoundLost : FoundLost = await this.foundLostRepository.findFoundLostById(body.foundLostId);
    if(!oldFoundLost){
      throw new HttpException("No existe la publicacion que esta buscando.", HttpStatus.CONFLICT)
    }
    if(body.contact){
      oldFoundLost.contact = body.contact;
    } 
    if(body.description){
      oldFoundLost.description = body.description;
    } 
    if(body.isClosed == true || body.isClosed == false){
      oldFoundLost.isClosed = body.isClosed;
    } 
    if(body.isLost == true || body.isClosed == false){
      oldFoundLost.isLost = body.isLost;
    }
    if(image){
      oldFoundLost.image = image;
    }
    return await this.foundLostRepository.createFoundLost(oldFoundLost);
  }

  async findFoundLostOfUser(token:string): Promise<FoundLost[]> {
    const userId = await this.helper.decode(token);
    if(!userId){
      return [];
    }
    const user = await this.userService.getById(userId.id);
    if(!user){
      return [];
    }
    return await this.foundLostRepository.findFoundLostOfClientId(user.id);
  }
  async findAllFoundLost(): Promise<FoundLost[]> {
    return await this.foundLostRepository.findAllFoundLost();
  }
  async deleteFoundLost(body:DeleteFoundLostDto){
    await this.foundLostRepository.deleteFoundLost(body.foundLostId);
  }

  async softDelete(body:DeleteFoundLostDto){
    await this.foundLostRepository.softDeleteFoundLost(body.foundLostId);
  }

}