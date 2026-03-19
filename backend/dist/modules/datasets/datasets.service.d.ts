import { Repository } from 'typeorm';
import { Dataset } from '../../entities/dataset.entity';
import { DatasetRow } from '../../entities/dataset-row.entity';
import { DatasetColumn } from '../../entities/dataset-column.entity';
import { FileUpload } from '../../entities/file-upload.entity';
export declare class DatasetsService {
    private readonly datasetRepository;
    private readonly rowRepository;
    private readonly columnRepository;
    private readonly fileUploadRepository;
    constructor(datasetRepository: Repository<Dataset>, rowRepository: Repository<DatasetRow>, columnRepository: Repository<DatasetColumn>, fileUploadRepository: Repository<FileUpload>);
    create(companyId: string, fileUploadId: string, name: string): Promise<Dataset>;
    getById(companyId: string, id: string): Promise<Dataset>;
    listByCompany(companyId: string): Promise<Dataset[]>;
    parseDataset(companyId: string, datasetId: string): Promise<{
        dataset: Dataset;
        rows: number;
        columns: number;
    }>;
}
