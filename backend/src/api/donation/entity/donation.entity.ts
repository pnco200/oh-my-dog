import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";

@Entity({ name: "donation" })
export class Donation extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id'})
  public id!: number;

  @Column({ type: 'varchar' })
  public title!: string;

  @Column({ type: 'varchar' })
  public description!: string;

  @Column({ type: 'varchar', nullable: true, default: null })
  public contact: string;

  @Column({ type: 'varchar' })
  public motive!: string;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  public startDate: Date | null;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  public finishDate: Date | null;

}