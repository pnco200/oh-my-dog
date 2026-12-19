import { forwardRef, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '@/internal/user/entity/user.entity';
import { AuthController } from '../controller/auth.controller';
import { AuthHelper } from '../helper/auth.helper';
import { AuthService } from '../service/auth.service';
import { JwtStrategy } from '../strategy/auth.strategy';
import { ConfigService } from '@nestjs/config';
import { ConfirmEmail } from '@/internal/confirmEmail/entity/confirmemail.entity';
import { ConfirmEmailModule } from '@/internal/confirmEmail/module/confirmemail.module';
import { ForgotPasswordModule } from '@/internal/forgotPassword/module/forgotpassword.module';
import { UserModule } from '@/internal/user/module/user.module';
import { RoleModule } from '@/internal/role/module/role.module';
import { SpacesModule } from '@/api/spaces/module/spaces.module';
import { RoleAssignmentModule } from '@/internal/roleAssignment/module/roleassignment.module';
import { EmailModule } from '@/common/helper/email.module';
@Module({
  imports: [
    SpacesModule,
    PassportModule.register({ defaultStrategy: 'jwt', property: 'user' }),
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get('JWT_KEY'),
        signOptions: { expiresIn: config.get('JWT_EXPIRES') },
      }),
    }),
    TypeOrmModule.forFeature([User, ConfirmEmail]),
    ConfirmEmailModule, ForgotPasswordModule, RoleModule, RoleAssignmentModule, EmailModule,
    forwardRef(() => UserModule)
  ],
  exports: [AuthHelper],
  controllers: [AuthController],
  providers: [AuthService, AuthHelper, JwtStrategy],
})
export class AuthModule { }