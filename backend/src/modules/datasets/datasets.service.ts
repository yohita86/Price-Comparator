import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Dataset } from '../../entities/dataset.entity';
import { DatasetRow } from '../../entities/dataset-row.entity';
import { DatasetColumn } from '../../entities/dataset-column.entity';
import { FileUpload, FileType, FileStatus } from '../../entities/file-upload.entity';
import { parsePdfFile, parseDocxFile, parseExcelFile, normalizeRow } from '../../services/parse.service';

@Injectable()
export class DatasetsService {
  constructor(
    @InjectRepository(Dataset)
    private readonly datasetRepository: Repository<Dataset>,
    @InjectRepository(DatasetRow)
    private readonly rowRepository: Repository<DatasetRow>,
    @InjectRepository(DatasetColumn)
    private readonly columnRepository: Repository<DatasetColumn>,
    @InjectRepository(FileUpload)
    private readonly fileUploadRepository: Repository<FileUpload>,
  ) {}

  async create(companyId: string, fileUploadId: string, name: string) {
    const file = await this.fileUploadRepository.findOne({ where: { id: fileUploadId, companyId } });
    if (!file) throw new NotFoundException('Archivo no encontrado');

    const dataset = this.datasetRepository.create({
      companyId,
      fileUploadId,
      name,
    });

    return this.datasetRepository.save(dataset);
  }

  async getById(companyId: string, id: string) {
    const dataset = await this.datasetRepository.findOne({ where: { id, companyId } });
    if (!dataset) throw new NotFoundException('Dataset no encontrado');
    return dataset;
  }

  async listByCompany(companyId: string) {
    return this.datasetRepository.find({ where: { companyId } });
  }

  async parseDataset(companyId: string, datasetId: string) {
    const dataset = await this.getById(companyId, datasetId);
    const file = await this.fileUploadRepository.findOne({ where: { id: dataset.fileUploadId, companyId } });
    if (!file) throw new NotFoundException('Archivo asociado no encontrado');

    const filePath = file.path;
    if (!filePath) throw new InternalServerErrorException('Ruta de archivo no disponible');

    let parsedRows: any[] = [];
    if (file.type === FileType.PDF) {
      parsedRows = await parsePdfFile(filePath);
    } else if (file.type === FileType.EXCEL) {
      parsedRows = await parseExcelFile(filePath);
    } else {
      // fallback: attempt docx
      parsedRows = await parseDocxFile(filePath);
    }

    // Guardar columnas detectadas (para Excel, keys)
    const columns = new Set<string>();
    parsedRows.forEach((row) => {
      Object.keys(row).forEach((k) => columns.add(k));
    });

    await this.columnRepository.delete({ datasetId: dataset.id });
    const columnEntities = Array.from(columns).map((col) =>
      this.columnRepository.create({
        datasetId: dataset.id,
        originalName: col,
      }),
    );
    await this.columnRepository.save(columnEntities);

    // Guardar filas
    await this.rowRepository.delete({ datasetId: dataset.id });
    const rowEntities = parsedRows.map((row) =>
      this.rowRepository.create({
        datasetId: dataset.id,
        rawData: row,
        normalizedData: normalizeRow(row),
      }),
    );
    await this.rowRepository.save(rowEntities);

    // Actualizar estado de archivo
    await this.fileUploadRepository.save({ ...file, status: FileStatus.PARSED });

    return {
      dataset,
      rows: rowEntities.length,
      columns: columnEntities.length,
    };
  }
}
