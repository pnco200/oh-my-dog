import { User } from '@/internal/user/entity/user.entity';
import { IsString } from 'class-validator';

export class ConfirmEmailDto {
  @IsString()
  public readonly user?: User;

  @IsString()
  public readonly emailAddress?: string;

  @IsString()
  public readonly tokenId?: string;
}