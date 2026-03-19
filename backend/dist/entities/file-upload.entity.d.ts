import { Company } from './company.entity';
import { Dataset } from './dataset.entity';
export declare enum FileType {
    PDF = "PDF",
    EXCEL = "EXCEL"
}
export declare enum FileStatus {
    UPLOADED = "UPLOADED",
    PARSED = "PARSED",
    ERROR = "ERROR"
}
export declare class FileUpload {
    id: string;
    companyId: string;
    originalName: string;
    path: string;
    type: FileType;
    status: FileStatus;
    createdAt: Date;
    company: Company;
    datasets: Dataset[];
}
