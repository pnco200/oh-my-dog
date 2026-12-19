import { Injectable } from '@nestjs/common';
import { createTransport } from 'nodemailer';
import * as Mail from 'nodemailer/lib/mailer';
import { ConfigService } from '@nestjs/config';
import { HttpException, HttpStatus } from '@nestjs/common';
 
@Injectable()
export default class EmailService {
  private nodeMailerTransport: Mail;
 
  constructor(private readonly configService: ConfigService) {
    this.nodeMailerTransport = createTransport({
      service: this.configService.get('EMAIL_SERVICE'),
      auth: {
        user: this.configService.get('EMAIL_USER'),
        pass: this.configService.get('EMAIL_PASSWORD'),
      },
      // port: 587,
      // secure: false,
      // tls: { secureProtocol: "TLSv1_method" }
    });
  }
 
  async sendMail(options: Mail.Options) {
    try{
      return await this.nodeMailerTransport.sendMail(options);
    }
    catch(error){
      throw new HttpException('Ocurrio un error al enviar el mail.', HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}