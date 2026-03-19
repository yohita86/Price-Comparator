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
exports.Comparison = exports.MatchType = void 0;
const typeorm_1 = require("typeorm");
const company_entity_1 = require("./company.entity");
const dataset_entity_1 = require("./dataset.entity");
const comparison_result_entity_1 = require("./comparison-result.entity");
var MatchType;
(function (MatchType) {
    MatchType["EXACT"] = "EXACT";
    MatchType["FUZZY"] = "FUZZY";
    MatchType["NONE"] = "NONE";
})(MatchType || (exports.MatchType = MatchType = {}));
let Comparison = class Comparison {
    id;
    companyId;
    baseDatasetId;
    targetDatasetId;
    createdAt;
    company;
    baseDataset;
    targetDataset;
    results;
};
exports.Comparison = Comparison;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Comparison.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)('uuid'),
    __metadata("design:type", String)
], Comparison.prototype, "companyId", void 0);
__decorate([
    (0, typeorm_1.Column)('uuid'),
    __metadata("design:type", String)
], Comparison.prototype, "baseDatasetId", void 0);
__decorate([
    (0, typeorm_1.Column)('uuid'),
    __metadata("design:type", String)
], Comparison.prototype, "targetDatasetId", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Comparison.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => company_entity_1.Company, company => company.comparisons),
    (0, typeorm_1.JoinColumn)({ name: 'companyId' }),
    __metadata("design:type", company_entity_1.Company)
], Comparison.prototype, "company", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dataset_entity_1.Dataset, dataset => dataset.baseComparisons),
    (0, typeorm_1.JoinColumn)({ name: 'baseDatasetId' }),
    __metadata("design:type", dataset_entity_1.Dataset)
], Comparison.prototype, "baseDataset", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dataset_entity_1.Dataset, dataset => dataset.targetComparisons),
    (0, typeorm_1.JoinColumn)({ name: 'targetDatasetId' }),
    __metadata("design:type", dataset_entity_1.Dataset)
], Comparison.prototype, "targetDataset", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => comparison_result_entity_1.ComparisonResult, result => result.comparison),
    __metadata("design:type", Array)
], Comparison.prototype, "results", void 0);
exports.Comparison = Comparison = __decorate([
    (0, typeorm_1.Entity)()
], Comparison);
//# sourceMappingURL=comparison.entity.js.map