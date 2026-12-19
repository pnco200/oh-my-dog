import {
    CanActivate,
    ExecutionContext,
    Inject,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
  
  @Injectable()
  export class AuthGuard implements CanActivate {
    @Inject(ConfigService)
    private readonly config: ConfigService;
  
    async canActivate(context: ExecutionContext): Promise<boolean> {
      const request = context.switchToHttp().getRequest();
      const token = this.extractApiKeyFromHeader(request);
      if(token != this.config.get('SECRET_API_KEY') || !token){
        throw new UnauthorizedException();
      }
      return true;
    }
  
    private extractApiKeyFromHeader(request: Request): string | undefined {

      const token = request.headers['secret-api-key'];
      return token ? token.toString() : undefined;
    }
  }
