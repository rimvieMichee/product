import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  lastName: string;

  @Column()
  firstName: string;

  @Column({ unique: true })
  phone: string;
  
  @Column({
  type: 'varchar',
  nullable: true,
  unique: true,
})
email: string | null;

  @Column()
  passwordHash: string;

  @CreateDateColumn()
  createdAt: Date;
}
