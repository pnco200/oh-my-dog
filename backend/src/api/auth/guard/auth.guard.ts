import { Injectable, ExecutionContext, Inject, HttpException, HttpStatus } from '@nestjs/common';
import { AuthGuard, IAuthGuard } from '@nestjs/passport';
import { User } from '@/internal/user/entity/user.entity';
import { AuthHelper } from '../helper/auth.helper';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') implements IAuthGuard {
  public handleRequest(err: unknown, user: User): any {
    return user;
  }

  @Inject(AuthHelper)
  readonly authHelper: AuthHelper;

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const bearer = request.headers?.authorization?.replace('Bearer ', ''); //TO-DO check if it can be less hardcoded

    if (!bearer) {
      throw new HttpException('Unauthorized', HttpStatus.UNAUTHORIZED);
    }
    return await this.authHelper.validate(bearer);
  }
}