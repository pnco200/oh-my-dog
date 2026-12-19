import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { ForgotPassword } from '@/internal/forgotPassword/entity/forgotpassword.entity';
import { ConfirmEmail } from '@/internal/confirmEmail/entity/confirmemail.entity';
import { VaccineType } from './vaccine.type.entity';
import { Dogs } from './dogs.entity';

@Entity({ name: "vaccine" })
export class Vaccine extends BaseEntity {
    @PrimaryGeneratedColumn()
    public id: number;

    @ManyToOne(() => VaccineType, {
        eager: true, // when you do a find on contract, returns also the related entity
      })
    @JoinColumn()
    public type: VaccineType;

    @ManyToOne(() => Dogs)
    @JoinColumn()
    public dog: Dogs;

    @Column({ type: 'timestamptz', nullable: true, default: null })
    public date: Date | null;
}