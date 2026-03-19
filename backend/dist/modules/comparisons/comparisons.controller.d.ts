import { ComparisonsService } from './comparisons.service';
export declare class ComparisonsController {
    private readonly comparisonsService;
    constructor(comparisonsService: ComparisonsService);
    create(user: any, body: {
        baseDatasetId: string;
        targetDatasetId: string;
        threshold?: number;
    }): Promise<{
        comparison: import("../../entities/comparison.entity").Comparison;
        results: import("../../entities/comparison-result.entity").ComparisonResult[];
    }>;
    get(user: any, id: string): Promise<import("../../entities/comparison.entity").Comparison>;
    results(user: any, id: string): Promise<import("../../entities/comparison-result.entity").ComparisonResult[]>;
}
