import { Exclude } from 'class-transformer';
import { BaseEntity, Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { IsEmail, IsNotEmpty } from "class-validator";
import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { ForgotPassword } from '@/internal/forgotPassword/entity/forgotpassword.entity';
import { ConfirmEmail } from '@/internal/confirmEmail/entity/confirmemail.entity';

@Entity({ name: "user" })
export class User extends BaseEntity {
  @PrimaryColumn({ name: 'id', type: 'uuid' })
  public id!: string;

  @Column({ type: 'varchar' })
  @IsNotEmpty({ message: 'The last name is required' })
  public name!: string;

  @Column({ type: 'varchar', unique: true })
  @IsEmail({}, { message: 'Incorrect email' })
  @IsNotEmpty({ message: 'The email is required' })
  public email!: string;

  @Column({ type: 'varchar', default: null, nullable: true })
  @IsNotEmpty({ message: 'The avatar is required' })
  public avatar!: string;

  @Exclude()
  @Column({ type: 'varchar' })
  public password!: string;

  @Column({ type: 'numeric', nullable: true, default: null})
  public dni!: number;

  @Column({ type: 'numeric', nullable: true, default: 0})
  public discount!: number;

  @Column({ type: 'varchar', nullable: true, default: null })
  public lastName!: string;

  @Column({ type: 'varchar', length:4, nullable: true, default: null })
  public phone_area: string;

  @Column({ type: 'varchar', nullable: true, default: null })
  public phone_number: string;

  @Column({ type: 'boolean', default: false })
  public isactive: boolean;

  @Column({ type: 'boolean', default: false })
  public isblocked: boolean;

  @Column({ type: 'boolean', default: false })
  public emailconfirmed: boolean;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  public createdat: Date | null;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  public updatedat: Date | null;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  public deletedat: Date | null;

  @OneToMany(() => RoleAssignment, (roleAssignment) => roleAssignment.user, {
    nullable: false,
    onDelete: "CASCADE"
  })
  public roleAssignment: RoleAssignment[];

  @OneToMany(() => ForgotPassword, (forgotPassword) => forgotPassword.user, { onDelete: "CASCADE" })
  public forgotPassword: ForgotPassword[];

  @OneToMany(() => ConfirmEmail, (confirmEmail) => confirmEmail.user, { onDelete: "CASCADE" })
  public confirmEmail: ConfirmEmail[];
}