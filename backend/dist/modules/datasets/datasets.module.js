"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DatasetsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const dataset_entity_1 = require("../../entities/dataset.entity");
const dataset_row_entity_1 = require("../../entities/dataset-row.entity");
const dataset_column_entity_1 = require("../../entities/dataset-column.entity");
const file_upload_entity_1 = require("../../entities/file-upload.entity");
const datasets_service_1 = require("./datasets.service");
const datasets_controller_1 = require("./datasets.controller");
let DatasetsModule = class DatasetsModule {
};
exports.DatasetsModule = DatasetsModule;
exports.DatasetsModule = DatasetsModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forFeature([dataset_entity_1.Dataset, dataset_row_entity_1.DatasetRow, dataset_column_entity_1.DatasetColumn, file_upload_entity_1.FileUpload]),
        ],
        providers: [datasets_service_1.DatasetsService],
        controllers: [datasets_controller_1.DatasetsController],
        exports: [datasets_service_1.DatasetsService],
    })
], DatasetsModule);
//# sourceMappingURL=datasets.module.js.map