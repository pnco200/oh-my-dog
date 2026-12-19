import { ClassSerializerInterceptor, Controller, Req, UseGuards, UseInterceptors, Put, Body, Inject } from '@nestjs/common';
import { Request } from 'express';
import { JwtAuthGuard } from '@/api/auth/guard/auth.guard';
import { UpdateNameDto } from '../dto/user.dto';
import { User } from '../entity/user.entity';
import { UserService } from '../service/user.service';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('User')
@Controller('ing/user')
export class UserController {
  @Inject(UserService)
  private readonly service: UserService;

}