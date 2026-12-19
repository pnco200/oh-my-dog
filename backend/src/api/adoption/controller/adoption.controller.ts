import { Body, Controller, Inject, Post, Get, ClassSerializerInterceptor, UseInterceptors, UseGuards, Req, HttpCode, Headers, Delete, Param, UploadedFile, Res, HttpStatus, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AdoptionService } from '../service/adoption.service';
import { AdoptionDto, CloseAdoptionDto } from '../dto/adoption.dto';

@ApiTags('Adoption')
@Controller('ing/adoption')
export class AdoptionController {
  @Inject(AdoptionService)
  private readonly adoptionService: AdoptionService;

  @Post('createAdoption')
  async createAdoption(@Body() body:AdoptionDto, @Res() res ) {
    const result = await this.adoptionService.createAdoption(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se creo exitosamente la adopcion.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al crear el perro",
        status:409,
        body:result
      })
    }
  }

  @Put('closeAdoption')
  async closeAdoption(@Body() body:CloseAdoptionDto, @Res() res ) {
    const result = await this.adoptionService.closeAdoption(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se cerro exitosamente la adopcion.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al cerrar la adopcion",
        status:409,
        body:null
      })
    }
  }

  @Delete('deleteAdoption')
  async deleteAdoption(@Body() body:CloseAdoptionDto, @Res() res ) {
    await this.adoptionService.deleteAdoption(body);
      return res.status(HttpStatus.OK).send({
        message:"Se elimino exitosamente la adopcion.",
        status:200,
      })
  }

  @Get('getAdoptionsOfUser/:token')
  async getAdoptionsOfUser(@Res() res, @Param('token') token:string): Promise<string | never>{
    const result = await this.adoptionService.getAdoptionsOfUser(token);
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Adopciones del usuario.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"El usuario no tiene adopciones asociadas",
        status:204,
        body:[]
      })
    }
  }


  @Get('getUserToken/:token')
  async getUserToken(@Res() res, @Param('token') token:string): Promise<string | never>{
    const result = await this.adoptionService.getUserToken(token);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"UserId.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No se encontro usuario",
        status:204,
        body:''
      })
    }
  }

  @Get('getAllAdoptions')
  async getAllAdoptions(@Res() res): Promise<string | never>{
    const result = await this.adoptionService.getAllAdoptions();
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Adopciones.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay adopciones cargadas",
        status:204,
        body:[]
      })
    }
  }
}