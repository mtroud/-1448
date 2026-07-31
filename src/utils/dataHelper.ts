import { ServiceRecord, MetricSummary, Language } from '../types';

export function calculateMetrics(records: ServiceRecord[]): MetricSummary {
  return records.reduce<MetricSummary>(
    (acc, curr) => {
      const depts = Number(curr.departments) || 0;
      const water = Number(curr.waterCups) || 0;
      const lunch = Number(curr.lunch) || 0;
      const dinner = Number(curr.dinner) || 0;
      const bfast = Number(curr.breakfast) || 0;
      const fruits = Number(curr.fruits) || 0;
      const iceCream = Number(curr.iceCream) || 0;
      const men = Number(curr.menRestrooms) || 0;
      const women = Number(curr.womenRestrooms) || 0;
      const floor2 = Number(curr.secondFloor) || 0;
      const house = Number(curr.housing) || 0;
      const net = Number(curr.internet) || 0;

      const foodMeals = lunch + dinner + bfast + fruits + iceCream;
      const sanitation = men + women;
      const housingTotal = house + floor2;

      // Grand total calculation for all services provided
      const rowGrandTotal = depts + water + foodMeals + sanitation + housingTotal + net;

      acc.totalDepartments += depts;
      acc.totalWaterCups += water;
      acc.totalLunch += lunch;
      acc.totalDinner += dinner;
      acc.totalBreakfast += bfast;
      acc.totalFruits += fruits;
      acc.totalIceCream += iceCream;
      acc.totalFoodMeals += foodMeals;
      acc.totalMenRestrooms += men;
      acc.totalWomenRestrooms += women;
      acc.totalSanitation += sanitation;
      acc.totalSecondFloor += floor2;
      acc.totalHousing += housingTotal;
      acc.totalInternet += net;
      acc.grandTotal += rowGrandTotal;

      return acc;
    },
    {
      totalDepartments: 0,
      totalWaterCups: 0,
      totalLunch: 0,
      totalDinner: 0,
      totalBreakfast: 0,
      totalFruits: 0,
      totalIceCream: 0,
      totalFoodMeals: 0,
      totalMenRestrooms: 0,
      totalWomenRestrooms: 0,
      totalSanitation: 0,
      totalSecondFloor: 0,
      totalHousing: 0,
      totalInternet: 0,
      grandTotal: 0,
    }
  );
}

export function formatNumber(num: number): string {
  if (isNaN(num)) return '0';
  return new Intl.NumberFormat('ar-EG').format(num);
}

export function formatNumberEn(num: number): string {
  if (isNaN(num)) return '0';
  return new Intl.NumberFormat('en-US').format(num);
}

export function formatNumberFa(num: number): string {
  if (isNaN(num)) return '0';
  return new Intl.NumberFormat('fa-IR').format(num);
}

export function getFormattedNumber(num: number, lang: Language): string {
  if (lang === 'fa') return formatNumberFa(num);
  if (lang === 'en') return formatNumberEn(num);
  return formatNumber(num);
}

