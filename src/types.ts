export interface ServiceRecord {
  id: string;
  safarDay: string; // e.g., "5", "6", "11", "12", "20", "23" or date
  departments: number; // الاقسام
  waterCups: number; // قدح ماء
  lunch: number; // غداء
  dinner: number; // عشاء
  menRestrooms: number; // صحيات الرجال
  womenRestrooms: number; // صحيات النساء
  secondFloor: number; // الطابق الثاني
  housing: number; // سكن
  internet: number; // انترينت
  fruits: number; // فواكه
  breakfast: number; // الفطور
  iceCream: number; // ايس كريم
  notes?: string;
}

export interface MetricSummary {
  totalDepartments: number;
  totalWaterCups: number;
  totalLunch: number;
  totalDinner: number;
  totalBreakfast: number;
  totalFruits: number;
  totalIceCream: number;
  totalFoodMeals: number; // sum of lunch, dinner, breakfast, fruits, iceCream
  totalMenRestrooms: number;
  totalWomenRestrooms: number;
  totalSanitation: number; // sum of men + women
  totalSecondFloor: number;
  totalHousing: number; // sum of housing + secondFloor
  totalInternet: number;
  grandTotal: number;
}

export type ViewTab = 'dashboard' | 'table' | 'insights' | 'reports';

export type Language = 'ar' | 'en';
