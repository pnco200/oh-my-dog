import { ApiProperty } from '@nestjs/swagger';
import { uuid } from 'aws-sdk/clients/customerprofiles';
import { IsBoolean, IsBooleanString, IsDateString, IsNumber, IsOptional, IsString, IsUUID, isNumber, isUUID } from 'class-validator';

export class CreateFoundLostDto {

    @IsString()
    @ApiProperty()
    token!: string;

    @IsString()
    @ApiProperty()
    contact!: string;

    @IsString()
    @ApiProperty()
    description!: string;
    @IsBoolean()
    @ApiProperty()
    isLost!: boolean;

}

export class UpdateFoundLostDto {

    @IsNumber()
    @ApiProperty()
    foundLostId!: number;

    @IsString()
    @IsOptional()
    @ApiProperty()
    contact!: string;

    @IsString()
    @IsOptional()
    @ApiProperty()
    description!: string;

    @IsBoolean()
    @IsOptional()
    @ApiProperty()
    isLost!: boolean;

    @IsBoolean()
    @IsOptional()
    @ApiProperty()
    isClosed!: boolean;
}
export class DeleteFoundLostDto {
    @IsNumber()
    @ApiProperty()
    foundLostId!: number;
}



