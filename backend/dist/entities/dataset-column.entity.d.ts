import { Dataset } from './dataset.entity';
export declare enum MappedField {
    CODE = "CODE",
    DESCRIPTION = "DESCRIPTION",
    PRICE = "PRICE",
    BRAND = "BRAND",
    CUSTOM = "CUSTOM"
}
export declare class DatasetColumn {
    id: string;
    datasetId: string;
    originalName: string;
    mappedField?: MappedField;
    dataset: Dataset;
}
