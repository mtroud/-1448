import { ServiceRecord } from '../types';
import { parseCSVInput } from './dataHelper';

/**
 * Parses Google Sheets URL or ID into a fetchable CSV export URL
 */
export function getGoogleSheetCsvUrl(inputUrlOrId: string): string {
  const trimmed = inputUrlOrId.trim();

  // If it's already a direct CSV published URL
  if (trimmed.includes('pub?output=csv') || trimmed.includes('/export?format=csv')) {
    return trimmed;
  }

  // Extract Sheet ID from standard Google Sheets URLs
  // Pattern: https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit...
  const match = trimmed.match(/\/d\/([a-zA-Z0-9-_]+)/);
  if (match && match[1]) {
    const sheetId = match[1];
    return `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv`;
  }

  // If user entered raw Sheet ID e.g. "1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) {
    return `https://docs.google.com/spreadsheets/d/${trimmed}/gviz/tq?tqx=out:csv`;
  }

  return trimmed;
}

/**
 * Fetches Google Sheet CSV content and parses into ServiceRecord array
 */
export async function fetchGoogleSheetData(sheetUrlOrId: string): Promise<ServiceRecord[]> {
  const csvUrl = getGoogleSheetCsvUrl(sheetUrlOrId);
  if (!csvUrl) {
    throw new Error('رابط جدول بيانات جوجل غير صالح');
  }

  const response = await fetch(csvUrl);
  if (!response.ok) {
    throw new Error(`تعذر الاتصال بجدول بيانات جوجل (${response.status}). يرجى التأكد من نشر الجدول للعموم (Public / Anyone with the link).`);
  }

  const csvText = await response.text();
  const records = parseCSVInput(csvText);
  if (records.length === 0) {
    throw new Error('لم يتم العثور على سجلات صالحة في جدول البيانات. يرجى التأكد من مطابقة أسماء الأعمدة.');
  }

  return records;
}
