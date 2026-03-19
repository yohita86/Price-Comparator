import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Comparison } from '../../entities/comparison.entity';
import { ComparisonResult } from '../../entities/comparison-result.entity';
import { Dataset } from '../../entities/dataset.entity';
import { DatasetRow } from '../../entities/dataset-row.entity';

import { ComparisonsService } from './comparisons.service';
import { ComparisonsController } from './comparisons.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Comparison, ComparisonResult, Dataset, DatasetRow]),
  ],
  providers: [ComparisonsService],
  controllers: [ComparisonsController],
})
export class ComparisonsModule {}
