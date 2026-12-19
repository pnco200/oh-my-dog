import { Exclude } from 'class-transformer';
import { BaseEntity, Column, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';

import { User } from '@/internal/user/entity/user.entity';

@Entity({ name: "foundlost" })
export class FoundLost extends BaseEntity {
    @PrimaryGeneratedColumn()
    public id: number;

    @ManyToOne(() => User, {
        eager: true, // when you do a find on contract, returns also the related entity
      })
    @JoinColumn()
    public client: User;

    @Column({ type: 'varchar', nullable: true, default: null  })
    public contact!: string;

    @Column({ type: 'varchar', default:null, nullable:true})
    public description!: string;

    @Column({ type: 'boolean', nullable: true, default: false })
    public isLost!: boolean;

    @Column({ type: 'boolean', nullable: true, default: false })
    public isClosed!: boolean;

    @DeleteDateColumn({ name: 'deletedat', type: 'timestamptz', nullable: true })
    public deletedat: Date;

    @Column({ type: 'bytea', nullable:true, default:null})
    public image: Buffer;
}