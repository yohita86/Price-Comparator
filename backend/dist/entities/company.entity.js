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
exports.Company = void 0;
const typeorm_1 = require("typeorm");
const user_company_entity_1 = require("./user-company.entity");
const file_upload_entity_1 = require("./file-upload.entity");
const dataset_entity_1 = require("./dataset.entity");
const normalization_rule_entity_1 = require("./normalization-rule.entity");
const comparison_entity_1 = require("./comparison.entity");
let Company = class Company {
    id;
    name;
    createdAt;
    updatedAt;
    userCompanies;
    fileUploads;
    datasets;
    normalizationRules;
    comparisons;
};
exports.Company = Company;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], Company.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], Company.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)(),
    __metadata("design:type", Date)
], Company.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)(),
    __metadata("design:type", Date)
], Company.prototype, "updatedAt", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => user_company_entity_1.UserCompany, userCompany => userCompany.company),
    __metadata("design:type", Array)
], Company.prototype, "userCompanies", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => file_upload_entity_1.FileUpload, fileUpload => fileUpload.company),
    __metadata("design:type", Array)
], Company.prototype, "fileUploads", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => dataset_entity_1.Dataset, dataset => dataset.company),
    __metadata("design:type", Array)
], Company.prototype, "datasets", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => normalization_rule_entity_1.NormalizationRule, rule => rule.company),
    __metadata("design:type", Array)
], Company.prototype, "normalizationRules", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => comparison_entity_1.Comparison, comparison => comparison.company),
    __metadata("design:type", Array)
], Company.prototype, "comparisons", void 0);
exports.Company = Company = __decorate([
    (0, typeorm_1.Entity)()
], Company);
//# sourceMappingURL=company.entity.js.map