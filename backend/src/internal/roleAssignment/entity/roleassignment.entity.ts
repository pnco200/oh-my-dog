import { Role } from '@/internal/role/entity/role.entity';
import { User } from '@/internal/user/entity/user.entity';
import { ManyToOne, BaseEntity, Column, Entity, PrimaryColumn, JoinColumn, DeleteDateColumn } from 'typeorm';

@Entity({ name: "roleassignment" })
export class RoleAssignment extends BaseEntity {
  @PrimaryColumn({ name: 'id', type: 'uuid' })
  public id!: string;

  @JoinColumn({ name: 'roleId', referencedColumnName: 'id' })
  @ManyToOne(() => Role, (role) => role.roleAssignment)
  public role: Role;

  @JoinColumn({ name: 'userId', referencedColumnName: 'id' })
  @ManyToOne(() => User, (user) => user.roleAssignment)
  public user: User;

  @Column({ name: 'createdat', type: 'timestamptz' })
  public createdat!: Date;

  @DeleteDateColumn({ name: 'deletedat', type: 'timestamptz', nullable: true })
  public deletedat: Date;
}