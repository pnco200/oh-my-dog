import { Body, Controller, Inject, Post, ClassSerializerInterceptor, UseInterceptors, UseGuards, Req, HttpCode, Put, Header, ExecutionContext, UploadedFiles, Res, HttpStatus, Get, Param } from '@nestjs/common';
import { Request } from 'express';
import { User } from '@/internal/user/entity/user.entity';
import { ApiBearerAuth, ApiConsumes, ApiHeader, ApiProperty, ApiTags } from '@nestjs/swagger';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import Role from '@/internal/role/enum/role.enum';
import RoleGuard from '@/api/admin/guard/roles.guard';
import { TestService } from '../service/test.service';
import { TestDto } from '../dto/test.dto';
import { PruebaIng } from '../entity/test.entity';

@ApiTags('Test')
@Controller('ing/test')
export class TestController {
  @Inject(TestService)
  private readonly service: TestService;


  @Post('createTest')
   private async register(@Body() body: TestDto, @Res() res): Promise<string | never> {
    await this.service.createTest(body);
    return res.status(HttpStatus.OK).send({message:"hola", panic : "yes", hola : 5});
  }

  @Get('findTest/:name')
  private async asdas(@Param('name') _name: string, @Res() res): Promise<PruebaIng[]> {
    const result : PruebaIng[] = await this.service.findTests(_name);

    if(result.length > 0){
        return res.status(HttpStatus.OK).send(result);
    }else{
        return res.status(HttpStatus.NO_CONTENT).send(result);
    }
  }
}