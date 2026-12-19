import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, OneToOne, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { ForgotPassword } from '@/internal/forgotPassword/entity/forgotpassword.entity';
import { ConfirmEmail } from '@/internal/confirmEmail/entity/confirmemail.entity';
import { Dogs } from './dogs.entity';
import { User } from '@/internal/user/entity/user.entity';

@Entity({ name: "cruza" })
export class Cruza extends BaseEntity {
    @PrimaryGeneratedColumn()
    public id: number;

    @OneToOne(() => Dogs)
    @JoinColumn()
    public dog: Dogs;

    @Column({ type: 'varchar' })
    public contact!: string;

    @Column({ type: 'bool' })
    public isMale!: boolean;
}