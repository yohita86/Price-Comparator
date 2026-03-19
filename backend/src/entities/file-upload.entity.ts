import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { Company } from './company.entity';
import { Dataset } from './dataset.entity';

export enum FileType {
  PDF = 'PDF',
  EXCEL = 'EXCEL',
}

export enum FileStatus {
  UPLOADED = 'UPLOADED',
  PARSED = 'PARSED',
  ERROR = 'ERROR',
}

@Entity()
export class FileUpload {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('uuid')
  companyId: string;

  @Column()
  originalName: string;

  @Column({ nullable: true })
  path: string;

  @Column({
    type: 'enum',
    enum: FileType,
  })
  type: FileType;

  @Column({
    type: 'enum',
    enum: FileStatus,
    default: FileStatus.UPLOADED,
  })
  status: FileStatus;

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Company, company => company.fileUploads)
  @JoinColumn({ name: 'companyId' })
  company: Company;

  @OneToMany(() => Dataset, dataset => dataset.fileUpload)
  datasets: Dataset[];
}