import { RoleAssignment } from '@/internal/roleAssignment/entity/roleassignment.entity';
import { BaseEntity, Column, DeleteDateColumn, Entity, OneToMany, PrimaryColumn } from 'typeorm';

@Entity({ name: "role" })
export class Role extends BaseEntity {
  @PrimaryColumn({ name: 'id', type: 'uuid' })
  public id!: string;

  @Column({ name: 'name', type: 'varchar' })
  public name!: string;

  @Column({ name: 'createdat', type: 'timestamptz' })
  public createdat!: Date;

  @DeleteDateColumn({ name: 'deletedat', type: 'timestamptz', nullable: true })
  public deletedat: Date;

  @OneToMany(() => RoleAssignment, (roleAssignment) => roleAssignment.role, {
    nullable: false,
    onDelete: "CASCADE"
  })
  public roleAssignment: RoleAssignment[];
}