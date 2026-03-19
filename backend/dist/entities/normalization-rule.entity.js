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
exports.NormalizationRule = exports.RuleType = void 0;
const typeorm_1 = require("typeorm");
const company_entity_1 = require("./company.entity");
var RuleType;
(function (RuleType) {
    RuleType["LOWERCASE"] = "LOWERCASE";
    RuleType["REMOVE_ACCENTS"] = "REMOVE_ACCENTS";
    RuleType["REGEX"] = "REGEX";
    RuleType["MAP_EQUIVALENCE"] = "MAP_EQUIVALENCE";
})(RuleType || (exports.RuleType = RuleType = {}));
let NormalizationRule = class NormalizationRule {
    id;
    companyId;
    field;
    type;
    config;
    company;
};
exports.NormalizationRule = NormalizationRule;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], NormalizationRule.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)('uuid'),
    __metadata("design:type", String)
], NormalizationRule.prototype, "companyId", void 0);
__decorate([
    (0, typeorm_1.Column)(),
    __metadata("design:type", String)
], NormalizationRule.prototype, "field", void 0);
__decorate([
    (0, typeorm_1.Column)({
        type: 'enum',
        enum: RuleType,
    }),
    __metadata("design:type", String)
], NormalizationRule.prototype, "type", void 0);
__decorate([
    (0, typeorm_1.Column)('jsonb'),
    __metadata("design:type", Object)
], NormalizationRule.prototype, "config", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => company_entity_1.Company, company => company.normalizationRules),
    (0, typeorm_1.JoinColumn)({ name: 'companyId' }),
    __metadata("design:type", company_entity_1.Company)
], NormalizationRule.prototype, "company", void 0);
exports.NormalizationRule = NormalizationRule = __decorate([
    (0, typeorm_1.Entity)()
], NormalizationRule);
//# sourceMappingURL=normalization-rule.entity.js.map