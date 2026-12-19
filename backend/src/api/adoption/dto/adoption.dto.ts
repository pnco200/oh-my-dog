import { IsArray, IsDateString, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AdoptionDto {

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  public readonly adoptionId: number;
  
  @ApiProperty()
  @IsDateString()
  public readonly birthDate: Date;

  @IsString()
  @ApiProperty()
  public readonly dogName: string;

  @IsString()
  @ApiProperty()
  public readonly dogColor: string;

  @IsString()
  @ApiProperty()
  public readonly dogHistory: string;

  @IsString()
  @ApiProperty()
  public readonly dogRace: string;

  @IsString()
  @ApiProperty()
  public readonly dogDetail: string;

  @IsString()
  @ApiProperty()
  public readonly contactName: string;

  @IsString()
  @ApiProperty()
  public readonly contactPhone: string;

  @IsString()
  @ApiProperty()
  public readonly contactEmail: string;

  @IsString()
  @ApiProperty()
  public readonly token: string;
}

export class CloseAdoptionDto {

  @IsNumber()
  @ApiProperty()
  public readonly adoptionId: number;
}


