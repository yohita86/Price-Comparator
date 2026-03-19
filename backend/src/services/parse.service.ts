import fs from 'fs';
import path from 'path';
import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import { read, utils } from 'xlsx';

export type ParsedRow = Record<string, any>;

function normalizeString(value: any): string {
  if (value === null || value === undefined) return '';
  const str = String(value).trim();
  const normalized = str
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();
  return normalized;
}

function parsePrice(value: any): number | null {
  if (value === null || value === undefined) return null;
  const raw = String(value).trim();
  const cleaned = raw.replace(/[^\d,\.\-]/g, '');
  if (!cleaned) return null;

  const hasComma = cleaned.includes(',');
  const hasDot = cleaned.includes('.');

  let normalized = cleaned;
  if (hasComma && hasDot) {
    if (normalized.lastIndexOf(',') > normalized.lastIndexOf('.')) {
      normalized = normalized.replace(/\./g, '').replace(',', '.');
    } else {
      normalized = normalized.replace(/,/g, '');
    }
  } else if (hasComma && !hasDot) {
    normalized = normalized.replace(',', '.');
  } else if (hasDot && !hasComma) {
    const parts = normalized.split('.');
    if (parts.length > 2) {
      normalized = parts.join('');
    }
  }

  const num = parseFloat(normalized);
  return Number.isFinite(num) && num > 0 ? num : null;
}

function parseTextToRows(text: string): ParsedRow[] {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const rows: ParsedRow[] = [];
  for (const line of lines) {
    const parts = line.split(/\s{2,}|\t/).map((p) => p.trim()).filter(Boolean);
    if (parts.length < 2) continue;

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

export async function parsePdfFile(filePath: string): Promise<ParsedRow[]> {
  const buffer = fs.readFileSync(filePath);
  const data: any = await (pdfParse as any)(buffer);
  const text = (data.text || '').replace(/\r/g, '');
  return parseTextToRows(text);
}

export async function parseDocxFile(filePath: string): Promise<ParsedRow[]> {
  const buffer = fs.readFileSync(filePath);
  const { value } = await mammoth.extractRawText({ buffer });
  const text = (value || '').replace(/\r/g, '');
  return parseTextToRows(text);
}

export async function parseExcelFile(filePath: string): Promise<ParsedRow[]> {
  const workbook = read(fs.readFileSync(filePath));
  const sheetName = workbook.SheetNames[0];
  const sheet = workbook.Sheets[sheetName];
  const raw = utils.sheet_to_json(sheet, { header: 1, defval: '' }) as any[][];

  if (!raw.length) return [];

  const headers = raw[0].map((h) => normalizeString(h));
  const rows: ParsedRow[] = [];

  for (let i = 1; i < raw.length; i++) {
    const row = raw[i];
    const obj: any = {};
    for (let j = 0; j < headers.length; j++) {
      obj[headers[j] || `col_${j}`] = row[j];
    }
    rows.push(obj);
  }

  return rows;
}

export function normalizeRow(row: ParsedRow): ParsedRow {
  const normalized: ParsedRow = {};
  for (const key of Object.keys(row)) {
    const value = row[key];
    if (typeof value === 'string') {
      normalized[key] = normalizeString(value);
    } else if (typeof value === 'number') {
      normalized[key] = value;
    } else {
      normalized[key] = normalizeString(value);
    }
  }
  return normalized;
}

export function normalizeForMatch(row: ParsedRow): string {
  const values = Object.values(row).map((v) => normalizeString(v));
  return values.filter(Boolean).join(' ').trim();
}
