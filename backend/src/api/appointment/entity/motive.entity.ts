import { User } from "@/internal/user/entity/user.entity";
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "motive" })
export class Motive extends BaseEntity {
    @PrimaryGeneratedColumn()
    public id: number;

    @Column({ type: 'varchar', nullable: true, default: null })
    public name:string;

    @Column({ type: 'numeric', nullable: true, default: null })
    public price:number;

}