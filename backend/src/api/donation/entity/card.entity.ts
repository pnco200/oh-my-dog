import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";

@Entity({ name: "card" })
export class Card extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id'})
  public id!: number;

  @Column({ type: 'varchar' })
  public cardNumber!: string;

  @Column({ type: 'varchar' })
  public expire_month!: string;

  @Column({ type: 'varchar' })
  public expire_year!: string;

  @Column({ type: 'varchar' })
  public name!: string;

  @Column({ type: 'numeric'})
  public securityCode: number;

  @Column({ type: 'numeric' })
  public balance!: number;

}