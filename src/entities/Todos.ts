import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Todos {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  todo!: string;

  @Column({ default: false })
  isCompleted!: boolean;

  @CreateDateColumn()
  created_at!: Date;

  @Column()
  todoType!: string;
}
