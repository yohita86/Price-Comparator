"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComparisonsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const comparison_entity_1 = require("../../entities/comparison.entity");
const comparison_result_entity_1 = require("../../entities/comparison-result.entity");
const dataset_entity_1 = require("../../entities/dataset.entity");
const dataset_row_entity_1 = require("../../entities/dataset-row.entity");
const comparisons_service_1 = require("./comparisons.service");
const comparisons_controller_1 = require("./comparisons.controller");
let ComparisonsModule = class ComparisonsModule {
};
exports.ComparisonsModule = ComparisonsModule;
exports.ComparisonsModule = ComparisonsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([comparison_entity_1.Comparison, comparison_result_entity_1.ComparisonResult, dataset_entity_1.Dataset, dataset_row_entity_1.DatasetRow]),
        ],
        providers: [comparisons_service_1.ComparisonsService],
        controllers: [comparisons_controller_1.ComparisonsController],
    })
], ComparisonsModule);
//# sourceMappingURL=comparisons.module.js.map