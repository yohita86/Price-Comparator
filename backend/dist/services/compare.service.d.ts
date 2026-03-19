import { ParsedRow } from './parse.service';
export declare enum MatchType {
    EXACT = "EXACT",
    FUZZY = "FUZZY",
    NONE = "NONE"
}
export interface ComparisonMatch {
    base: ParsedRow;
    target: ParsedRow | null;
    matchType: MatchType;
    score: number;
}
export declare function compareRows(baseRows: ParsedRow[], targetRows: ParsedRow[], threshold?: number): ComparisonMatch[];
