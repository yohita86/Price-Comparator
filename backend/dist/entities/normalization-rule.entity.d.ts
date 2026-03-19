import { Company } from './company.entity';
export declare enum RuleType {
    LOWERCASE = "LOWERCASE",
    REMOVE_ACCENTS = "REMOVE_ACCENTS",
    REGEX = "REGEX",
    MAP_EQUIVALENCE = "MAP_EQUIVALENCE"
}
export declare class NormalizationRule {
    id: string;
    companyId: string;
    field: string;
    type: RuleType;
    config: any;
    company: Company;
}
