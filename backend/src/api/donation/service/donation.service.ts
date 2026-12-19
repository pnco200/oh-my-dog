import { RoleService } from '@/internal/role/service/role.service';
import { UserService } from '@/internal/user/service/user.service';
import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { RoleAssignmentService } from '@/internal/roleAssignment/service/roleassignment.service';
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { AuthHelper } from '@/api/auth/helper/auth.helper';
import { DonationRepository } from '../repository/donation.repository';
import { Donation } from '../entity/donation.entity';
import { DonationDto, MakePaymentDto } from '../dto/donation.dto';
import { Finspace } from 'aws-sdk';
import { User } from '@/internal/user/entity/user.entity';
import { Card } from '../entity/card.entity';
import { Payment } from '../entity/payment.entity';


@Injectable()
export class DonationService {

  @Inject(DonationRepository)
  private readonly donationRepository: DonationRepository;

  @Inject(UserService)
  private readonly userService: UserService;

  @Inject(AuthHelper)
  private readonly helper: AuthHelper;

  async createDonation(body : DonationDto): Promise<Donation> {

    const donation : Donation = new Donation();
    const date = new Date(new Date().setHours(0,0,0,0));
    const startDate = new Date(body.startDate);
    const finishDate = new Date(body.finishDate);

    if(startDate < date){
      throw new HttpException("Error, la fecha de inicio no debe ser menor a la actual.", HttpStatus.CONFLICT)
    }

    if(finishDate <= date){
      throw new HttpException("Error, la fecha de fin debe ser mayor a la actual.", HttpStatus.CONFLICT)
    }
    donation.contact = body.contact;
    donation.description = body.description;
    donation.finishDate = finishDate;
    donation.motive = body.motive;
    donation.startDate = startDate;
    donation.title = body.title;

    return await this.donationRepository.createDonation(donation);
  }
  async getAllDonations(): Promise<Donation[]> {
    return await this.donationRepository.getAllDonations();
  }
  async getActiveDonationById(donationId:number): Promise<Donation> {
    return await this.donationRepository.getActiveDonationById(donationId);
  }
  async getPaymentsOfDonation(donationId:number): Promise<Payment[]> {
    return await this.donationRepository.getPaymentsOfDonation(donationId);
  }
  
  async makePayment(body:MakePaymentDto): Promise<Payment> {
    let date = new Date();
    let user : User;
    if(body.token){
      const userId = await this.helper.decode(body.token);
      if(!userId){
        throw new HttpException("Usuario no reconocido.", HttpStatus.CONFLICT)
      }
      user = await this.userService.getById(userId.id);
      if(!user){
        throw new HttpException("Usuario no reconocido.", HttpStatus.CONFLICT)
      }
    }
    const donation : Donation = await this.donationRepository.getActiveDonationById(body.donationId);
    if(!donation){
      throw new HttpException("Error: No se encontro dicha donacion", HttpStatus.CONFLICT)
    }

    const card : Card = await this.donationRepository.getCard(body.name, body.expire_month, body.expire_year, body.cardNumber, body.securityCode);
    const expiredDate : Date = new Date(body.expire_month + "/01/20" + body.expire_year);
    if(!card || expiredDate <= date){
      throw new HttpException("Error: Los datos de tarjeta ingresados son invalidos.", HttpStatus.CONFLICT)
    }
    
    if(card.balance < body.amount){
      throw new HttpException("Error: El pago fue rechazado por saldo insuficiente.", HttpStatus.CONFLICT)
    }
    await this.donationRepository.extractBalanceFromCard(card, body.amount);
    const payment : Payment = new Payment();
    payment.card = card;
    payment.date = date;
    payment.donation = donation;
    payment.amount = body.amount;
    if(user){
      await this.userService.addToDiscountAmount(body.amount * 0.2, user);
    }

    const result : Payment = await this.donationRepository.createPayment(payment);
    return result;
  }
}