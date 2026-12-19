import { IsArray, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import Role from '@/internal/role/enum/role.enum';

export class RoleDto {
  @IsString()
  @ApiProperty()
  public readonly name: string;
}

export class RoleAssignmentDto {
  @IsString()
  @ApiProperty()
  public userId: string;

  @IsString()
  @ApiProperty()
  public roleId: string;
}

export class AuthDto {
  @IsString()
  public id: string;

  @IsString()
  public email: string;

  @IsArray()
  public roles: Role[];
}