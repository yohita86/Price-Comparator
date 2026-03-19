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
exports.DatasetRow = void 0;
const typeorm_1 = require("typeorm");
const dataset_entity_1 = require("./dataset.entity");
const comparison_result_entity_1 = require("./comparison-result.entity");
let DatasetRow = class DatasetRow {
    id;
    datasetId;
    rawData;
    normalizedData;
    dataset;
    baseResults;
    targetResults;
};
exports.DatasetRow = DatasetRow;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], DatasetRow.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)('uuid'),
    __metadata("design:type", String)
], DatasetRow.prototype, "datasetId", void 0);
__decorate([
    (0, typeorm_1.Column)('jsonb'),
    __metadata("design:type", Object)
], DatasetRow.prototype, "rawData", void 0);
__decorate([
    (0, typeorm_1.Column)('jsonb'),
    __metadata("design:type", Object)
], DatasetRow.prototype, "normalizedData", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dataset_entity_1.Dataset, dataset => dataset.rows),
    (0, typeorm_1.JoinColumn)({ name: 'datasetId' }),
    __metadata("design:type", dataset_entity_1.Dataset)
], DatasetRow.prototype, "dataset", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => comparison_result_entity_1.ComparisonResult, result => result.baseRow),
    __metadata("design:type", Array)
], DatasetRow.prototype, "baseResults", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => comparison_result_entity_1.ComparisonResult, result => result.targetRow),
    __metadata("design:type", Array)
], DatasetRow.prototype, "targetResults", void 0);
exports.DatasetRow = DatasetRow = __decorate([
    (0, typeorm_1.Entity)()
], DatasetRow);
//# sourceMappingURL=dataset-row.entity.js.map