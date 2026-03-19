"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeOrmConfig = void 0;
const company_entity_1 = require("../entities/company.entity");
const user_entity_1 = require("../entities/user.entity");
const user_company_entity_1 = require("../entities/user-company.entity");
const file_upload_entity_1 = require("../entities/file-upload.entity");
const dataset_entity_1 = require("../entities/dataset.entity");
const dataset_column_entity_1 = require("../entities/dataset-column.entity");
const dataset_row_entity_1 = require("../entities/dataset-row.entity");
const normalization_rule_entity_1 = require("../entities/normalization-rule.entity");
const comparison_entity_1 = require("../entities/comparison.entity");
const comparison_result_entity_1 = require("../entities/comparison-result.entity");
exports.typeOrmConfig = {
    type: 'sqlite',
    database: process.env.DB_NAME || 'price_comparator.db',
    entities: [
        company_entity_1.Company,
        user_entity_1.User,
        user_company_entity_1.UserCompany,
        file_upload_entity_1.FileUpload,
        dataset_entity_1.Dataset,
        dataset_column_entity_1.DatasetColumn,
        dataset_row_entity_1.DatasetRow,
        normalization_rule_entity_1.NormalizationRule,
        comparison_entity_1.Comparison,
        comparison_result_entity_1.ComparisonResult,
    ],
    synchronize: true,
    logging: process.env.TYPEORM_LOGGING === 'true',
};
//# sourceMappingURL=typeorm.config.js.map