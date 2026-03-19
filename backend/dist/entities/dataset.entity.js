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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dataset = void 0;
const typeorm_1 = require("typeorm");
const company_entity_1 = require("./company.entity");
const file_upload_entity_1 = require("./file-upload.entity");
const dataset_column_entity_1 = require("./dataset-column.entity");
const dataset_row_entity_1 = require("./dataset-row.entity");
const comparison_entity_1 = require("./comparison.entity");
let Dataset = class Dataset {
    id;
    companyId;
    fileUploadId;
    name;
    createdAt;
    company;
    fileUpload;
    columns;
    rows;
    baseComparisons;
    targetComparisons;
};
exports.Dataset = Dataset;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Dataset.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)('uuid'),
    __metadata("design:type", String)
], Dataset.prototype, "companyId", void 0);
__decorate([
    (0, typeorm_1.Column)('uuid', { nullable: true }),
    __metadata("design:type", String)
], Dataset.prototype, "fileUploadId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Dataset.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Dataset.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => company_entity_1.Company, company => company.datasets),
    (0, typeorm_1.JoinColumn)({ name: 'companyId' }),
    __metadata("design:type", company_entity_1.Company)
], Dataset.prototype, "company", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => file_upload_entity_1.FileUpload, fileUpload => fileUpload.datasets),
    (0, typeorm_1.JoinColumn)({ name: 'fileUploadId' }),
    __metadata("design:type", file_upload_entity_1.FileUpload)
], Dataset.prototype, "fileUpload", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => dataset_column_entity_1.DatasetColumn, column => column.dataset),
    __metadata("design:type", Array)
], Dataset.prototype, "columns", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => dataset_row_entity_1.DatasetRow, row => row.dataset),
    __metadata("design:type", Array)
], Dataset.prototype, "rows", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => comparison_entity_1.Comparison, comparison => comparison.baseDataset),
    __metadata("design:type", Array)
], Dataset.prototype, "baseComparisons", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => comparison_entity_1.Comparison, comparison => comparison.targetDataset),
    __metadata("design:type", Array)
], Dataset.prototype, "targetComparisons", void 0);
exports.Dataset = Dataset = __decorate([
    (0, typeorm_1.Entity)()
], Dataset);
//# sourceMappingURL=dataset.entity.js.map