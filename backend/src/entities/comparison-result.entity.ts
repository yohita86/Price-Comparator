import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Comparison, MatchType } from './comparison.entity';
import { DatasetRow } from './dataset-row.entity';

@Entity()
export class ComparisonResult {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  comparisonId: string;

  @Column('uuid', { nullable: true })
  baseRowId: string;

  @Column('uuid', { nullable: true })
  targetRowId: string;

  @Column({
    type: 'enum',
    enum: MatchType,
  })
  matchType: MatchType;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  score: number;

  @ManyToOne(() => Comparison, comparison => comparison.results)
  @JoinColumn({ name: 'comparisonId' })
  comparison: Comparison;

  @ManyToOne(() => DatasetRow, row => row.baseResults)
  @JoinColumn({ name: 'baseRowId' })
  baseRow: DatasetRow;

  @ManyToOne(() => DatasetRow, row => row.targetResults)
  @JoinColumn({ name: 'targetRowId' })
  targetRow: DatasetRow;
}
