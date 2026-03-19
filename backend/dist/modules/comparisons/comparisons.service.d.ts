import { Repository } from 'typeorm';
import { Comparison } from '../../entities/comparison.entity';
import { ComparisonResult } from '../../entities/comparison-result.entity';
import { Dataset } from '../../entities/dataset.entity';
import { DatasetRow } from '../../entities/dataset-row.entity';
export declare class ComparisonsService {
    private readonly comparisonRepository;
    private readonly resultRepository;
    private readonly datasetRepository;
    private readonly rowRepository;
    constructor(comparisonRepository: Repository<Comparison>, resultRepository: Repository<ComparisonResult>, datasetRepository: Repository<Dataset>, rowRepository: Repository<DatasetRow>);
    create(companyId: string, baseDatasetId: string, targetDatasetId: string, threshold?: number): Promise<{
        comparison: Comparison;
        results: ComparisonResult[];
    }>;
    getById(companyId: string, id: string): Promise<Comparison>;
    getResults(companyId: string, comparisonId: string): Promise<ComparisonResult[]>;
}
