import { UserCompany } from './user-company.entity';
import { FileUpload } from './file-upload.entity';
import { Dataset } from './dataset.entity';
import { NormalizationRule } from './normalization-rule.entity';
import { Comparison } from './comparison.entity';
export declare class Company {
    id: string;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    userCompanies: UserCompany[];
    fileUploads: FileUpload[];
    datasets: Dataset[];
    normalizationRules: NormalizationRule[];
    comparisons: Comparison[];
}
