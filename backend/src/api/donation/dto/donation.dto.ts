import { IsArray, IsDateString, IsNumber, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { IsNull } from 'typeorm';

export class DonationDto {

  @ApiProperty()
  @IsString()
  public readonly title: string;

  @IsString()
  @ApiProperty()
  public readonly description: string;

  @IsString()
  @ApiProperty()
  public readonly motive: string;

  @IsString()
  @ApiProperty()
  public readonly contact: string;

  @IsDateString()
  @ApiProperty()
  public readonly startDate: Date;

  @IsDateString()
  @ApiProperty()
  public readonly finishDate: Date;


}

export class MakePaymentDto {

  @IsNumber()
  @ApiProperty()
  public readonly donationId: number;
  @IsString()
  @ApiProperty()
  public readonly name: string;

  @IsString()
  @ApiProperty()
  public readonly expire_month: string;

  @IsString()
  @ApiProperty()
  public readonly expire_year: string;

  @IsString()
  @ApiProperty()
  public readonly cardNumber: string;

  @IsNumber()
  @ApiProperty()
  public readonly amount: number;

  @IsNumber()
  @ApiProperty()
  public readonly securityCode: number;

  @IsString()
  @IsOptional()
  @ApiProperty()
  public readonly token: string;
}
