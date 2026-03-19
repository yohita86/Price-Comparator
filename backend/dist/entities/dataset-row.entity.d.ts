import { Dataset } from './dataset.entity';
import { ComparisonResult } from './comparison-result.entity';
export declare class DatasetRow {
    id: string;
    datasetId: string;
    rawData: any;
    normalizedData: any;
    dataset: Dataset;
    baseResults: ComparisonResult[];
    targetResults: ComparisonResult[];
}