// Convert dataset to CSV string matching the Arabic column headers format
export function exportToCSV(records: ServiceRecord[]): string {
  const headers = [
    'صفر / اليوم',
    'الاقسام',
    'قدح ماء',
    'الفطور',
    'غداء',
    'عشاء',
    'فواكه',
    'ايس كريم',
    'صحيات الرجال',
    'صحيات النساء',
    'سكن',
    'الطابق الثاني',
    'انترينت',
    'المجموع الكلي للمستفيدين',
    'ملاحظات',
  ];

  const rows = records.map((r) => {
    const foodTotal = r.breakfast + r.lunch + r.dinner + r.fruits + r.iceCream;
    const sanitTotal = r.menRestrooms + r.womenRestrooms;
    const housingTotal = r.housing + r.secondFloor;
    const total = r.departments + r.waterCups + foodTotal + sanitTotal + housingTotal + r.internet;

    return [
      `"${r.safarDay}"`,
      r.departments,
      r.waterCups,
      r.breakfast,
      r.lunch,
      r.dinner,
      r.fruits,
      r.iceCream,
      r.menRestrooms,
      r.womenRestrooms,
      r.housing,
      r.secondFloor,
      r.internet,
      total,
      `"${(r.notes || '').replace(/"/g, '""')}"`,
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

// Flexible CSV parser supporting Google Sheets export & custom column headers
export function parseCSVInput(csvText: string): ServiceRecord[] {
  const lines = csvText.trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  // Split line into cells considering quotes
  const parseLine = (line: string): string[] => {
    const result: string[] = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === ',' && !inQuotes) {
        result.push(cur.replace(/^"|"$/g, '').trim());
        cur = '';
      } else {
        cur += char;
      }
    }
    result.push(cur.replace(/^"|"$/g, '').trim());
    return result;
  };

  const headerCells = parseLine(lines[0]).map((h) => h.toLowerCase());

  // Find column indices by checking headers
  const getColIndex = (keywords: string[], fallbackIdx: number): number => {
    for (let i = 0; i < headerCells.length; i++) {
      if (keywords.some((kw) => headerCells[i].includes(kw))) {
        return i;
      }
    }
    return fallbackIdx;
  };

  const dayIdx = getColIndex(['صفر', 'يوم', 'day', 'تاريخ'], 0);
  const deptIdx = getColIndex(['اقسام', 'الأقسام', 'depts', 'department'], 1);
  const waterIdx = getColIndex(['ماء', 'قدح', 'water'], 2);
  const bfastIdx = getColIndex(['فطور', 'الفطور', 'breakfast'], 3);
  const lunchIdx = getColIndex(['غداء', 'غداء', 'lunch'], 4);
  const dinnerIdx = getColIndex(['عشاء', 'عشاء', 'dinner'], 5);
  const fruitsIdx = getColIndex(['فواكه', 'فواكة', 'fruits'], 6);
  const iceIdx = getColIndex(['ايس كريم', 'أيس كريم', 'ice'], 7);
  const menIdx = getColIndex(['صحيات الرجال', 'رجال', 'men'], 8);
  const womenIdx = getColIndex(['صحيات النساء', 'نساء', 'women'], 9);
  const houseIdx = getColIndex(['سكن', 'إيواء', 'housing'], 10);
  const floor2Idx = getColIndex(['الطابق الثاني', 'ثاني', 'floor'], 11);
  const netIdx = getColIndex(['انترينت', 'إنترنت', 'wifi', 'internet'], 12);
  const notesIdx = getColIndex(['ملاحظات', 'ملاحظة', 'notes'], 14);

  const parsedRecords: ServiceRecord[] = [];

  for (let i = 1; i < lines.length; i++) {
    const rawLine = lines[i].trim();
    if (!rawLine) continue;

    const parts = parseLine(rawLine);
    const dayVal = parts[dayIdx] || '';

    // Ignore summary/total rows or corrupted spreadsheet formula lines
    if (
      dayVal.includes('المجموع') ||
      dayVal.includes('Total') ||
      dayVal.includes('#REF!') ||
      dayVal.includes('الكلي')
    ) {
      continue;
    }

    const parseNum = (idx: number): number => {
      const val = parts[idx];
      if (!val || val.includes('#REF!')) return 0;
      const cleaned = val.replace(/[^0-9.-]/g, '');
      const num = parseInt(cleaned, 10);
      return isNaN(num) ? 0 : num;
    };

    const depts = parseNum(deptIdx);
    const water = parseNum(waterIdx);
    const bfast = parseNum(bfastIdx);
    const lunch = parseNum(lunchIdx);
    const dinner = parseNum(dinnerIdx);
    const fruits = parseNum(fruitsIdx);
    const iceCream = parseNum(iceIdx);
    const men = parseNum(menIdx);
    const women = parseNum(womenIdx);
    const house = parseNum(houseIdx);
    const floor2 = parseNum(floor2Idx);
    const net = parseNum(netIdx);

    // If all numbers are 0 and day is empty, skip empty row
    const totalRowSum = depts + water + bfast + lunch + dinner + fruits + iceCream + men + women + house + floor2 + net;
    if (totalRowSum === 0 && !dayVal) continue;

    const safarDay = dayVal || `${i + 4} صفر`;

    parsedRecords.push({
      id: `imported-${Date.now()}-${i}`,
      safarDay,
      departments: depts,
      waterCups: water,
      breakfast: bfast,
      lunch,
      dinner,
      fruits,
      iceCream,
      menRestrooms: men,
      womenRestrooms: women,
      housing: house,
      secondFloor: floor2,
      internet: net,
      notes: parts[notesIdx] || '',
    });
  }

  return parsedRecords;
}
