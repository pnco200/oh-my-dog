import { Inject, Injectable } from '@nestjs/common';
import { ConfirmEmailDto } from '../dto/confirmemail.dto';
import { ConfirmEmail } from '../entity/confirmemail.entity';
import { ConfirmEmailRepository } from '../repository/confirmemail.repository';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import VerificationTokenPayload from '../interfaces/verificationTokenPayload.interface';
import EmailService from '@/common/helper/email.helper';
import { ConfirmEmailTemplate, ConfirmEmailSubject } from '../../../common/templates/ConfirmEmailTemplate';

@Injectable()
export class ConfirmEmailService {
  @Inject(ConfirmEmailRepository)
  private confirmEmailRepository: ConfirmEmailRepository;

  @Inject(EmailService)
  private readonly emailService: EmailService;

  @Inject(ConfigService)
  private readonly config: ConfigService;

  private readonly jwt: JwtService;

  constructor(jwt: JwtService) {
    this.jwt = jwt;
  }

  public async createConfirmEmail(body: ConfirmEmailDto): Promise<ConfirmEmail> {
    const payload: VerificationTokenPayload = { email: body.emailAddress, tokenId: body.tokenId };
    const token = this.generateConfirmEmailToken(payload);
    const confirmEmailRecord: ConfirmEmail = new ConfirmEmail();
    confirmEmailRecord.id = body.tokenId;
    confirmEmailRecord.user = body.user;
    confirmEmailRecord.emailaddress = body.emailAddress;
    confirmEmailRecord.token = token;
    confirmEmailRecord.createdat = new Date();
    let createConfirmEmailRes: ConfirmEmail = await this.confirmEmailRepository.create(confirmEmailRecord);

    await this.sendVerificationLink(confirmEmailRecord.emailaddress, confirmEmailRecord.token);
    return createConfirmEmailRes;
  }

  public async sendVerificationLink(email: string, token: string) {
    const url = `${this.config.get('EMAIL_CONFIRMATION_URL')}?token=${token}`;

    return this.emailService.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: ConfirmEmailSubject(),
      html: ConfirmEmailTemplate().replace('{url}', url),
    })
  }

  async getById(tokenId: string) {
    const confirmEmailRecord = await this.confirmEmailRepository.findById(tokenId);
    if (confirmEmailRecord) {
      return confirmEmailRecord;
    }
  }

  async setAsIsConfirmed(id: string) {
    return await this.confirmEmailRepository.updateIsConfirmedById(id);
  }

  // Generate reset password token
  private generateConfirmEmailToken(payload: VerificationTokenPayload): string {
    return this.jwt.sign(payload, {
      secret: this.config.get('EMAIL_JWT_KEY'),
      expiresIn: `${this.config.get('EMAIL_JWT_EXPIRES')}s`
    });
  }

  async getNotUsedByEmail(email: string) {
    return await this.confirmEmailRepository.findNotUsedByEmail(email);
  }
}