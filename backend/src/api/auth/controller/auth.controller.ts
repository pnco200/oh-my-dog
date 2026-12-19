import { Body, Controller, Inject, Post, ClassSerializerInterceptor, UseInterceptors, UseGuards, Req, HttpCode, Put, Header, ExecutionContext, UploadedFiles, Get, Param, Res, HttpStatus } from '@nestjs/common';
import { Request } from 'express';
import { User } from '@/internal/user/entity/user.entity';
import { RegisterDto, LoginDto, ForgotPasswordDto, ValidateEmailDto, ForgotChangePasswordDto, LoginResponseDto, ForgotPasswordRegenerateDto, ResendEmailDto, ChangePasswordDto, RegisterAdminDto } from '../dto/auth.dto';
import { JwtAuthGuard } from '../guard/auth.guard';
import { AuthService } from '../service/auth.service';
import { ApiBearerAuth, ApiConsumes, ApiHeader, ApiProperty, ApiTags } from '@nestjs/swagger';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import Role from '@/internal/role/enum/role.enum';
import RoleGuard from '@/api/admin/guard/roles.guard';

@ApiTags('Auth')
@Controller('ing/auth')
export class AuthController {
  @Inject(AuthService)
  private readonly service: AuthService;


  @Post('register')
  @HttpCode(200)
  @UseInterceptors(ClassSerializerInterceptor)
  private register(@Body() body: RegisterDto): Promise<string | never> {
    return this.service.register(body, null);
  }

  @Post('login')
  @HttpCode(200)
  private login(@Body() body: LoginDto): Promise<LoginResponseDto | never> {
    return this.service.login(body);
  }

  @Get('getAllUsers')
  @HttpCode(200)
  private async getAllUsers(@Res() res): Promise<any | never> {
    const result = await this.service.findAllUsers();
    if(result.length > 0){
      return res.status(HttpStatus.OK).send({
        message:"Usuarios.",
        status:200,
        body:result
      })
    }else{
      return res.status(HttpStatus.NO_CONTENT).send({
        message:"No hay usuarios cargados",
        status:204,
        body:[]
      })
    }  
  }


  @Get('userRoles/:token')
  @HttpCode(200)
  private getUserRolesByToken(@Param('token') token:string): Promise<LoginResponseDto | never> {
    return this.service.getUserRoles(token);
  }
  @Put('changePassword')
  @HttpCode(200)
  private async changePassword(@Body() body: ChangePasswordDto): Promise<string | never> {
    return await this.service.changePassword(body);
  }

}