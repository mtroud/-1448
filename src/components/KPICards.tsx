import React from 'react';
import {
  Users,
  Utensils,
  Droplet,
  Home,
  Bath,
  Wifi,
  Building2,
  TrendingUp,
  Award,
  Sparkles,
} from 'lucide-react';
import { MetricSummary, Language } from '../types';
import { getFormattedNumber } from '../utils/dataHelper';

interface KPICardsProps {
  metrics: MetricSummary;
  recordsCount: number;
  lang: Language;
}

export const KPICards: React.FC<KPICardsProps> = ({ metrics, recordsCount, lang }) => {
  const isAr = lang === 'ar';
  const isFa = lang === 'fa';
  const isEn = lang === 'en';

  const fmt = (val: number) => getFormattedNumber(val, lang);

  const totalFoodMeals = metrics.totalFoodMeals;
  const foodShare = metrics.grandTotal ? Math.round((totalFoodMeals / metrics.grandTotal) * 100) : 0;
  const waterShare = metrics.grandTotal ? Math.round((metrics.totalWaterCups / metrics.grandTotal) * 100) : 0;
  const sanitShare = metrics.grandTotal ? Math.round((metrics.totalSanitation / metrics.grandTotal) * 100) : 0;
  const housingShare = metrics.grandTotal ? Math.round((metrics.totalHousing / metrics.grandTotal) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Top Banner Highlight Card */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900 rounded-2xl p-6 text-white shadow-xl">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/30 border border-emerald-400/40 rounded-full text-xs font-semibold text-emerald-200">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {isFa
                  ? 'آمار جامع و تجمیعی خدمات'
                  : isEn
                  ? 'Cumulative Operational Statistics'
                  : 'الإحصائيات الشاملة التراكمية'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {isFa
                ? 'مجموع کل بهره‌مندان'
                : isEn
                ? 'Grand Total Beneficiaries'
                : 'المجموع الكلي النهائي للمستفيدين'}
            </h2>
            <p className="text-sm text-emerald-100/80 leading-relaxed">
              {isFa
                ? `مجموع خدمات ارائه شده طی ${fmt(recordsCount)} روز شامل تغذیه، اسکان، خدمات بهداشتی، آب و اینترنت.`
                : isEn
                ? `Total operational services across ${fmt(recordsCount)} active days including food, housing, sanitation, water, and internet.`
                : `مجموع الخدمات المقدمة عبر ${fmt(recordsCount)} يوماً تشمل التغذية، الإيواء، الخدمات الصحية، المياه والإنترنت.`}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center md:text-end shrink-0 w-full md:w-auto">
            <span className="block text-xs uppercase font-medium text-emerald-200 tracking-wider">
              {isFa ? 'مجموع کل خدمات' : isEn ? 'Grand Total Services' : 'إجمالي الخدمات المقدمة'}
            </span>
            <div className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">
              {fmt(metrics.grandTotal)}
            </div>
            <div className="mt-2 text-xs text-emerald-200 font-medium flex items-center justify-center md:justify-end gap-1">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-300" />
              <span>
                {isFa
                  ? 'به‌روزرسانی خودکار بر اساس ثبت‌ها'
                  : isEn
                  ? 'Live Syncing Record Dataset'
                  : 'محدث تلقائياً حسب السجلات'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Key Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {/* Card 1: Food & Refreshments */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-emerald-500/50 transition-all group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Utensils className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300">
              {fmt(foodShare)}%
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isFa ? 'مجموع وعده‌ها و پذیرایی' : isEn ? 'Total Meals & Refreshments' : 'إجمالي الوجبات والضيافة'}
          </p>
          <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            {fmt(metrics.totalFoodMeals)}
          </p>
          <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5 border-t border-slate-100 dark:border-slate-800 pt-2">
            <div className="flex justify-between">
              <span>{isFa ? 'صبحانه:' : isEn ? 'Breakfast:' : 'فطور:'}</span>
              <span className="font-semibold">{fmt(metrics.totalBreakfast)}</span>
            </div>
            <div className="flex justify-between">
              <span>{isFa ? 'ناهـار:' : isEn ? 'Lunch:' : 'غداء:'}</span>
              <span className="font-semibold">{fmt(metrics.totalLunch)}</span>
            </div>
            <div className="flex justify-between">
              <span>{isFa ? 'شـام:' : isEn ? 'Dinner:' : 'عشاء:'}</span>
              <span className="font-semibold">{fmt(metrics.totalDinner)}</span>
            </div>
          </div>
        </div>

        {/* Card 2: Water Cups */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-blue-500/50 transition-all group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-lg bg-blue-500/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center">
              <Droplet className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300">
              {fmt(waterShare)}%
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isFa ? 'توزیع لیوان آب' : isEn ? 'Water Cups Distributed' : 'توزيع أقداح المياه'}
          </p>
          <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            {fmt(metrics.totalWaterCups)}
          </p>
          <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
            <div className="flex justify-between">
              <span>{isFa ? 'میانگین روزانه:' : isEn ? 'Daily Avg:' : 'المتوسط اليومي:'}</span>
              <span className="font-semibold">
                {recordsCount ? fmt(Math.round(metrics.totalWaterCups / recordsCount)) : fmt(0)}
              </span>
            </div>
          </div>
        </div>

        {/* Card 3: Sanitation */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-purple-500/50 transition-all group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-lg bg-purple-500/10 dark:bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Bath className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300">
              {fmt(sanitShare)}%
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isFa ? 'سرویس‌های بهداشتی' : isEn ? 'Sanitation Beneficiaries' : 'المجاميع الصحية'}
          </p>
          <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            {fmt(metrics.totalSanitation)}
          </p>
          <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5 border-t border-slate-100 dark:border-slate-800 pt-2">
            <div className="flex justify-between">
              <span>{isFa ? 'آقایان:' : isEn ? 'Men:' : 'رجال:'}</span>
              <span className="font-semibold">{fmt(metrics.totalMenRestrooms)}</span>
            </div>
            <div className="flex justify-between">
              <span>{isFa ? 'بانوان:' : isEn ? 'Women:' : 'نساء:'}</span>
              <span className="font-semibold">{fmt(metrics.totalWomenRestrooms)}</span>
            </div>
          </div>
        </div>

        {/* Card 4: Housing & Accommodation */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-teal-500/50 transition-all group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-lg bg-teal-500/10 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Home className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300">
              {fmt(housingShare)}%
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isFa ? 'خدمات اسکان و مأوا' : isEn ? 'Housing & Sleeping' : 'خدمات السكن والإيواء'}
          </p>
          <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            {fmt(metrics.totalHousing)}
          </p>
          <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5 border-t border-slate-100 dark:border-slate-800 pt-2">
            <div className="flex justify-between">
              <span>{isFa ? 'اسکان اصلی:' : isEn ? 'Main Housing:' : 'سكن رئيسي:'}</span>
              <span className="font-semibold">{fmt(metrics.totalHousing - metrics.totalSecondFloor)}</span>
            </div>
            <div className="flex justify-between">
              <span>{isFa ? 'طبقه دوم:' : isEn ? '2nd Floor:' : 'الطابق الثاني:'}</span>
              <span className="font-semibold">{fmt(metrics.totalSecondFloor)}</span>
            </div>
          </div>
        </div>

        {/* Card 5: Departments */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-rose-500/50 transition-all group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-lg bg-rose-500/10 dark:bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300">
              {isFa ? 'بخش‌ها' : isEn ? 'Depts' : 'الأقسام'}
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isFa ? 'مراجعه‌کنندگان بخش‌ها' : isEn ? 'Department Visitors' : 'مستفيدو الأقسام'}
          </p>
          <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            {fmt(metrics.totalDepartments)}
          </p>
          <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
            <div className="flex justify-between">
              <span>{isFa ? 'مجموع بخش‌ها:' : isEn ? 'Hub Total:' : 'إجمالي المقرات:'}</span>
              <span className="font-semibold">{fmt(metrics.totalDepartments)}</span>
            </div>
          </div>
        </div>

        {/* Card 6: Internet */}
        <div className="bg-white dark:bg-slate-900 rounded-xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:border-sky-500/50 transition-all group">
          <div className="flex items-center justify-between mb-3">
            <div className="w-9 h-9 rounded-lg bg-sky-500/10 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Wifi className="w-5 h-5" />
            </div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-sky-50 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300">
              {isFa ? 'اینترنت' : isEn ? 'WiFi' : 'انترينت'}
            </span>
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {isFa ? 'کاربران اینترنت' : isEn ? 'Internet Users' : 'مستفيدو الإنترنت'}
          </p>
          <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
            {fmt(metrics.totalInternet)}
          </p>
          <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-2">
            <div className="flex justify-between">
              <span>{isFa ? 'شبکه رایگان:' : isEn ? 'Free Network:' : 'الخدمة المجانية:'}</span>
              <span className="font-semibold">{fmt(metrics.totalInternet)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
