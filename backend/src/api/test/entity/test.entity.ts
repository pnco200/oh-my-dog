import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";

@Entity({ name: "pruebaing" })
export class PruebaIng extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id'})
  public id!: number;

  @Column({ type: 'varchar' })
  public name!: string;

}