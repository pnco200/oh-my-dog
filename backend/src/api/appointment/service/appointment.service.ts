import { HttpException, HttpStatus, Inject, Injectable } from "@nestjs/common";
import { AppointmentRepository } from "../repository/appointment.repository";
import { Motive } from "../entity/motive.entity";
import { AppointmentDto } from "../dto/appointment.dto";
import { Appointment } from "../entity/appointment.entity";
import { AuthHelper } from "@/api/auth/helper/auth.helper";
import { UserRepository } from "@/internal/user/repository/user.repository";
import { UserService } from "@/internal/user/service/user.service";
import { DogsService } from "@/api/dogs/service/dogs.service";
import { Dogs } from "@/api/dogs/entity/dogs.entity";


@Injectable()
export class AppointmentService {

  @Inject(AppointmentRepository)
  private readonly appointmentRepository: AppointmentRepository;

  @Inject(AuthHelper)
  private readonly helper: AuthHelper;

  @Inject(UserService)
  private readonly userService: UserService;

  @Inject(DogsService)
  private readonly dogsService: DogsService;


  async createAppointment(body : AppointmentDto): Promise<Appointment> {
    const userId = await this.helper.decode(body.token);

    const user = await this.userService.getById(userId.id);


    if(!user){
      throw new HttpException("Debe estar logeado para pedir un turno.", HttpStatus.CONFLICT)
    }
    const dog : Dogs = await this.dogsService.getDogOFUserByIds(user.id, body.dogId);
    if(!dog){
      throw new HttpException("El cliente no tiene dicho perro.", HttpStatus.CONFLICT)
    }
    const pendingAppointment: Appointment[] = await this.appointmentRepository.getPendingAppointmentsOfDogByMotive(body.motiveId, body.dogId);
    if(pendingAppointment.length > 0){
      throw new HttpException("Este perro ya posee un turno pendiente para ese motivo", HttpStatus.CONFLICT)
    }
    if((dog.isNeutered) && (body.motiveId == 1)){
      throw new HttpException("Este perro ya esta castrado.", HttpStatus.CONFLICT)
    }
    const appointment : Appointment = new Appointment();
    const date = new Date();
    const appointmentDate = new Date(body.date);

    if(appointmentDate < new Date(date.setHours(0,0,0,0))){
      throw new HttpException("Error, la fecha del turno no puede ser menor a la actual.", HttpStatus.CONFLICT)
    }

    const motive = await this.getMotiveById(body.motiveId);

    if(!motive){
      throw new HttpException("Error, no se encontro el motivo especificado.", HttpStatus.CONFLICT)
    }
    if(motive.id == 2 || motive.id == 3){
      const canVaccinate = await this.dogsService.canVaccinate(dog, motive.id == 2 ? 2 : 1, appointmentDate);
      if(!canVaccinate){
        throw new HttpException("Error, todavia no se cumplio el tiempo de espera para vacunar al perro o es muy joven.", HttpStatus.CONFLICT)
      }
    }
    appointment.discount = user.discount;
    appointment.dog = dog;
    appointment.date = appointmentDate;
    appointment.isConfirmed = false;
    appointment.isMorning = body.isMorning;
    appointment.motive = motive;
    appointment.user = user;
    await this.userService.restartUserDiscount(user);
    return await this.appointmentRepository.createAppointment(appointment);
  }
  async getDiscountOfUser(token : string): Promise<number> {
    const userId = await this.helper.decode(token);

    const user = await this.userService.getById(userId.id);
    return user.discount;
  }
  async getAppointmentsOfUser(token : string): Promise<Appointment[]> {
    const userId = await this.helper.decode(token);

    const user = await this.userService.getById(userId.id);
    if(!user){
      return []
    }
    return await this.appointmentRepository.getAppointmentsOfUser(user.id);
  }
  async updateConfirmed(_appId:number, confirmed:boolean, message?:string): Promise<any>{
    const appointment : Appointment = await this.appointmentRepository.getAppointmentById(_appId);
    if(!confirmed && appointment.discount > 0){
      this.userService.addToDiscountAmount(appointment.discount, appointment.user);
    }
    return await this.appointmentRepository.updateConfirmed(_appId,confirmed, message);
  }
  async getAppointmentsNotConfirmed(): Promise<Appointment[]> {
    return await this.appointmentRepository.getAppointmentsNotConfirmed();
  }
  async getAppointmentsConfirmed(): Promise<Appointment[]> {
    return await this.appointmentRepository.getAppointmentsConfirmed();
  }

  async getAppointmentsConfirmedRejected(): Promise<Appointment[]> {
    return await this.appointmentRepository.getAppointmentsConfirmedRejected();
  }

  async getMotives(): Promise<Motive[]> {
    return await this.appointmentRepository.getMotives();
  }
  async getMotiveById(_id:number): Promise<Motive> {
    return await this.appointmentRepository.getMotiveById(_id);
  }
  
}