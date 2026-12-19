import { ApiProperty } from '@nestjs/swagger';
import { uuid } from 'aws-sdk/clients/customerprofiles';
import { IsBoolean, IsBooleanString, IsDateString, IsNumber, IsOptional, IsString, IsUUID, isNumber, isUUID } from 'class-validator';

export class CreateDogDto {

    @IsString()
    @ApiProperty()
    name!: string;

    @IsString()
    @IsOptional()
    @ApiProperty()
    detail!: string;

    @IsString()
    @IsOptional()
    @ApiProperty()
    medicalHistory!: string;

    @IsString()
    @IsOptional()
    @ApiProperty()
    color!: string;

    @IsString()
    @IsOptional()
    @ApiProperty()
    race!: string;

    @ApiProperty()
    @IsDateString()
    birthDate: Date;

    @ApiProperty()
    @IsUUID()
    clientId: string;  
  
}

export class CreateVaccineDto {
    @ApiProperty()
    @IsDateString()
    date: Date;

    @ApiProperty()
    @IsNumber()
    vaccineTypeId: number;
  
    @ApiProperty()
    @IsNumber()
    dogId: number;
}

export class CreateWalkerDto {
    @IsString()
    @ApiProperty()
    location!: string;

    @IsString()
    @ApiProperty()
    contact!: string;
    
    @IsString()
    @ApiProperty()
    name!: string;
}
export class CreateCruzaDto {
    @IsNumber()
    @ApiProperty()
    dogId!: number;

    @IsString()
    @ApiProperty()
    contact!: string;
    
    @IsBoolean()
    @ApiProperty()
    isMale!: boolean;
}

export class DeleteCruzaDto {
    @IsNumber()
    @ApiProperty()
    cruzaId!: number;
}

export class GetUserCruzasDto {
    @IsUUID()
    @ApiProperty()
    userId!: uuid;
}

export class FindMatchesDto {
    @IsNumber()
    @ApiProperty()
    cruzaId!: number;
}

export class CreateNurseryDto {
    @IsString()
    @ApiProperty()
    location!: string;

    @IsString()
    @ApiProperty()
    name!: string;

    @IsString()
    @ApiProperty()
    information!: string;
}


export class CreateDewormDto {
    @ApiProperty()
    @IsDateString()
    date: Date;
  
    @ApiProperty()
    @IsNumber()
    dogId: number;
}

export class UpdateNeuteredDto {

    @ApiProperty()
    @IsBooleanString()
    isNeutered: boolean;

    @ApiProperty()
    @IsDateString()
    date: Date;
  
    @ApiProperty()
    @IsNumber()
    dogId: number;
    
}


export class CreateWeightDto {
    @ApiProperty()
    @IsDateString()
    date: Date;

    @ApiProperty()
    @IsNumber()
    weight: number;

    @ApiProperty()
    @IsNumber()
    dogId: number;
}


