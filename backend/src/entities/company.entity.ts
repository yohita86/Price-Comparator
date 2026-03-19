import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { UserCompany } from './user-company.entity';
import { FileUpload } from './file-upload.entity';
import { Dataset } from './dataset.entity';
import { NormalizationRule } from './normalization-rule.entity';
import { Comparison } from './comparison.entity';

@Entity()
export class Company {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => UserCompany, userCompany => userCompany.company)
  userCompanies: UserCompany[];

  @OneToMany(() => FileUpload, fileUpload => fileUpload.company)
  fileUploads: FileUpload[];

  @OneToMany(() => Dataset, dataset => dataset.company)
  datasets: Dataset[];

  @OneToMany(() => NormalizationRule, rule => rule.company)
  normalizationRules: NormalizationRule[];

  @OneToMany(() => Comparison, comparison => comparison.company)
  comparisons: Comparison[];
}