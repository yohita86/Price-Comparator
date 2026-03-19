"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatasetsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const dataset_entity_1 = require("../../entities/dataset.entity");
const dataset_row_entity_1 = require("../../entities/dataset-row.entity");
const dataset_column_entity_1 = require("../../entities/dataset-column.entity");
const file_upload_entity_1 = require("../../entities/file-upload.entity");
const parse_service_1 = require("../../services/parse.service");
let DatasetsService = class DatasetsService {
    datasetRepository;
    rowRepository;
    columnRepository;
    fileUploadRepository;
    constructor(datasetRepository, rowRepository, columnRepository, fileUploadRepository) {
        this.datasetRepository = datasetRepository;
        this.rowRepository = rowRepository;
        this.columnRepository = columnRepository;
        this.fileUploadRepository = fileUploadRepository;
    }
    async create(companyId, fileUploadId, name) {
        const file = await this.fileUploadRepository.findOne({ where: { id: fileUploadId, companyId } });
        if (!file)
            throw new common_1.NotFoundException('Archivo no encontrado');
        const dataset = this.datasetRepository.create({
            companyId,
            fileUploadId,
            name,
        });
        return this.datasetRepository.save(dataset);
    }
    async getById(companyId, id) {
        const dataset = await this.datasetRepository.findOne({ where: { id, companyId } });
        if (!dataset)
            throw new common_1.NotFoundException('Dataset no encontrado');
        return dataset;
    }
    async listByCompany(companyId) {
        return this.datasetRepository.find({ where: { companyId } });
    }
    async parseDataset(companyId, datasetId) {
        const dataset = await this.getById(companyId, datasetId);
        const file = await this.fileUploadRepository.findOne({ where: { id: dataset.fileUploadId, companyId } });
        if (!file)
            throw new common_1.NotFoundException('Archivo asociado no encontrado');
        const filePath = file.path;
        if (!filePath)
            throw new common_1.InternalServerErrorException('Ruta de archivo no disponible');
        let parsedRows = [];
        if (file.type === file_upload_entity_1.FileType.PDF) {
            parsedRows = await (0, parse_service_1.parsePdfFile)(filePath);
        }
        else if (file.type === file_upload_entity_1.FileType.EXCEL) {
            parsedRows = await (0, parse_service_1.parseExcelFile)(filePath);
        }
        else {
            parsedRows = await (0, parse_service_1.parseDocxFile)(filePath);
        }
        const columns = new Set();
        parsedRows.forEach((row) => {
            Object.keys(row).forEach((k) => columns.add(k));
        });
        await this.columnRepository.delete({ datasetId: dataset.id });
        const columnEntities = Array.from(columns).map((col) => this.columnRepository.create({
            datasetId: dataset.id,
            originalName: col,
        }));
        await this.columnRepository.save(columnEntities);
        await this.rowRepository.delete({ datasetId: dataset.id });
        const rowEntities = parsedRows.map((row) => this.rowRepository.create({
            datasetId: dataset.id,
            rawData: row,
            normalizedData: (0, parse_service_1.normalizeRow)(row),
        }));
        await this.rowRepository.save(rowEntities);
        await this.fileUploadRepository.save({ ...file, status: file_upload_entity_1.FileStatus.PARSED });
        return {
            dataset,
            rows: rowEntities.length,
            columns: columnEntities.length,
        };
    }
};
exports.DatasetsService = DatasetsService;
exports.DatasetsService = DatasetsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(dataset_entity_1.Dataset)),
    __param(1, (0, typeorm_1.InjectRepository)(dataset_row_entity_1.DatasetRow)),
    __param(2, (0, typeorm_1.InjectRepository)(dataset_column_entity_1.DatasetColumn)),
    __param(3, (0, typeorm_1.InjectRepository)(file_upload_entity_1.FileUpload)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], DatasetsService);
//# sourceMappingURL=datasets.service.js.map