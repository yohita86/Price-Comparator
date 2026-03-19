export type ParsedRow = Record<string, any>;
export declare function parsePdfFile(filePath: string): Promise<ParsedRow[]>;
export declare function parseDocxFile(filePath: string): Promise<ParsedRow[]>;
export declare function parseExcelFile(filePath: string): Promise<ParsedRow[]>;
export declare function normalizeRow(row: ParsedRow): ParsedRow;
export declare function normalizeForMatch(row: ParsedRow): string;
