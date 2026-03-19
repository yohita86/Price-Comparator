import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Company } from './company.entity';

export enum RuleType {
  LOWERCASE = 'LOWERCASE',
  REMOVE_ACCENTS = 'REMOVE_ACCENTS',
  REGEX = 'REGEX',
  MAP_EQUIVALENCE = 'MAP_EQUIVALENCE',
}

@Entity()
export class NormalizationRule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  companyId: string;

  @Column()
  field: string;

  @Column({
    type: 'enum',
    enum: RuleType,
  })
  type: RuleType;

  @Column('jsonb')
  config: any;

  @ManyToOne(() => Company, company => company.normalizationRules)
  @JoinColumn({ name: 'companyId' })
  company: Company;
}