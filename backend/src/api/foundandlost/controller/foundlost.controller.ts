import { Body, Controller, Inject, Post, Get, ClassSerializerInterceptor, UseInterceptors, UseGuards, Req, HttpCode, Headers, Delete, Param, UploadedFile, Res, HttpStatus, Put } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import RoleEnum from '@/internal/role/enum/role.enum';
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { Role } from '@/internal/role/entity/role.entity';
import { User } from '@/internal/user/entity/user.entity';
import { FileInterceptor } from '@nestjs/platform-express';
import { FoundLostService } from '../service/foundlost.service';
import { CreateFoundLostDto, DeleteFoundLostDto, UpdateFoundLostDto } from '../dto/foundlost.dto';

@ApiTags('FoundLost')
@Controller('ing/foundlost')
export class FoundLostController {
  @Inject(FoundLostService)
  private readonly foundLostService: FoundLostService;

  @Post('createFoundLost')
  @UseInterceptors(FileInterceptor('image'))
  async createDog(@Body() body:CreateFoundLostDto, @Res() res,@UploadedFile() file?: Express.Multer.File ) {
    let image
    if(file){
      image = file.buffer;
    }
    const result = await this.foundLostService.createFoundLost(body,image);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se creo exitosamente la publicacion.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al crear la publicacion",
        status:409,
        body:result
      })
    }
  }
  @Put('updateFoundLost')
  @UseInterceptors(FileInterceptor('image'))
  async updateFoundLost(@Body() body:UpdateFoundLostDto, @Res() res,@UploadedFile() file?: Express.Multer.File ) {
    let image
    if(file){
      image = file.buffer;
    }
    const result = await this.foundLostService.updateFoundLost(body,image);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se actualizo exitosamente la publicacion.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al actualizar la publicacion",
        status:409,
        body:result
      })
    }
  }

  @Delete('deleteFoundLost')
  async createCruza(@Body() body:DeleteFoundLostDto, @Res() res) {
    const result = await this.foundLostService.deleteFoundLost(body);
      return res.status(HttpStatus.OK).send({
        message:"Se elimino exitosamente la publicacion.",
        status:200,
        body:result
      })
  }

  @Get('getAllFoundLost')
  async getAllFoundLost(@Res() res) {
    const result = await this.foundLostService.findAllFoundLost();
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Se trajo todas las publicaciones.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay publicaciones",
        status:204,
        body:[]
      })
    }
  }
  @Get('getFoundLostOfClient/:token')
  async getFoundLostOfClient(@Res() res, @Param('token') token:string): Promise<string | never>{
    const result = await this.foundLostService.findFoundLostOfUser(token);
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Publicaciones del usuario.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"El usuario no tiene publicaciones",
        status:204,
        body:[]
      })
    }
  }


}