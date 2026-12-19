import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, IsNull, Not, Repository } from 'typeorm';
import { Appointment } from '../entity/appointment.entity';
import { Motive } from '../entity/motive.entity';

@Injectable()
export class AppointmentRepository {
  @InjectRepository(Appointment)
  private readonly appointmentRepository: Repository<Appointment>;

  @InjectRepository(Motive)
  private readonly motiveRepository: Repository<Motive>;

  async createAppointment(_appointment :Appointment): Promise<Appointment> {
    return await this.appointmentRepository.save(_appointment);
  }

  async getAppointmentsOfUser(_userId:string): Promise<Appointment[]> {
    return await this.appointmentRepository.find({
      where:{
        user:{
          id:_userId
        }
      },
      order:{
        date:"DESC"
      }
    });
  }

  async getAppointmentById(_appId:number): Promise<Appointment> {
    return await this.appointmentRepository.findOne({
      where:{
        id:_appId
      },
      order:{
        date:"DESC"
      }
    });
  }
  async getAppointmentsNotConfirmed(): Promise<Appointment[]> {
    let date = new Date(new Date().setHours(0,0,0,0));
    let finishDate = new Date ();
    finishDate.setDate(finishDate.getDate() + 7)
    finishDate.setHours(0,0,0,0)
    finishDate = new Date(finishDate);

    return await this.appointmentRepository.find({
      where:{
        isConfirmed : false,
        message: IsNull(),
        date: Between(date,finishDate)
      },
      order:{
        date:"DESC"
      }
    });
  }

  async getAppointmentsConfirmed(): Promise<Appointment[]> {
    let date = new Date(new Date().setHours(0,0,0,0));
    let finishDate = new Date ();
    finishDate.setDate(finishDate.getDate() + 7)
    finishDate.setHours(0,0,0,0)
    finishDate = new Date(finishDate);
    return await this.appointmentRepository.find({
      where:{
        isConfirmed : true,
        date: Between(date,finishDate)
      },
      order:{
        date:"DESC"
      }
    });
  }
  async getPendingAppointmentsOfDogByMotive(motiveId: number, dogId: number): Promise<Appointment[]> {
    return await this.appointmentRepository.find({
      where:{
        isConfirmed : false,
        message: IsNull(),
        motive: {
          id: motiveId
        },
        dog: {
          id: dogId
        }
      },
      order:{
        date:"DESC"
      }
    });
  }

  async getAppointmentsConfirmedRejected(): Promise<Appointment[]> {
    return await this.appointmentRepository.find({
      where:{
        isConfirmed : false,
        message: Not(IsNull()),
      },
      order:{
        date:"DESC"
      }
    });
  }

  async getMotives(): Promise<Motive[]> {
    return await this.motiveRepository.find();
  }

  async updateConfirmed(_appId:number, _confirmation:boolean, message?:string): Promise<any> {
    const result = await this.appointmentRepository.createQueryBuilder()
    .update({
      isConfirmed:_confirmation,
      message:message
    })
    .where({
      id:_appId
    })
    .returning('*')
    .execute()
    return result.raw[0];
  }

  async getMotiveById(_id : number): Promise<Motive> {
    return await this.motiveRepository.findOne({where:{
      id:_id
    }});
  }

}