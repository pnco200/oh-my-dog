import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class TestDto {
  @IsString()
  @ApiProperty()
  public readonly name?: string;
}