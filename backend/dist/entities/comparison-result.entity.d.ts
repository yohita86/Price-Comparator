import { Comparison, MatchType } from './comparison.entity';
import { DatasetRow } from './dataset-row.entity';
export declare class ComparisonResult {
    id: string;
    comparisonId: string;
    baseRowId: string;
    targetRowId: string;
    matchType: MatchType;
    score: number;
    comparison: Comparison;
    baseRow: DatasetRow;
    targetRow: DatasetRow;
}
