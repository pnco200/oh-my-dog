import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { LessThanOrEqual, MoreThan, Repository } from 'typeorm';
import { Donation } from '../entity/donation.entity';
import { Card } from '../entity/card.entity';
import { Payment } from '../entity/payment.entity';

@Injectable()
export class DonationRepository {

  @InjectRepository(Donation)
  private readonly donationRepository: Repository<Donation>;
  
  @InjectRepository(Card)
  private readonly cardRepository: Repository<Card>;

  @InjectRepository(Payment)
  private readonly paymentRepository: Repository<Payment>;

  async createDonation(_donation :Donation): Promise<Donation> {
    return await this.donationRepository.save(_donation);
  }
  async createPayment(payment :Payment): Promise<Payment> {
    return await this.paymentRepository.save(payment);
  }
  async getAllDonations(): Promise<Donation[]> {
    let date = new Date(new Date().setHours(0,0,0,0));
    return await this.donationRepository.find({
      where:{
        startDate: LessThanOrEqual(date),
        finishDate: MoreThan(date)
      },
    });
  }
  async getPaymentsOfDonation(_appId:number): Promise<Payment[]> {
    return await this.paymentRepository.find({
      where:{
        donation:{
          id:_appId
        }
      },
      order:{
        date:"DESC"
      }
    });
  }
  async getCard(name:string, expire_month:string, expire_year:string, cardNumber:string, securityCode:number): Promise<Card> {
    return await this.cardRepository.findOne({
      where:{
        name: name.toLocaleUpperCase().trim(),
        expire_month: expire_month, 
        expire_year: expire_year,
        cardNumber:cardNumber,
        securityCode: securityCode
      },
    });
  }

  
  async extractBalanceFromCard(card:Card, _balanceToExtract:number): Promise<any> {
    const result = await this.cardRepository.createQueryBuilder()
      .update({
        balance: card.balance - _balanceToExtract
      })
      .where({
        id: card.id
      })
      .returning('*')
      .execute()
    return result.raw[0];
  }


  async getActiveDonationById(_donationId:number): Promise<Donation> {
    let date = new Date(new Date().setHours(0,0,0,0));
    return await this.donationRepository.findOne({
      where:{
        finishDate: MoreThan(date),
        id:_donationId
      },
    });
  }

}