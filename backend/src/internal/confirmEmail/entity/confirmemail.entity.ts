import { User } from '@/internal/user/entity/user.entity';
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';

@Entity({ name: "confirmemail" })
export class ConfirmEmail extends BaseEntity {
  @PrimaryColumn({ name: 'id', type: 'uuid' })
  public id!: string;

  @Column({ type: 'varchar', nullable: true })
  public emailaddress: string;

  @Column({ type: 'varchar', nullable: true })
  public token: string;

  @Column({ type: 'boolean', default: false })
  public isconfirmed: boolean;

  @JoinColumn({ name: 'userid', referencedColumnName: 'id' })
  @ManyToOne(() => User, (user) => user.confirmEmail)
  public user!: User;

  @Column({ type: 'timestamptz', nullable: true })
  public createdat: Date;
}