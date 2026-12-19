import { User } from "@/internal/user/entity/user.entity";
import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Motive } from "./motive.entity";
import { Dogs } from "@/api/dogs/entity/dogs.entity";

@Entity({ name: "appointment" })
export class Appointment extends BaseEntity {
    @PrimaryGeneratedColumn()
    public id: number;

    @Column({ type: 'bool', default:false })
    public isConfirmed!: boolean;

    @Column({ type: 'bool', default:false })
    public isMorning: boolean;

    @Column({ type: 'varchar', default:null, nullable:true})
    public message: string;

    @Column({ type: 'numeric', default:null, nullable:true})
    public discount: number;

    @Column({ type: 'timestamptz', nullable: true, default: null })
    public date: Date | null;

    @ManyToOne(() => User, {
        eager: true, // when you do a find on contract, returns also the related entity
      })
    @JoinColumn()
    public user: User;

    @ManyToOne(() => Dogs, {
      eager: true, // when you do a find on contract, returns also the related entity
    })
    @JoinColumn()
    public dog: Dogs;

    @ManyToOne(() => Motive, {
        eager: true, // when you do a find on contract, returns also the related entity
      })
    @JoinColumn()
    public motive: Motive;
}