import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Comparison, MatchType } from '../../entities/comparison.entity';
import { ComparisonResult } from '../../entities/comparison-result.entity';
import { Dataset } from '../../entities/dataset.entity';
import { DatasetRow } from '../../entities/dataset-row.entity';
import { compareRows } from '../../services/compare.service';

@Injectable()
export class ComparisonsService {
  constructor(
    @InjectRepository(Comparison)
    private readonly comparisonRepository: Repository<Comparison>,
    @InjectRepository(ComparisonResult)
    private readonly resultRepository: Repository<ComparisonResult>,
    @InjectRepository(Dataset)
    private readonly datasetRepository: Repository<Dataset>,
    @InjectRepository(DatasetRow)
    private readonly rowRepository: Repository<DatasetRow>,
  ) {}

  async create(
    companyId: string,
    baseDatasetId: string,
    targetDatasetId: string,
    threshold = 0.8,
  ) {
    const baseDataset = await this.datasetRepository.findOne({ where: { id: baseDatasetId, companyId } });
    const targetDataset = await this.datasetRepository.findOne({ where: { id: targetDatasetId, companyId } });
    if (!baseDataset || !targetDataset) throw new NotFoundException('Dataset no encontrado');

    const baseRows = await this.rowRepository.find({ where: { datasetId: baseDatasetId } });
    const targetRows = await this.rowRepository.find({ where: { datasetId: targetDatasetId } });

    const matches = compareRows(baseRows.map((r) => r.normalizedData), targetRows.map((r) => r.normalizedData), threshold);

    const comparison = this.comparisonRepository.create({
      companyId,
      baseDatasetId,
      targetDatasetId,
    });
    await this.comparisonRepository.save(comparison);

    const resultEntities = matches.map((m) => {
      const baseRow = baseRows.find((r) => normalizeRowForMatch(r.normalizedData) === normalizeRowForMatch(m.base));
      const targetRow = m.target
        ? targetRows.find((r) => normalizeRowForMatch(r.normalizedData) === normalizeRowForMatch(m.target))
        : null;

      return this.resultRepository.create({
        comparisonId: comparison.id,
        baseRowId: baseRow?.id,
        targetRowId: targetRow?.id,
        matchType: m.matchType,
        score: m.score,
      });
    });

    await this.resultRepository.save(resultEntities);
    return { comparison, results: resultEntities };
  }

  async getById(companyId: string, id: string) {
    const comparison = await this.comparisonRepository.findOne({ where: { id, companyId } });
    if (!comparison) throw new NotFoundException('Comparison not found');
    return comparison;
  }

  async getResults(companyId: string, comparisonId: string) {
    await this.getById(companyId, comparisonId);
    return this.resultRepository.find({ where: { comparisonId } });
  }
}

function normalizeRowForMatch(row: any): string {
  if (!row) return '';
  if (typeof row === 'string') return row.trim();
  if (typeof row === 'object') return Object.values(row).join(' ');
  return String(row);
}
