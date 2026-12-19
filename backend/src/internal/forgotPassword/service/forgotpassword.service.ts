import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import EmailService from '@/common/helper/email.helper';
import { ForgotPassword } from '../entity/forgotpassword.entity';
import ForgotPasswordTokenPayload from '../interfaces/ForgotPasswordTokenPayload.interface';
import { v4 as uuidv4 } from 'uuid';
import { ForgotPasswordRepository } from '../repository/forgotpassword.repository';
import { UserService } from '@/internal/user/service/user.service';
import { User } from '@/internal/user/entity/user.entity';
import { ForgotPasswordTemplate, ForgotPasswordSubject } from '../../../common/templates/ForgotPasswordTemplate';

@Injectable()
export class ForgotPasswordService {
  @Inject(EmailService)
  private readonly emailService: EmailService;

  @Inject(UserService)
  private readonly userService: UserService;

  @Inject(ForgotPasswordRepository)
  private forgotPasswordRepository: ForgotPasswordRepository;

  @Inject(ConfigService)
  private readonly config: ConfigService;

  private readonly jwt: JwtService;

  constructor(jwt: JwtService) {
    this.jwt = jwt;
  }

  public async createForgotPasswordRecord(_email: string, _user: User): Promise<ForgotPassword> {
    const _recordId = uuidv4();
    const payload: ForgotPasswordTokenPayload = { email: _email, userId: _user.id, recordId: _recordId, exp: 0 };
    const token = this.generateForgotPasswordToken(payload);
    const forgotPasswordRecord: ForgotPassword = new ForgotPassword();
    forgotPasswordRecord.id = _recordId;
    forgotPasswordRecord.user = _user;
    forgotPasswordRecord.emailaddress = _email;
    forgotPasswordRecord.token = token;

    let createForgotPasswordRes: ForgotPassword = await this.forgotPasswordRepository.create(forgotPasswordRecord);

    await this.sendForgotPasswordLink(forgotPasswordRecord.emailaddress, forgotPasswordRecord.token);
    await this.userService.setUserBlocked(_email, true);
    return createForgotPasswordRes;
  }

  public async changePassword(_email: string, _password: string): Promise<User> {
    const user: User = await this.userService.updateUserPassword(_email, _password);
    await this.userService.setUserBlocked(_email, false);

    //If the User was updated successfully (today) return success
    //Return the user or null to be able to send a success message
    if (user.updatedat.getDate() == new Date().getDate()) {
      return user;
    }
    return null;
  }

  async getById(tokenId: string) {
    const forgotPasswordRecord = await this.forgotPasswordRepository.findById(tokenId);
    if (forgotPasswordRecord) {
      return forgotPasswordRecord;
    }
  }

  async setAsIsUsed(id: string) {
    return this.forgotPasswordRepository.updateIsUsedById(id);
  }

  // Generate reset password token
  private generateForgotPasswordToken(payload: ForgotPasswordTokenPayload): string {
    delete payload.exp; //We have this in the payload to verify in the regenerate password
    return this.jwt.sign(payload, {
      secret: this.config.get('EMAIL_JWT_KEY'),
      expiresIn: `${this.config.get('EMAIL_JWT_EXPIRES')}s`
    });
  }

  //TO-DO Implement templates
  private async sendForgotPasswordLink(email: string, token: string) {
    const url = `${this.config.get('FORGOT_PASSWORD_URL')}?token=${token}`;

    return this.emailService.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: ForgotPasswordSubject(),
      html: ForgotPasswordTemplate().replace('{url}', url),
    })
  }
}