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
exports.ComparisonResult = void 0;
const typeorm_1 = require("typeorm");
const comparison_entity_1 = require("./comparison.entity");
const dataset_row_entity_1 = require("./dataset-row.entity");
let ComparisonResult = class ComparisonResult {
    id;
    comparisonId;
    baseRowId;
    targetRowId;
    matchType;
    score;
    comparison;
    baseRow;
    targetRow;
};
exports.ComparisonResult = ComparisonResult;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], ComparisonResult.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)('uuid'),
    __metadata("design:type", String)
], ComparisonResult.prototype, "comparisonId", void 0);
__decorate([
    (0, typeorm_1.Column)('uuid', { nullable: true }),
    __metadata("design:type", String)
], ComparisonResult.prototype, "baseRowId", void 0);
__decorate([
    (0, typeorm_1.Column)('uuid', { nullable: true }),
    __metadata("design:type", String)
], ComparisonResult.prototype, "targetRowId", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: comparison_entity_1.MatchType,
    }),
    __metadata("design:type", String)
], ComparisonResult.prototype, "matchType", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 3, scale: 2, default: 0 }),
    __metadata("design:type", Number)
], ComparisonResult.prototype, "score", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => comparison_entity_1.Comparison, comparison => comparison.results),
    (0, typeorm_1.JoinColumn)({ name: 'comparisonId' }),
    __metadata("design:type", comparison_entity_1.Comparison)
], ComparisonResult.prototype, "comparison", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dataset_row_entity_1.DatasetRow, row => row.baseResults),
    (0, typeorm_1.JoinColumn)({ name: 'baseRowId' }),
    __metadata("design:type", dataset_row_entity_1.DatasetRow)
], ComparisonResult.prototype, "baseRow", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => dataset_row_entity_1.DatasetRow, row => row.targetResults),
    (0, typeorm_1.JoinColumn)({ name: 'targetRowId' }),
    __metadata("design:type", dataset_row_entity_1.DatasetRow)
], ComparisonResult.prototype, "targetRow", void 0);
exports.ComparisonResult = ComparisonResult = __decorate([
    (0, typeorm_1.Entity)()
], ComparisonResult);
//# sourceMappingURL=comparison-result.entity.js.map