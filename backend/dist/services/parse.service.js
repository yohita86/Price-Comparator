"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsePdfFile = parsePdfFile;
exports.parseDocxFile = parseDocxFile;
exports.parseExcelFile = parseExcelFile;
exports.normalizeRow = normalizeRow;
exports.normalizeForMatch = normalizeForMatch;
const fs_1 = __importDefault(require("fs"));
const pdf_parse_1 = __importDefault(require("pdf-parse"));
const mammoth_1 = __importDefault(require("mammoth"));
const xlsx_1 = require("xlsx");
function normalizeString(value) {
    if (value === null || value === undefined)
        return '';
    const str = String(value).trim();
    const normalized = str
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .toLowerCase();
    return normalized;
}
function parsePrice(value) {
    if (value === null || value === undefined)
        return null;
    const raw = String(value).trim();
    const cleaned = raw.replace(/[^\d,\.\-]/g, '');
    if (!cleaned)
        return null;
    const hasComma = cleaned.includes(',');
    const hasDot = cleaned.includes('.');
    let normalized = cleaned;
    if (hasComma && hasDot) {
        if (normalized.lastIndexOf(',') > normalized.lastIndexOf('.')) {
            normalized = normalized.replace(/\./g, '').replace(',', '.');
        }
        else {
            normalized = normalized.replace(/,/g, '');
        }
    }
    else if (hasComma && !hasDot) {
        normalized = normalized.replace(',', '.');
    }
    else if (hasDot && !hasComma) {
        const parts = normalized.split('.');
        if (parts.length > 2) {
            normalized = parts.join('');
        }
    }
    const num = parseFloat(normalized);
    return Number.isFinite(num) && num > 0 ? num : null;
}
function parseTextToRows(text) {
    const lines = text
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => l.length > 0);
    const rows = [];
    for (const line of lines) {
        const parts = line.split(/\s{2,}|\t/).map((p) => p.trim()).filter(Boolean);
        if (parts.length < 2)
            continue;
        const last = parts[parts.length - 1];
        const price = parsePrice(last);
        const name = parts.slice(0, parts.length - 1).join(' ');
        rows.push({
            raw: line,
            name: name.trim(),
            price,
        });
    }
    return rows;
}
async function parsePdfFile(filePath) {
    const buffer = fs_1.default.readFileSync(filePath);
    const data = await pdf_parse_1.default(buffer);
    const text = (data.text || '').replace(/\r/g, '');
    return parseTextToRows(text);
}
async function parseDocxFile(filePath) {
    const buffer = fs_1.default.readFileSync(filePath);
    const { value } = await mammoth_1.default.extractRawText({ buffer });
    const text = (value || '').replace(/\r/g, '');
    return parseTextToRows(text);
}
async function parseExcelFile(filePath) {
    const workbook = (0, xlsx_1.read)(fs_1.default.readFileSync(filePath));
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const raw = xlsx_1.utils.sheet_to_json(sheet, { header: 1, defval: '' });
    if (!raw.length)
        return [];
    const headers = raw[0].map((h) => normalizeString(h));
    const rows = [];
    for (let i = 1; i < raw.length; i++) {
        const row = raw[i];
        const obj = {};
        for (let j = 0; j < headers.length; j++) {
            obj[headers[j] || `col_${j}`] = row[j];
        }
        rows.push(obj);
    }
    return rows;
}
function normalizeRow(row) {
    const normalized = {};
    for (const key of Object.keys(row)) {
        const value = row[key];
        if (typeof value === 'string') {
            normalized[key] = normalizeString(value);
        }
        else if (typeof value === 'number') {
            normalized[key] = value;
        }
        else {
            normalized[key] = normalizeString(value);
        }
    }
    return normalized;
}
function normalizeForMatch(row) {
    const values = Object.values(row).map((v) => normalizeString(v));
    return values.filter(Boolean).join(' ').trim();
}
//# sourceMappingURL=parse.service.js.map