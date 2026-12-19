import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";
import { Card } from './card.entity';
import { Donation } from './donation.entity';
import { User } from '@/internal/user/entity/user.entity';

@Entity({ name: "payment" })
export class Payment extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id'})
  public id!: number;

  @ManyToOne(() => Card, {
    eager: true
  })
  @JoinColumn()
  public card: Card;

  @ManyToOne(() => Donation, {
    eager: true
  })
  @JoinColumn()
  public donation: Donation;

  @Column({ type: 'numeric' })
  public amount!: number;

  @Column({ type: 'timestamptz' })
  public date!: Date;

}