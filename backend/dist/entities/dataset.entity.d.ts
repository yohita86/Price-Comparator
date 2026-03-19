import { Company } from './company.entity';
import { FileUpload } from './file-upload.entity';
import { DatasetColumn } from './dataset-column.entity';
import { DatasetRow } from './dataset-row.entity';
import { Comparison } from './comparison.entity';
export declare class Dataset {
    id: string;
    companyId: string;
    fileUploadId: string;
    name: string;
    createdAt: Date;
    company: Company;
    fileUpload: FileUpload;
    columns: DatasetColumn[];
    rows: DatasetRow[];
    baseComparisons: Comparison[];
    targetComparisons: Comparison[];
}
