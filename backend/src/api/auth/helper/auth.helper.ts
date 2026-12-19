import { Injectable, Inject, HttpException, HttpStatus, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '@/internal/user/entity/user.entity';
import * as bcrypt from 'bcryptjs';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AuthHelper {
  @Inject(ConfigService)
  private readonly config: ConfigService;

  private readonly jwt: JwtService;

  constructor(jwt: JwtService) {
    this.jwt = jwt;
  }

  // Decoding the JWT Token
  public async decode(token: string): Promise<any> {
    return this.jwt.decode(token, null);
  }

  // Generate JWT Token
  public generateToken(user: User): string {
    let userRoles = [];
    user.roleAssignment?.forEach(function (ra) {
      userRoles.push(ra.role?.name);
    })
    return this.jwt.sign({ id: user.id, email: user.email, roles: userRoles, userName: user.name });
  }

  // Validate User's password
  public isPasswordValid(password: string, userPassword: string): boolean {
    return bcrypt.compareSync(password, userPassword);
  }

  // Encode User's password
  public encodePassword(password: string): string {
    const salt: string = bcrypt.genSaltSync(10);
    return bcrypt.hashSync(password, salt);
  }

  // Validate JWT Token, throw forbidden error if JWT Token is invalid or if an exception happens
  public async validate(token: string): Promise<boolean | never> {
    try {
      const decoded: unknown = this.jwt.verify(token, {
        secret: this.config.get('JWT_KEY'),
      });

      if (decoded) {
        return true;
      }
    }
    catch (error) {
      throw new HttpException('Forbidden', HttpStatus.FORBIDDEN);
    }
  }

  public async decodeEmailConfirmationToken(token: string, ignoreExpiration: boolean) {
    try {
      const payload = await this.jwt.verify(token, {
        secret: this.config.get('EMAIL_JWT_KEY'),
        ignoreExpiration: ignoreExpiration
      });

      if (typeof payload === 'object') {
        return payload;
      }
      throw new BadRequestException();
    } catch (error) {
      if (error?.name === 'TokenExpiredError') {
        throw new BadRequestException('Email confirmation token expired');
      }
      throw new BadRequestException('Bad confirmation token');
    }
  }

  public async decodeLoginConfirmationToken(token: string, ignoreExpiration: boolean) {
    try {
      const payload = await this.jwt.verify(token, {
        secret: this.config.get('JWT_KEY'),
        ignoreExpiration: ignoreExpiration
      });

      if (typeof payload === 'object') {
        return payload;
      }
      throw new BadRequestException();
    } catch (error) {
      if (error?.name === 'TokenExpiredError') {
        throw new BadRequestException('Token expired');
      }
      throw new BadRequestException('Bad token');
    }
  }
}