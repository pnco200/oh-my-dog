import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";
import { User } from '@/internal/user/entity/user.entity';

@Entity({ name: "adoption" })
export class Adoption extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'id'})
  public id!: number;

  @Column({ type: 'varchar' })
  public dogName!: string;

  @Column({ type: 'varchar' })
  public dogColor!: string;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  public birthDate: Date | null;

  @Column({ type: 'varchar' })
  public dogRace!: string;

  @Column({ type: 'varchar' })
  public dogHistory!: string;
  
  @Column({ type: 'varchar' })
  public dogDetail!: string;

  @Column({ type: 'varchar' })
  public contactName!: string;

  @Column({ type: 'varchar', default: null, nullable: true})
  public contactPhone: string;

  @Column({ type: 'bool', default: false, nullable: true})
  public isAdopted: boolean;

  @Column({ type: 'varchar', default: null, nullable: true})
  public contactEmail: string;

  @ManyToOne(() => User, {
    eager: true, // when you do a find on contract, returns also the related entity
  })
@JoinColumn()
public creator: User;


}