import { Module } from '@nestjs/common';
import { AuthModule } from './auth/module/auth.module';
import { AdminModule } from './admin/module/admin.module';
import { ConfirmEmailModule } from '@/internal/confirmEmail/module/confirmemail.module';
import { ForgotPasswordModule } from '@/internal/forgotPassword/module/forgotpassword.module';
import { RoleModule } from '@/internal/role/module/role.module';
import { UserModule } from '@/internal/user/module/user.module';
import { RoleAssignmentModule } from '@/internal/roleAssignment/module/roleassignment.module';
import { TestModule } from './test/module/test.module';
import { AppointmentModule } from './appointment/module/appointment.module';
import { DogsModule } from './dogs/module/dogs.module';
import { AdoptionModule } from './adoption/module/adoption.module';
import { DonationModule } from './donation/module/donation.module';
import { FoundLostModule } from './foundandlost/module/foundlost.module';

@Module({
  imports: [
    AuthModule,
    AdminModule, ConfirmEmailModule, ForgotPasswordModule,
    RoleModule, UserModule, RoleAssignmentModule, TestModule,
    AppointmentModule, DogsModule, AdoptionModule, DonationModule,
    FoundLostModule
  ]
})
export class ApiModule { }