import { DatasetsService } from './datasets.service';
export declare class DatasetsController {
    private readonly datasetsService;
    constructor(datasetsService: DatasetsService);
    list(user: any): Promise<import("../../entities/dataset.entity").Dataset[]>;
    create(user: any, body: {
        name: string;
        fileUploadId: string;
    }): Promise<import("../../entities/dataset.entity").Dataset>;
    parse(user: any, id: string): Promise<{
        dataset: import("../../entities/dataset.entity").Dataset;
        rows: number;
        columns: number;
    }>;
}
