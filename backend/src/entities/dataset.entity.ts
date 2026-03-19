import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Company } from './company.entity';
import { FileUpload } from './file-upload.entity';
import { DatasetColumn } from './dataset-column.entity';
import { DatasetRow } from './dataset-row.entity';
import { Comparison } from './comparison.entity';

@Entity()
export class Dataset {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  companyId: string;

  @Column('uuid', { nullable: true })
  fileUploadId: string;

  @Column()
  name: string;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Company, company => company.datasets)
  @JoinColumn({ name: 'companyId' })
  company: Company;

  @ManyToOne(() => FileUpload, fileUpload => fileUpload.datasets)
  @JoinColumn({ name: 'fileUploadId' })
  fileUpload: FileUpload;

  @OneToMany(() => DatasetColumn, column => column.dataset)
  columns: DatasetColumn[];

  @OneToMany(() => DatasetRow, row => row.dataset)
  rows: DatasetRow[];

  @OneToMany(() => Comparison, comparison => comparison.baseDataset)
  baseComparisons: Comparison[];

  @OneToMany(() => Comparison, comparison => comparison.targetDataset)
  targetComparisons: Comparison[];
}