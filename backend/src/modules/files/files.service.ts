import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FileUpload, FileStatus, FileType } from '../../entities/file-upload.entity';

@Injectable()
export class FilesService {
  constructor(
    @InjectRepository(FileUpload)
    private readonly fileUploadRepository: Repository<FileUpload>,
  ) {}

  async listByCompany(companyId: string): Promise<FileUpload[]> {
    return this.fileUploadRepository.find({ where: { companyId } });
  }

  async create(
    companyId: string,
    originalName: string,
    type: FileType,
    path: string,
  ): Promise<FileUpload> {
    const file = this.fileUploadRepository.create({
      companyId,
      originalName,
      path,
      type,
      status: FileStatus.UPLOADED,
    });
    return this.fileUploadRepository.save(file);
  }

  async updateStatus(id: string, status: FileStatus) {
    const file = await this.fileUploadRepository.findOne({ where: { id } });
    if (!file) throw new InternalServerErrorException('File not found');
    file.status = status;
    return this.fileUploadRepository.save(file);
  }
}
