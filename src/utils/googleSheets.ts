import { ServiceRecord } from '../types';
import { parseCSVInput } from './dataHelper';

export const DEFAULT_GOOGLE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/1__h0uwzXL7f9BLSB4y8waR2re9i1DPFzb4tTxQyIdWY/edit?usp=sharing';

/**
 * Parses Google Sheets URL or ID into a fetchable CSV export URL
 */
export function getGoogleSheetCsvUrl(inputUrlOrId: string): string {
  const trimmed = inputUrlOrId.trim();

  let baseUrl = trimmed;

  // Extract Sheet ID from standard Google Sheets URLs
  // Pattern: https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit...
  const match = trimmed.match(/\/d\/([a-zA-Z0-9-_]+)/);
  if (match && match[1]) {
    const sheetId = match[1];
    baseUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv`;
  } else if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) {
    baseUrl = `https://docs.google.com/spreadsheets/d/${trimmed}/gviz/tq?tqx=out:csv`;
  }

  // Append timestamp parameter to bypass browser/CDN aggressive HTTP caching on mobile devices
  const separator = baseUrl.includes('?') ? '&' : '?';
  return `${baseUrl}${separator}_t=${Date.now()}`;
}

/**
 * Fetches Google Sheet CSV content and parses into ServiceRecord array
 */
export async function fetchGoogleSheetData(sheetUrlOrId: string = DEFAULT_GOOGLE_SHEET_URL): Promise<ServiceRecord[]> {
  const csvUrl = getGoogleSheetCsvUrl(sheetUrlOrId);
  if (!csvUrl) {
    throw new Error('رابط جدول بيانات جوجل غير صالح');
  }

  const response = await fetch(csvUrl, {
    cache: 'no-store',
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
    },
  });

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
