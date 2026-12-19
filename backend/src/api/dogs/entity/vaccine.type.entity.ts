import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { ForgotPassword } from '@/internal/forgotPassword/entity/forgotpassword.entity';
import { ConfirmEmail } from '@/internal/confirmEmail/entity/confirmemail.entity';

@Entity()
export class VaccineType extends BaseEntity {
    @PrimaryGeneratedColumn()
    public id: number;

    @Column({ type: 'varchar' })
    public name!: string;

    @Column({ type: 'numeric' })
    public seniorDays!: number;

    @Column({ type: 'numeric' })
    public juniorDays!: number;

    @Column({ type: 'numeric' })
    public olderThanMonths!: number;

}