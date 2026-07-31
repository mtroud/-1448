import React from 'react';
import { ServiceRecord, MetricSummary, Language } from '../types';
import { formatNumber, formatNumberEn } from '../utils/dataHelper';
import { Logo } from './Logo';
import {
  Printer,
  ShieldCheck,
  Calendar,
  Droplets,
  Utensils,
  UtensilsCrossed,
  Coffee,
  Apple,
  Bath,
  UserCheck,
  Home,
  Building2,
  Wifi,
  TrendingUp,
  Flame,
  BarChart3,
  Award,
  BadgeCheck,
  Layers,
  FileText,
  Clock,
  PieChart,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface ReportsViewProps {
  records: ServiceRecord[];
  metrics: MetricSummary;
  lang: Language;
}

export const ReportsView: React.FC<ReportsViewProps> = ({ records, metrics, lang }) => {
  const isAr = lang === 'ar';
  const fmt = isAr ? formatNumber : formatNumberEn;

  // Calculate sector percentages
  const grandTotal = metrics.grandTotal || 1;
  const waterPct = Math.round((metrics.totalWaterCups / grandTotal) * 100);
  const foodPct = Math.round((metrics.totalFoodMeals / grandTotal) * 100);
  const sanitPct = Math.round((metrics.totalSanitation / grandTotal) * 100);
  const housingPct = Math.round((metrics.totalHousing / grandTotal) * 100);
  const deptPct = Math.round((metrics.totalDepartments / grandTotal) * 100);
  const netPct = Math.round((metrics.totalInternet / grandTotal) * 100);

  // Find Peak Day
  let peakRecord = records[0];
  let peakTotal = 0;
  records.forEach((r) => {
    const foodTotal = r.breakfast + r.lunch + r.dinner + r.fruits + r.iceCream;
    const sanitTotal = r.menRestrooms + r.womenRestrooms;
    const housingTotal = r.housing + r.secondFloor;
    const total = r.departments + r.waterCups + foodTotal + sanitTotal + housingTotal + r.internet;
    if (total > peakTotal) {
      peakTotal = total;
      peakRecord = r;
    }
  });

  const avgDaily = records.length > 0 ? Math.round(metrics.grandTotal / records.length) : 0;
  const reportDate = new Date().toLocaleDateString(isAr ? 'ar-EG' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Top Printable Header & Action Toolbar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4 no-print">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <span>{isAr ? 'التقرير التكاملي الإحصائي الشامل' : 'Comprehensive Statistical Report'}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isAr
                ? 'وثيقة رسمية شاملة لكافة قطاعات ومؤشرات الخدمات الميدانية'
                : 'Official comprehensive multi-sector operational report'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>{isAr ? 'طباعة التقرير (Print PDF)' : 'Print Official PDF'}</span>
            </button>
          </div>
        </div>

        {/* Official Letterhead & Seals */}
        <div className="relative text-center space-y-4 py-6 border-b border-slate-200 dark:border-slate-800 bg-linear-to-b from-emerald-500/5 to-transparent rounded-2xl p-4">
          <div className="flex items-center justify-between px-4 sm:flex">
            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>{reportDate}</span>
            </div>
            
            <div className="mx-auto sm:mx-0 flex justify-center">
              <Logo size="lg" showSubtitle={false} />
            </div>

            <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              <BadgeCheck className="w-4 h-4" />
              <span>{isAr ? 'اعتماد رسمي' : 'Verified Official'}</span>
            </div>
          </div>

          <div className="space-y-1 text-center">
            <span className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 block">
              الأمانة العامة للعتبة الحسينية المقدسة
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {isAr ? 'مجمع سيد الشهداء (عليه السلام) الخدمي' : 'Syed Al-Shuhada Service Complex'}
            </h2>
            <p className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300">
              {isAr ? 'التقرير التكاملي الموحد مخرجات وإحصائيات الخدمات الميدانية' : 'Comprehensive Field Operations & Pilgrimage Analytics Report'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs font-medium">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-700 dark:text-slate-300">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isAr ? `إجمالي أيام التغطية: ${records.length} يوماً` : `Coverage Duration: ${records.length} Days`}</span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded-full">
              <Award className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isAr ? `إجمالي المستفيدين: ${fmt(metrics.grandTotal)} خدمة` : `Total Services: ${fmt(metrics.grandTotal)}`}</span>
            </div>
          </div>
        </div>

        {/* Highlight Executive Metric Cards (Icon Rich) */}
        <div>
          <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>{isAr ? 'المؤشرات القيادية الرئيسية (KPIs)' : 'Key Operational Executive Highlights'}</span>
          </h4>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {/* Water */}
            <div className="p-3.5 bg-blue-50/70 dark:bg-blue-950/30 rounded-2xl border border-blue-100 dark:border-blue-900/40 space-y-1.5 text-right dir-rtl">
              <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                <Droplets className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-blue-950 dark:text-blue-200 block">
                {isAr ? 'توزيع المياه' : 'Water Cups'}
              </span>
              <span className="text-lg font-black text-blue-700 dark:text-blue-400 block font-mono">
                {fmt(metrics.totalWaterCups)}
              </span>
              <span className="text-[10px] text-blue-600 dark:text-blue-400 font-semibold block">
                {waterPct}% {isAr ? 'من الحجم الكلي' : 'of total'}
              </span>
            </div>

            {/* Food Meals */}
            <div className="p-3.5 bg-amber-50/70 dark:bg-amber-950/30 rounded-2xl border border-amber-100 dark:border-amber-900/40 space-y-1.5 text-right dir-rtl">
              <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <UtensilsCrossed className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-amber-950 dark:text-amber-200 block">
                {isAr ? 'وجبات التغذية' : 'Food Meals'}
              </span>
              <span className="text-lg font-black text-amber-700 dark:text-amber-400 block font-mono">
                {fmt(metrics.totalFoodMeals)}
              </span>
              <span className="text-[10px] text-amber-600 dark:text-amber-400 font-semibold block">
                {foodPct}% {isAr ? 'من الحجم الكلي' : 'of total'}
              </span>
            </div>

            {/* Sanitation */}
            <div className="p-3.5 bg-purple-50/70 dark:bg-purple-950/30 rounded-2xl border border-purple-100 dark:border-purple-900/40 space-y-1.5 text-right dir-rtl">
              <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                <Bath className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-purple-950 dark:text-purple-200 block">
                {isAr ? 'المجاميع الصحية' : 'Sanitation'}
              </span>
              <span className="text-lg font-black text-purple-700 dark:text-purple-400 block font-mono">
                {fmt(metrics.totalSanitation)}
              </span>
              <span className="text-[10px] text-purple-600 dark:text-purple-400 font-semibold block">
                {sanitPct}% {isAr ? 'من الحجم الكلي' : 'of total'}
              </span>
            </div>

            {/* Housing */}
            <div className="p-3.5 bg-teal-50/70 dark:bg-teal-950/30 rounded-2xl border border-teal-100 dark:border-teal-900/40 space-y-1.5 text-right dir-rtl">
              <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                <Home className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-teal-950 dark:text-teal-200 block">
                {isAr ? 'الإيواء والسكن' : 'Housing'}
              </span>
              <span className="text-lg font-black text-teal-700 dark:text-teal-400 block font-mono">
                {fmt(metrics.totalHousing)}
              </span>
              <span className="text-[10px] text-teal-600 dark:text-teal-400 font-semibold block">
                {housingPct}% {isAr ? 'من الحجم الكلي' : 'of total'}
              </span>
            </div>

            {/* Departments */}
            <div className="p-3.5 bg-indigo-50/70 dark:bg-indigo-950/30 rounded-2xl border border-indigo-100 dark:border-indigo-900/40 space-y-1.5 text-right dir-rtl">
              <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Building2 className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-indigo-950 dark:text-indigo-200 block">
                {isAr ? 'خدمة الأقسام' : 'Departments'}
              </span>
              <span className="text-lg font-black text-indigo-700 dark:text-indigo-400 block font-mono">
                {fmt(metrics.totalDepartments)}
              </span>
              <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold block">
                {deptPct}% {isAr ? 'من الحجم الكلي' : 'of total'}
              </span>
            </div>

            {/* WiFi */}
            <div className="p-3.5 bg-sky-50/70 dark:bg-sky-950/30 rounded-2xl border border-sky-100 dark:border-sky-900/40 space-y-1.5 text-right dir-rtl">
              <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <Wifi className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-bold text-sky-950 dark:text-sky-200 block">
                {isAr ? 'خدمات الإنترنت' : 'WiFi Services'}
              </span>
              <span className="text-lg font-black text-sky-700 dark:text-sky-400 block font-mono">
                {fmt(metrics.totalInternet)}
              </span>
              <span className="text-[10px] text-sky-600 dark:text-sky-400 font-semibold block">
                {netPct}% {isAr ? 'من الحجم الكلي' : 'of total'}
              </span>
            </div>
          </div>
        </div>

        {/* Detailed Food & Housing breakdown cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Sub-breakdown Meals */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <Utensils className="w-4 h-4 text-amber-600" />
              <span>{isAr ? 'تفاصيل قطاع الضيافة والتغذية' : 'Hospitality & Catering Breakdown'}</span>
            </h4>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-center text-xs">
              <div className="p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <Coffee className="w-3.5 h-3.5 text-amber-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block">{isAr ? 'فطور' : 'B-fast'}</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalBreakfast)}</span>
              </div>
              <div className="p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <Utensils className="w-3.5 h-3.5 text-amber-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block">{isAr ? 'غداء' : 'Lunch'}</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalLunch)}</span>
              </div>
              <div className="p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <UtensilsCrossed className="w-3.5 h-3.5 text-amber-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block">{isAr ? 'عشاء' : 'Dinner'}</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalDinner)}</span>
              </div>
              <div className="p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <Apple className="w-3.5 h-3.5 text-emerald-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block">{isAr ? 'فواكه' : 'Fruits'}</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalFruits)}</span>
              </div>
              <div className="p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-xs mx-auto block mb-0.5">🍦</span>
                <span className="text-[10px] text-slate-500 block">{isAr ? 'آيس كريم' : 'Ice Cream'}</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalIceCream)}</span>
              </div>
            </div>
          </div>

          {/* Sub-breakdown Housing & Sanitation */}
          <div className="p-4 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-purple-600" />
              <span>{isAr ? 'تفاصيل السكن والمجاميع الصحية' : 'Sanitation & Accommodation Breakdown'}</span>
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              <div className="p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <UserCheck className="w-3.5 h-3.5 text-purple-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block">{isAr ? 'صحيات الرجال' : 'Men Sanit.'}</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalMenRestrooms)}</span>
              </div>
              <div className="p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <UserCheck className="w-3.5 h-3.5 text-rose-500 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block">{isAr ? 'صحيات النساء' : 'Women Sanit.'}</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalWomenRestrooms)}</span>
              </div>
              <div className="p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <Home className="w-3.5 h-3.5 text-teal-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block">{isAr ? 'السكن الأرضي' : 'Ground House'}</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalHousing - metrics.totalSecondFloor)}</span>
              </div>
              <div className="p-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <Layers className="w-3.5 h-3.5 text-teal-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 block">{isAr ? 'الطابق الثاني' : '2nd Floor'}</span>
                <span className="font-bold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalSecondFloor)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Operational Performance Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800/40 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-emerald-600" />
                <span>{isAr ? 'ذروة التقديم التشغيلي (أعلى يوم)' : 'Peak Operational Service Day'}</span>
              </span>
              <p className="text-xl font-black text-slate-900 dark:text-white font-mono">
                {peakRecord?.safarDay || '—'}
              </p>
            </div>
            <div className="text-right dir-rtl">
              <span className="text-xs text-slate-500 dark:text-slate-400 block">{isAr ? 'إجمالي خدمات الذروة' : 'Peak Day Total'}</span>
              <span className="text-lg font-black text-emerald-700 dark:text-emerald-400 font-mono">
                {fmt(peakTotal)}
              </span>
            </div>
          </div>

          <div className="p-4 bg-slate-100 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-slate-700 dark:text-slate-300 font-bold flex items-center gap-1.5">
                <BarChart3 className="w-4 h-4 text-teal-600" />
                <span>{isAr ? 'المعدل والوسيط اليومي' : 'Average Daily Beneficiaries'}</span>
              </span>
              <p className="text-xl font-black text-slate-900 dark:text-white font-mono">
                {fmt(avgDaily)}
              </p>
            </div>
            <div className="text-right dir-rtl">
              <span className="text-xs text-slate-500 dark:text-slate-400 block">{isAr ? 'المعدل لكل يوم' : 'Per Day Avg'}</span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                {isAr ? 'توزيع متوازن' : 'Balanced Flow'}
              </span>
            </div>
          </div>
        </div>

        {/* Full Comprehensive Table of Breakdown */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-emerald-600" />
              <span>{isAr ? 'جدول التفاصيل اليومية الكاملة لكافة الخدمات' : 'Master Daily Operational Service Breakdown'}</span>
            </h4>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs">
            <table className="w-full text-xs text-right text-slate-800 dark:text-slate-200">
              <thead className="bg-slate-100 dark:bg-slate-800/90 font-bold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3 text-right">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                      {isAr ? 'اليوم (صفر)' : 'Day'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                      {isAr ? 'الأقسام' : 'Depts'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Droplets className="w-3.5 h-3.5 text-blue-600" />
                      {isAr ? 'الماء' : 'Water'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Utensils className="w-3.5 h-3.5 text-amber-600" />
                      {isAr ? 'الوجبات' : 'Meals'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5 text-purple-600" />
                      {isAr ? 'الصحيات' : 'Sanitation'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Home className="w-3.5 h-3.5 text-teal-600" />
                      {isAr ? 'السكن' : 'Housing'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Wifi className="w-3.5 h-3.5 text-sky-600" />
                      {isAr ? 'الإنترنت' : 'WiFi'}
                    </span>
                  </th>
                  <th className="p-3 text-center font-extrabold text-emerald-700 dark:text-emerald-400">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {isAr ? 'إجمالي اليوم' : 'Daily Total'}
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono text-center">
                {records.map((r, idx) => {
                  const foodTotal = r.breakfast + r.lunch + r.dinner + r.fruits + r.iceCream;
                  const sanitTotal = r.menRestrooms + r.womenRestrooms;
                  const housingTotal = r.housing + r.secondFloor;
                  const total =
                    r.departments + r.waterCups + foodTotal + sanitTotal + housingTotal + r.internet;

                  const isPeak = r.id === peakRecord?.id;

                  return (
                    <tr
                      key={r.id}
                      className={
                        isPeak
                          ? 'bg-emerald-50/60 dark:bg-emerald-950/20 font-bold'
                          : idx % 2 === 0
                          ? 'bg-white dark:bg-slate-900'
                          : 'bg-slate-50/50 dark:bg-slate-800/40'
                      }
                    >
                      <td className="p-2.5 font-bold font-sans text-right flex items-center gap-1.5">
                        {isPeak && <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                        <span>{r.safarDay}</span>
                      </td>
                      <td className="p-2.5">{fmt(r.departments)}</td>
                      <td className="p-2.5">{fmt(r.waterCups)}</td>
                      <td className="p-2.5">{fmt(foodTotal)}</td>
                      <td className="p-2.5">{fmt(sanitTotal)}</td>
                      <td className="p-2.5">{fmt(housingTotal)}</td>
                      <td className="p-2.5">{fmt(r.internet)}</td>
                      <td className="p-2.5 font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/5">
                        {fmt(total)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-slate-100 dark:bg-slate-800 font-black border-t-2 border-slate-300 dark:border-slate-700 text-center font-mono">
                <tr>
                  <td className="p-3 text-right font-sans">{isAr ? 'الإجمالي الكلي النهائي' : 'Grand Totals'}</td>
                  <td className="p-3">{fmt(metrics.totalDepartments)}</td>
                  <td className="p-3">{fmt(metrics.totalWaterCups)}</td>
                  <td className="p-3">{fmt(metrics.totalFoodMeals)}</td>
                  <td className="p-3">{fmt(metrics.totalSanitation)}</td>
                  <td className="p-3">{fmt(metrics.totalHousing)}</td>
                  <td className="p-3">{fmt(metrics.totalInternet)}</td>
                  <td className="p-3 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 text-sm">
                    {fmt(metrics.grandTotal)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Verification Seals & Signatures */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg">
                ✓
              </div>
              <div>
                <h5 className="font-bold text-xs text-slate-900 dark:text-white">
                  {isAr ? 'التوثيق الرقمي والاعتماد النهائي' : 'Digital Verification & Official Seal'}
                </h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAr ? 'تم استخراج هذا التقرير وتدقيقه آلياً من منصة إدارة البيانات الميدانية' : 'Auto-generated and verified by Field Services Analytics Engine'}
                </p>
              </div>
            </div>

            <div className="text-right dir-rtl text-[11px] font-mono text-slate-600 dark:text-slate-400">
              <p>REF: SRV-2026-SAFAR-FULL</p>
              <p>{isAr ? `تاريخ الإصدار: ${reportDate}` : `Issued: ${reportDate}`}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-4 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <div className="text-right dir-rtl space-y-8">
              <p className="font-bold">{isAr ? 'توقيع مسؤول المجمع الخدمي:' : 'Service Complex Manager Signature:'}</p>
              <div className="border-b-2 border-slate-400 border-dashed w-48" />
              <p className="text-[10px] text-slate-400">{isAr ? 'الاسم والتوقيع الرسمي' : 'Name & Official Signature'}</p>
            </div>
            <div className="text-right dir-rtl space-y-8">
              <p className="font-bold">{isAr ? 'اعتماد وحدة الإحصاء والمتابعة:' : 'Statistics & Operations Unit Approval:'}</p>
              <div className="border-b-2 border-slate-400 border-dashed w-48" />
              <p className="text-[10px] text-slate-400">{isAr ? 'الختم والتاريخ' : 'Stamp & Date'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
