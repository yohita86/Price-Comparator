import { Company } from './company.entity';
import { Dataset } from './dataset.entity';
import { ComparisonResult } from './comparison-result.entity';
export declare enum MatchType {
    EXACT = "EXACT",
    FUZZY = "FUZZY",
    NONE = "NONE"
}
export declare class Comparison {
    id: string;
    companyId: string;
    baseDatasetId: string;
    targetDatasetId: string;
    createdAt: Date;
    company: Company;
    baseDataset: Dataset;
    targetDataset: Dataset;
    results: ComparisonResult[];
}
