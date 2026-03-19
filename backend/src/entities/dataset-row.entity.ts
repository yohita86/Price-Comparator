import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Dataset } from './dataset.entity';
import { ComparisonResult } from './comparison-result.entity';

@Entity()
export class DatasetRow {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  datasetId: string;

  @Column('jsonb')
  rawData: any;

  @Column('jsonb')
  normalizedData: any;

  @ManyToOne(() => Dataset, dataset => dataset.rows)
  @JoinColumn({ name: 'datasetId' })
  dataset: Dataset;

  @OneToMany(() => ComparisonResult, result => result.baseRow)
  baseResults: ComparisonResult[];

  @OneToMany(() => ComparisonResult, result => result.targetRow)
  targetResults: ComparisonResult[];
}