import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Company } from './company.entity';
import { Dataset } from './dataset.entity';
import { ComparisonResult } from './comparison-result.entity';

export enum MatchType {
  EXACT = 'EXACT',
  FUZZY = 'FUZZY',
  NONE = 'NONE',
}

@Entity()
export class Comparison {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  companyId: string;

  @Column('uuid')
  baseDatasetId: string;

  @Column('uuid')
  targetDatasetId: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Company, company => company.comparisons)
  @JoinColumn({ name: 'companyId' })
  company: Company;

  @ManyToOne(() => Dataset, dataset => dataset.baseComparisons)
  @JoinColumn({ name: 'baseDatasetId' })
  baseDataset: Dataset;

  @ManyToOne(() => Dataset, dataset => dataset.targetComparisons)
  @JoinColumn({ name: 'targetDatasetId' })
  targetDataset: Dataset;

  @OneToMany(() => ComparisonResult, result => result.comparison)
  results: ComparisonResult[];
}
