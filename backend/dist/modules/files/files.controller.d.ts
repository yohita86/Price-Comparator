import { FilesService } from './files.service';
export declare class FilesController {
    private readonly filesService;
    constructor(filesService: FilesService);
    list(user: any): Promise<import("../../entities/file-upload.entity").FileUpload[]>;
    upload(file: any, user: any): Promise<import("../../entities/file-upload.entity").FileUpload>;
}
