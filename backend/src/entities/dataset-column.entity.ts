import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Dataset } from './dataset.entity';

export enum MappedField {
  CODE = 'CODE',
  DESCRIPTION = 'DESCRIPTION',
  PRICE = 'PRICE',
  BRAND = 'BRAND',
  CUSTOM = 'CUSTOM',
}

@Entity()
export class DatasetColumn {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  datasetId: string;

  @Column()
  originalName: string;

  @Column({
    type: 'enum',
    enum: MappedField,
    nullable: true,
  })
  mappedField?: MappedField;

  @ManyToOne(() => Dataset, dataset => dataset.columns)
  @JoinColumn({ name: 'datasetId' })
  dataset: Dataset;
}