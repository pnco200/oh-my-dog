import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { ForgotPassword } from '@/internal/forgotPassword/entity/forgotpassword.entity';
import { ConfirmEmail } from '@/internal/confirmEmail/entity/confirmemail.entity';
import { Dogs } from './dogs.entity';

@Entity({ name: "weight" })
export class Weight extends BaseEntity {
    @PrimaryGeneratedColumn()
    public id: number;

    @ManyToOne(() => Dogs)
    @JoinColumn()
    public dog: Dogs;

    @Column({ type: 'numeric' })
    public weight!: number;

    @Column({ type: 'timestamptz', nullable: true, default: null })
    public date: Date | null;
}