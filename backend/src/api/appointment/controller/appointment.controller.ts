import { Body, Controller, Inject, Post, Get, ClassSerializerInterceptor, UseInterceptors, UseGuards, Req, HttpCode, Headers, Delete, Param, UploadedFile, Res, HttpStatus } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import RoleEnum from '@/internal/role/enum/role.enum';
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { Role } from '@/internal/role/entity/role.entity';
import { User } from '@/internal/user/entity/user.entity';
import { FileInterceptor } from '@nestjs/platform-express';
import { AppointmentService } from '../service/appointment.service';
import { JwtAuthGuard } from '@/api/auth/guard/auth.guard';
import { AppointmentDto, ConfirmAppointmentDto } from '../dto/appointment.dto';

@ApiTags('Appointment')
@Controller('ing/appointment')
export class AppointmentController {
  @Inject(AppointmentService)
  private readonly appointmentService: AppointmentService;

  @Get('getAllMotives')
  async getMotives(@Res() res): Promise<string | never>{
    const result = await this.appointmentService.getMotives();
    if(result.length > 0){
      return res.status(HttpStatus.OK).json({
        message:"Se encontraron motivos",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).json({
        message:"No se encontraron motivos",
        status:204,
        body:[]
      })
    }
  }

  @Get('getAppointmentsNotConfirmed')
  async appointmentsNotConfirmed(@Res() res): Promise<string | never>{
    const result = await this.appointmentService.getAppointmentsNotConfirmed();
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Turnos sin confirmar.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay turnos sin confirmar",
        status:204,
        body:[]
      })
    }
  }

  @Get('getAppointmentsConfirmed')
  async appointmentsConfirmed(@Res() res): Promise<string | never>{
    const result = await this.appointmentService.getAppointmentsConfirmed();
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Turnos confirmados.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay turnos sin confirmar",
        status:204,
        body:[]
      })
    }
  }

  
  @Get('getAppointmentsConfirmedRejected')
  async appointmentsConfirmedRejected(@Res() res): Promise<string | never>{
    const result = await this.appointmentService.getAppointmentsConfirmedRejected();
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Turnos confirmados pero rechazados.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay turnos rechazados",
        status:204,
        body:[]
      })
    }
  }


  @Get('getAppointmentsOfUser/:token')
  async appointmentsOfUser(@Res() res, @Param('token') token:string): Promise<string | never>{
    const result = await this.appointmentService.getAppointmentsOfUser(token);
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Turnos del usuario.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"El usuario no tiene turnos",
        status:204,
        body:[]
      })
    }
  }

  @Post('confirmAppointment')
  async confirmAppointment(@Res() res, @Body() body:ConfirmAppointmentDto): Promise<string | never>{
    const result = await this.appointmentService.updateConfirmed(body.appointmentId, body.confirmation, body.message? body.message : null);
      return res.status(HttpStatus.OK).send({
        message:"Se confirmo su turno exitosamente.",
        status:200,
      })
  }

  @Get('getDiscountOfUser/:token')
  async getDiscountOfUser(@Res() res, @Param('token') token:string): Promise<string | never>{
    const result = await this.appointmentService.getDiscountOfUser(token);
    if(result > 0){
      return res.status(HttpStatus.OK).send({
        message:"Descuento del usuario.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"El usuario no tiene descuentos",
        status:204,
        body:[]
      })
    }
  }

  @Post('createAppointment')
  async createAppointment(@Res() res, @Body() body:AppointmentDto): Promise<string | never>{
    const result = await this.appointmentService.createAppointment(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se creo exitosamente su solicitud de turno.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al crear su solicitud de turno",
        status:409,
        body:result
      })
    }
  }
}