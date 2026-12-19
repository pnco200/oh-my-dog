import { ApiProperty } from "@nestjs/swagger";
import { IsBoolean, IsDateString, IsNumber, IsNumberString, IsOptional, IsString, isDateString, isString } from "class-validator";

export class AppointmentDto{

  @ApiProperty()
  @IsNumber()
  motiveId: number;

  @ApiProperty()
  @IsBoolean()
  isMorning: boolean;

  @ApiProperty()
  @IsDateString()
  date: Date;

  @ApiProperty()
  @IsString()
  token: string;

  @ApiProperty()
  @IsNumber()
  dogId: number;

}

export class ConfirmAppointmentDto{

  @ApiProperty()
  @IsNumber()
  appointmentId: number;

  @ApiProperty()
  @IsBoolean()
  confirmation: boolean;

  @ApiProperty()
  @IsOptional()
  @IsString()
  message: string;
}

export class BuySignatureMintDto{

  @ApiProperty()
  @IsOptional()
  @IsString()
  listingDbId: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  tokenSlug: string;

  @ApiProperty()
  @IsNumber()
  quantityDesired: number;

  @ApiProperty()
  @IsString()
  buyerAddress: string;

}

export class BuyoutHistoryDto{

  @ApiProperty()
  @IsNumber()
  listingId: number;

  @ApiProperty()
  @IsNumber()
  quantityDesired: number;

  @ApiProperty()
  @IsString()
  buyerAddress: string;

}

export class ConfirmSignatureMintDto{

  @ApiProperty()
  @IsNumber()
  buyoutId: number;

  @ApiProperty()
  @IsString()
  txHash: string;

}