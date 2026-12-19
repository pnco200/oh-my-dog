import { Module } from '@nestjs/common';
import { ConfirmEmailService } from '../service/confirmemail.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfirmEmail } from '../entity/confirmemail.entity';
import { ConfirmEmailRepository } from '../repository/confirmemail.repository';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { EmailModule } from '@/common/helper/email.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ConfirmEmail]),
    EmailModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get('EMAIL_JWT_KEY'),
        signOptions: { expiresIn: config.get('EMAIL_JWT_EXPIRES') },
      }),
    }),
  ],
  providers: [ConfirmEmailService, ConfirmEmailRepository],
  exports: [ConfirmEmailService]
})
export class ConfirmEmailModule { }