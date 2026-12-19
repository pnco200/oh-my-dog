import { User } from '@/internal/user/entity/user.entity';
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';

@Entity({ name: "forgotpassword" })
export class ForgotPassword extends BaseEntity {
  @PrimaryColumn({ name: 'id', type: 'uuid' })
  public id!: string;

  @JoinColumn({ name: 'userid', referencedColumnName: 'id' })
  @ManyToOne(() => User, (user) => user.forgotPassword)
  public user!: User;

  @Column({ type: 'varchar', nullable: true })
  public emailaddress: string;

  @Column({ type: 'varchar', nullable: true })
  public token: string;

  @Column({ type: 'boolean', default: false })
  public isused: boolean;
}