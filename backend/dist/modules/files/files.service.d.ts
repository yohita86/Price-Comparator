import { Repository } from 'typeorm';
import { FileUpload, FileStatus, FileType } from '../../entities/file-upload.entity';
export declare class FilesService {
    private readonly fileUploadRepository;
    constructor(fileUploadRepository: Repository<FileUpload>);
    listByCompany(companyId: string): Promise<FileUpload[]>;
    create(companyId: string, originalName: string, type: FileType, path: string): Promise<FileUpload>;
    updateStatus(id: string, status: FileStatus): Promise<FileUpload>;
}
