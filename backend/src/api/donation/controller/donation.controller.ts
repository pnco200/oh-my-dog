import { Body, Controller, Inject, Post, Get, ClassSerializerInterceptor, UseInterceptors, UseGuards, Req, HttpCode, Headers, Delete, Param, UploadedFile, Res, HttpStatus } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { DonationService } from '../service/donation.service';
import { DonationDto, MakePaymentDto } from '../dto/donation.dto';

@ApiTags('Donation')
@Controller('ing/donation')
export class DonationController {
  @Inject(DonationService)
  private readonly donationService: DonationService;

  @Post('createDonation')
  async createDonation(@Body() body:DonationDto, @Res() res ) {
    const result = await this.donationService.createDonation(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se creo exitosamente la campaña de donacion.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al crear la campaña de donacion",
        status:409,
        body:result
      })
    }
  }
  @Post('makePayment')
  async makePayment(@Body() body:MakePaymentDto, @Res() res ) {
    const result = await this.donationService.makePayment(body);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Se registro exitosamente su pago.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.CONFLICT).send({
        message:"Ocurrio un error al registrar su pago",
        status:409,
        body:null
      })
    }
  }
  @Get('getAllDonations')
  async getAllDonations(@Res() res): Promise<string | never>{
    const result = await this.donationService.getAllDonations();
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Campañas de donacion.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay Campañas de donacion",
        status:204,
        body:[]
      })
    }
  }

  @Get('getPaymentsOfDonation/:id')
  async getPaymentsOfDonation(@Res() res, @Param('id') donationId:number): Promise<string | never>{
    const result = await this.donationService.getPaymentsOfDonation(donationId);
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Pagos de Campaña de donacion.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay pagos para esa Campaña de donacion",
        status:204,
        body:[]
      })
    }
  }
  @Get('getActiveDonationById/:id')
  async getActiveDonationById(@Res() res, @Param('id') donationId:number): Promise<string | never>{
    const result = await this.donationService.getActiveDonationById(donationId);
    if(result){
      return res.status(HttpStatus.OK).send({
        message:"Turnos del usuario.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"El usuario no tiene turnos",
        status:204,
        body: null
      })
    }
  }

}