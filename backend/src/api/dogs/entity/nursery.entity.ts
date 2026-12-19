import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { ForgotPassword } from '@/internal/forgotPassword/entity/forgotpassword.entity';
import { ConfirmEmail } from '@/internal/confirmEmail/entity/confirmemail.entity';
import { VaccineType } from './vaccine.type.entity';
import { Dogs } from './dogs.entity';

@Entity({ name: "nursery" })
export class Nursery extends BaseEntity {
    @PrimaryGeneratedColumn()
    public id: number;

    @Column({ type: 'varchar', nullable: true, default: null  })
    public name!: string;

    @Column({ type: 'varchar', nullable: true, default: null  })
    public information!: string;

    @Column({ type: 'varchar', nullable: true, default: null  })
    public location!: string;

}