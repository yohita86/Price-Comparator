import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { Company } from './company.entity';

export enum Role {
  ADMIN = 'ADMIN',
  USER = 'USER',
}

@Entity()
export class UserCompany {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  userId: string;

  @Column('uuid')
  companyId: string;

  @Column({
    type: 'enum',
    enum: Role,
  })
  role: Role;

  @ManyToOne(() => User, user => user.userCompanies)
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Company, company => company.userCompanies)
  @JoinColumn({ name: 'companyId' })
  company: Company;
}