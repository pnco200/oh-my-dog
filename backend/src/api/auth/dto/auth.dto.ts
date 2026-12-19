import { Trim } from 'class-sanitizer';
import { IsEmail, IsString, MinLength, IsNotEmpty, IsDateString, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @Trim()
  @IsEmail()
  @ApiProperty()
  public readonly email: string;

  @IsString()
  @ApiProperty()
  public readonly name: string;

  @IsString()
  @ApiProperty()
  public readonly lastName: string;

  @IsNumber()
  @ApiProperty()
  public readonly dni: number;

  @IsString()
  @ApiProperty()
  public readonly userPhone: string;

}

export class UpdateAvatarDto {
  @ApiProperty({ type: 'string', format: 'binary', required: true })
  avatar: Express.Multer.File
}

export class RegisterAdminDto {
  @Trim()
  @IsEmail()
  @ApiProperty()
  public readonly email: string;

  @IsString()
  @MinLength(8)
  @ApiProperty()
  public readonly password: string;

  @IsString()
  @ApiProperty()
  public readonly name: string;
}

export class LoginDto {
  @Trim()
  @IsEmail()
  @ApiProperty()
  public email: string;

  @IsString()
  @ApiProperty()
  public password: string;
}

export class LoginResponseDto {
  @IsString()
  public name: string;

  @IsString()
  public lastName: string;

  @IsString()
  public username: string;

  @IsString()
  public token: string;

  @IsString()
  public avatar: string;
}

export class ValidateEmailDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  token: string;
}

export class ForgotPasswordDto {
  @Trim()
  @IsEmail()
  @ApiProperty()
  public email: string;
}

export class ChangePasswordDto {

  @Trim()
  @IsString()
  @ApiProperty()
  public email: string;

  @IsString()
  @MinLength(6)
  @ApiProperty()
  public password: string;

  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  @ApiProperty()
  public newPassword: string;

}

export class UpdateUsernameDto {
  @Trim()
  @IsEmail()
  @ApiProperty()
  public userEmail: string;

  @IsString()
  @ApiProperty()
  public username: string;

  @IsString()
  @ApiProperty()
  public token: string;
}

export class ResendEmailDto {
  @Trim()
  @IsEmail()
  @ApiProperty()
  public email: string;
}

export class ForgotChangePasswordDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  public readonly token: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  public readonly password: string;
}

export class ForgotPasswordRegenerateDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  public readonly token: string;
}