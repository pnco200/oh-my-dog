import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { ForgotPassword } from '@/internal/forgotPassword/entity/forgotpassword.entity';
import { ConfirmEmail } from '@/internal/confirmEmail/entity/confirmemail.entity';
import { Vaccine } from './vaccine.entity';
import { Weight } from './weight.entity';
import { Deworm } from './deworm';
import { User } from '@/internal/user/entity/user.entity';

@Entity({ name: "dogs" })
export class Dogs extends BaseEntity {
    @PrimaryGeneratedColumn()
    public id: number;

    @ManyToOne(() => User, {
        eager: true, // when you do a find on contract, returns also the related entity
      })
    @JoinColumn()
    public owner: User;

    @Column({ type: 'varchar', nullable: true, default: null  })
    public name!: string;

    @OneToMany(() => Vaccine, (vaccine) => vaccine.dog, {onDelete : "CASCADE", eager:true})  
    public vaccine: Vaccine[];

    @OneToMany(() => Weight, (weight) => weight.dog, {onDelete : "CASCADE", eager:true})  
    public weight: Weight[];

    @OneToMany(() => Deworm, (deworm) => deworm.dog, {onDelete : "CASCADE", eager:true})  
    public deworm: Deworm[];

    @Column({ type: 'varchar', default:null, nullable:true})
    public detail!: string;

    @Column({ type: 'varchar', default:null, nullable:true})
    public medicalHistory!: string;

    @Column({ type: 'varchar', nullable: true, default: null  })
    public color!: string;

    @Column({ type: 'varchar', nullable: true, default: null })
    public race!: string;

    @Column({ type: 'varchar', nullable: true, default: false })
    public isNeutered!: boolean;

    @Column({ type: 'timestamptz', nullable: true, default: null })
    public birthDate: Date | null;

    @Column({ type: 'timestamptz', nullable: true, default: null })
    public neteuredDate: Date | null;

    @Column({ type: 'bytea', nullable:true, default:null})
    public image: Buffer;
}