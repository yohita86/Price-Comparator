import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Company } from '../entities/company.entity';
import { User } from '../entities/user.entity';
import { UserCompany } from '../entities/user-company.entity';
import { FileUpload } from '../entities/file-upload.entity';
import { Dataset } from '../entities/dataset.entity';
import { DatasetColumn } from '../entities/dataset-column.entity';
import { DatasetRow } from '../entities/dataset-row.entity';
import { NormalizationRule } from '../entities/normalization-rule.entity';
import { Comparison } from '../entities/comparison.entity';
import { ComparisonResult } from '../entities/comparison-result.entity';

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'sqlite',
  database: process.env.DB_NAME || 'price_comparator.db',
  entities: [
    Company,
    User,
    UserCompany,
    FileUpload,
    Dataset,
    DatasetColumn,
    DatasetRow,
    NormalizationRule,
    Comparison,
    ComparisonResult,
  ],
  synchronize: true, // para desarrollo; en producción usar migraciones
  logging: process.env.TYPEORM_LOGGING === 'true',
};
