import { Body, Controller, Inject, Post, Get, ClassSerializerInterceptor, UseInterceptors, UseGuards, Req, HttpCode, Headers, Delete, Param, UploadedFile, Res, HttpStatus } from '@nestjs/common';
import { DogsService } from '../service/dogs.service';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import RoleEnum from '@/internal/role/enum/role.enum';
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { Role } from '@/internal/role/entity/role.entity';
import { User } from '@/internal/user/entity/user.entity';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateCruzaDto, CreateDewormDto, CreateDogDto, CreateNurseryDto, CreateVaccineDto, CreateWalkerDto, CreateWeightDto, DeleteCruzaDto, FindMatchesDto, UpdateNeuteredDto } from '../dto/dogs.dto';

@ApiTags('Dogs')
@Controller('ing/dogs')
export class DogsController {
  @Inject(DogsService)
  private readonly dogsService: DogsService;

  @Post('createDog')
  @UseInterceptors(FileInterceptor('image'))
  async createDog(@Body() body:CreateDogDto, @Res() res,@UploadedFile() file?: Express.Multer.File ) {
    let image
    if(file){
      image = file.buffer;
    }
    const result = await this.dogsService.createDog(body,image);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se creo exitosamente el perro.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al el perro",
        status:409,
        body:result
      })
    }
  }
  @Post('createDeworm')
  async createDeworm(@Body() body:CreateDewormDto, @Res() res) {
    const result = await this.dogsService.createDeworm(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se guardo exitosamente el registro en la libreta del perro.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al actualizar la libreta del perro",
        status:409,
        body:result
      })
    }
  }


  @Post('createWalker')
  async createWalker(@Body() body:CreateWalkerDto, @Res() res) {
    const result = await this.dogsService.createWalker(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se guardo exitosamente el paseador.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al guardar el paseador",
        status:409,
        body:result
      })
    }
  }

  @Post('createCruza')
  async createCruza(@Body() body:CreateCruzaDto, @Res() res) {
    const result = await this.dogsService.createCruza(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se guardo exitosamente la cruza.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al guardar la cruza",
        status:409,
        body:result
      })
    }
  }

  @Post('deleteCruza')
  async deleteCruza(@Body() body:DeleteCruzaDto, @Res() res) {
    const result = await this.dogsService.deleteCruzaById(body);
    return res.status(HttpStatus.OK).send({
      message:"Se elimino exitosamente la cruza.",
      status:200,
    })
  }

  @Get('getMatchesOfCruza/:cruzaId')
  async getMatches(@Param("cruzaId") body:number, @Res() res) {
    const result = await this.dogsService.getMatches(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se trajo los emparejamientos.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay emparejamientos",
        status:204,
        body:{

        }
      })
    }
  }
  @Get('getAllCruzas')
  async getAllCruzas(@Res() res) {
    const result = await this.dogsService.getAllCruzas();
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Se trajo todas las cruzas.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay cruzas",
        status:204,
        body:[]
      })
    }
  }
  @Get('getDogsForCruzaOfUser/:token')
  async getDogsForCruzaOfUser(@Res() res, @Param('token') token:string): Promise<string | never>{
    const result = await this.dogsService.getDogsForCruzaOfClientId(token);
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Perros para cruzar del usuario.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"El usuario no tiene perros para cruzar",
        status:204,
        body:[]
      })
    }
  }

  @Get('getUserCruzas/:token')
  async getCruzas(@Res() res, @Param('token') token:string): Promise<string | never>{
    const result = await this.dogsService.getUserCruzas(token);
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Cruzas del usuario.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"El usuario no tiene Cruzas",
        status:204,
        body:[]
      })
    }
  }
  @Post('createNursery')
  async createNursery(@Body() body:CreateNurseryDto, @Res() res) {
    const result = await this.dogsService.createNursery(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se guardo exitosamente la guarderia.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al guardar la guarderia",
        status:409,
        body:result
      })
    }
  }
  @Post('updateNeutered')
  async updateNeutered(@Body() body:UpdateNeuteredDto, @Res() res) {
    const result = await this.dogsService.updateDogNeutered(body);
    return res.status(HttpStatus.OK).send({
      message:"Se actualizo correctamente.",
      status:200,
      body:[]
    })
  }

  @Post('createVaccine')
  async createVaccine(@Body() body:CreateVaccineDto, @Res() res) {
    const result = await this.dogsService.createVaccine(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se guardo exitosamente el registro en la libreta del perro.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al actualizar la libreta del perro",
        status:409,
        body:result
      })
    }
  }
  @Post('createWeight')
  async createWeight(@Body() body:CreateWeightDto, @Res() res) {
    const result = await this.dogsService.createWeight(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se guardo exitosamente el registro en la libreta del perro.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al actualizar la libreta del perro",
        status:409,
        body:result
      })
    }
  }


  @Get('getAllDogs')
  async getAllDogs(@Res() res): Promise<string | never>{
    const result = await this.dogsService.getAllDogs();
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Perros",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay perros cargados en la base de datos",
        status:204,
        body:[]
      })
    }
  }

  @Get('getAllNurseries')
  async getAllNurseries(@Res() res): Promise<string | never>{
    const result = await this.dogsService.getAllNurseries();
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Guarderias",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay guarderias cargados en la base de datos",
        status:204,
        body:[]
      })
    }
  }

  @Get('getAllWalkers')
  async getAllWalkers(@Res() res): Promise<string | never>{
    const result = await this.dogsService.getAllWalkers();
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Paseadores",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay paseadores cargados en la base de datos",
        status:204,
        body:[]
      })
    }
  }

  @Get('getSanitaryRecordOfDog/:dogId')
  async getSanitaryRecord(@Res() res, @Param('dogId') dogId:number): Promise<string | never>{
    const result = await this.dogsService.getSanitaryRecordOfDog(dogId);
      return res.status(HttpStatus.OK).send({
        message:"Libreta sanitaria ",
        status:200,
        body:result
      })
  }

  @Get('getDogsOfUser/:token')
  async appointmentsOfUser(@Res() res, @Param('token') token:string): Promise<string | never>{
    const result = await this.dogsService.getDogsOfUser(token);
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Perros del usuario.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"El usuario no tiene perros asociado",
        status:204,
        body:[]
      })
    }
  }

}