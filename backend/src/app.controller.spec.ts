import { AppService } from './app.service';
import { AppointmentController } from './api/appointment/controller/appointment.controller';
import { AppointmentService } from './api/appointment/service/appointment.service';
import { Test } from '@nestjs/testing';

describe('AppService', () => {
  it('returns the greeting', () => {
    expect(new AppService().getHello()).toBe('Hello World!');
  });
});

describe('AppointmentController', () => {
  it('passes the decision and rejection reason to the service', async () => {
    const updateConfirmed = jest.fn().mockResolvedValue({});
    const module = await Test.createTestingModule({
      controllers: [AppointmentController],
      providers: [{ provide: AppointmentService, useValue: { updateConfirmed } }],
    }).compile();
    const response = { status: jest.fn().mockReturnThis(), send: jest.fn() };
    await module.get(AppointmentController).confirmAppointment(response, {
      appointmentId: 7, confirmation: false, message: 'Sin disponibilidad',
    });
    expect(updateConfirmed).toHaveBeenCalledWith(7, false, 'Sin disponibilidad');
    expect(response.status).toHaveBeenCalledWith(200);
    expect(response.send).toHaveBeenCalledWith(expect.objectContaining({ status: 200 }));
    await module.close();
  });
});
