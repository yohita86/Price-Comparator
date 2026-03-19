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
exports.ComparisonsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const comparison_entity_1 = require("../../entities/comparison.entity");
const comparison_result_entity_1 = require("../../entities/comparison-result.entity");
const dataset_entity_1 = require("../../entities/dataset.entity");
const dataset_row_entity_1 = require("../../entities/dataset-row.entity");
const compare_service_1 = require("../../services/compare.service");
let ComparisonsService = class ComparisonsService {
    comparisonRepository;
    resultRepository;
    datasetRepository;
    rowRepository;
    constructor(comparisonRepository, resultRepository, datasetRepository, rowRepository) {
        this.comparisonRepository = comparisonRepository;
        this.resultRepository = resultRepository;
        this.datasetRepository = datasetRepository;
        this.rowRepository = rowRepository;
    }
    async create(companyId, baseDatasetId, targetDatasetId, threshold = 0.8) {
        const baseDataset = await this.datasetRepository.findOne({ where: { id: baseDatasetId, companyId } });
        const targetDataset = await this.datasetRepository.findOne({ where: { id: targetDatasetId, companyId } });
        if (!baseDataset || !targetDataset)
            throw new common_1.NotFoundException('Dataset no encontrado');
        const baseRows = await this.rowRepository.find({ where: { datasetId: baseDatasetId } });
        const targetRows = await this.rowRepository.find({ where: { datasetId: targetDatasetId } });
        const matches = (0, compare_service_1.compareRows)(baseRows.map((r) => r.normalizedData), targetRows.map((r) => r.normalizedData), threshold);
        const comparison = this.comparisonRepository.create({
            companyId,
            baseDatasetId,
            targetDatasetId,
        });
        await this.comparisonRepository.save(comparison);
        const resultEntities = matches.map((m) => {
            const baseRow = baseRows.find((r) => normalizeRowForMatch(r.normalizedData) === normalizeRowForMatch(m.base));
            const targetRow = m.target
                ? targetRows.find((r) => normalizeRowForMatch(r.normalizedData) === normalizeRowForMatch(m.target))
                : null;
            return this.resultRepository.create({
                comparisonId: comparison.id,
                baseRowId: baseRow?.id,
                targetRowId: targetRow?.id,
                matchType: m.matchType,
                score: m.score,
            });
        });
        await this.resultRepository.save(resultEntities);
        return { comparison, results: resultEntities };
    }
    async getById(companyId, id) {
        const comparison = await this.comparisonRepository.findOne({ where: { id, companyId } });
        if (!comparison)
            throw new common_1.NotFoundException('Comparison not found');
        return comparison;
    }
    async getResults(companyId, comparisonId) {
        await this.getById(companyId, comparisonId);
        return this.resultRepository.find({ where: { comparisonId } });
    }
};
exports.ComparisonsService = ComparisonsService;
exports.ComparisonsService = ComparisonsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(comparison_entity_1.Comparison)),
    __param(1, (0, typeorm_1.InjectRepository)(comparison_result_entity_1.ComparisonResult)),
    __param(2, (0, typeorm_1.InjectRepository)(dataset_entity_1.Dataset)),
    __param(3, (0, typeorm_1.InjectRepository)(dataset_row_entity_1.DatasetRow)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], ComparisonsService);
function normalizeRowForMatch(row) {
    if (!row)
        return '';
    if (typeof row === 'string')
        return row.trim();
    if (typeof row === 'object')
        return Object.values(row).join(' ');
    return String(row);
}
//# sourceMappingURL=comparisons.service.js.map