import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Dataset } from '../../entities/dataset.entity';
import { DatasetRow } from '../../entities/dataset-row.entity';
import { DatasetColumn } from '../../entities/dataset-column.entity';
import { FileUpload } from '../../entities/file-upload.entity';

import { DatasetsService } from './datasets.service';
import { DatasetsController } from './datasets.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Dataset, DatasetRow, DatasetColumn, FileUpload]),
  ],
  providers: [DatasetsService],
  controllers: [DatasetsController],
  exports: [DatasetsService],
})
export class DatasetsModule {}
