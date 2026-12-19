import { forwardRef, Module } from '@nestjs/common';
import { ForgotPasswordService } from '../service/forgotpassword.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ForgotPassword } from '../entity/forgotpassword.entity';
import { ForgotPasswordRepository } from '../repository/forgotpassword.repository';
import { JwtModule } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { EmailModule } from '@/common/helper/email.module';
import { UserModule } from '@/internal/user/module/user.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ForgotPassword]),
    forwardRef(() => UserModule),
    EmailModule,
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get('EMAIL_JWT_KEY'),
        signOptions: { expiresIn: config.get('EMAIL_JWT_EXPIRES') },
      }),
    }),
  ],
  providers: [ForgotPasswordService, ForgotPasswordRepository],
  exports: [ForgotPasswordService]
})
export class ForgotPasswordModule { }