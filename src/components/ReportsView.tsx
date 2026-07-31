import React, { useState } from 'react';
import { ServiceRecord, MetricSummary, Language } from '../types';
import { formatNumber, formatNumberEn, getFormattedNumber } from '../utils/dataHelper';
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
  Flame,
  BarChart3,
  Award,
  BadgeCheck,
  Layers,
  FileText,
  Clock,
  CheckCircle2,
  Sparkles,
  Share2,
  Copy,
  Check,
  Zap,
} from 'lucide-react';

interface ReportsViewProps {
  records: ServiceRecord[];
  metrics: MetricSummary;
  lang: Language;
}

export const ReportsView: React.FC<ReportsViewProps> = ({ records, metrics, lang }) => {
  const isAr = lang === 'ar';
  const isFa = lang === 'fa';
  const isEn = lang === 'en';
  const fmt = (val: number) => getFormattedNumber(val, lang);
  const [copied, setCopied] = useState(false);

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
  const reportDate = new Date().toLocaleDateString(isFa ? 'fa-IR' : isAr ? 'ar-EG' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleCopySummary = () => {
    const summaryText = isFa
      ? `📊 *گزارش مجتمع خدماتی سید الشهداء (ع) - آستان مقدس حسینی*\n` +
        `🗓️ پوشش زمانی: ${fmt(records.length)} روز\n` +
        `👥 مجموع خدمات و بهره‌مندان: ${fmt(metrics.grandTotal)}\n` +
        `🥤 لیوان‌های آب: ${fmt(metrics.totalWaterCups)}\n` +
        `🍲 وعده‌های غذایی: ${fmt(metrics.totalFoodMeals)}\n` +
        `🏠 اسکان و مأوا: ${fmt(metrics.totalHousing)}\n` +
        `🧼 بهداشتی: ${fmt(metrics.totalSanitation)}\n` +
        `🏢 خدمت بخش‌ها: ${fmt(metrics.totalDepartments)}\n` +
        `🔥 روز بیشترین ارائه خدمت: ${peakRecord?.safarDay || '—'} (${fmt(peakTotal)} خدمت)`
      : isAr
      ? `📊 *تقرير مجمع سيد الشهداء (ع) الخدمي - العتبة الحسينية المقدسة*\n` +
        `🗓️ أيام التغطية: ${records.length} يوماً\n` +
        `👥 إجمالي المستفيدين والخدمات: ${fmt(metrics.grandTotal)}\n` +
        `🥤 أقداح المياه: ${fmt(metrics.totalWaterCups)}\n` +
        `🍲 وجبات الطعام: ${fmt(metrics.totalFoodMeals)}\n` +
        `🏠 الإيواء والسكن: ${fmt(metrics.totalHousing)}\n` +
        `🧼 المجاميع الصحية: ${fmt(metrics.totalSanitation)}\n` +
        `🏢 خدمة الأقسام: ${fmt(metrics.totalDepartments)}\n` +
        `🔥 أعلى يوم تقديم: ${peakRecord?.safarDay || '—'} (${fmt(peakTotal)} خدمة)`
      : `📊 *Syed Al-Shuhada Service Complex Report*\n` +
        `🗓️ Coverage: ${records.length} Days\n` +
        `👥 Total Services: ${fmt(metrics.grandTotal)}\n` +
        `🥤 Water Cups: ${fmt(metrics.totalWaterCups)}\n` +
        `🍲 Food Meals: ${fmt(metrics.totalFoodMeals)}\n` +
        `🏠 Housing: ${fmt(metrics.totalHousing)}\n` +
        `🧼 Sanitation: ${fmt(metrics.totalSanitation)}`;

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-16">
      {/* Printable Style Overrides */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body { background: white !important; color: black !important; }
          .print-card { border: 1px solid #cbd5e1 !important; box-shadow: none !important; }
          .page-break { page-break-before: always; }
        }
      `}</style>

      {/* Top Floating Toolbar (No-Print) */}
      <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 no-print">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center gap-2">
              <span>
                {isFa
                  ? 'سامانه گزارش‌های اجرایی مدرن'
                  : isAr
                  ? 'منظومة التقارير التنفيذية الحديثة'
                  : 'Executive Reports Engine'}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800">
                {isFa ? 'همگام‌سازی زنده' : isAr ? 'محدث آلياً' : 'Live Auto-Sync'}
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isFa
                ? 'سند رسمی یکپارچه آماده چاپ و خروجی PDF'
                : isAr
                ? 'وثيقة رسمية موحدة جاهزة للطباعة والتصدير'
                : 'Official standardized report ready for printing & PDF export'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
          <button
            onClick={handleCopySummary}
            className="flex items-center gap-2 px-3.5 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl transition-all border border-slate-200 dark:border-slate-700"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? (isFa ? 'کپی شد' : isAr ? 'تم النسخ' : 'Copied') : (isFa ? 'کپی خلاصه' : isAr ? 'نسخ الملخص' : 'Copy Summary')}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>{isFa ? 'چاپ گزارش (Print PDF)' : isAr ? 'طباعة التقرير (Print PDF)' : 'Print Official PDF'}</span>
          </button>
        </div>
      </div>

      {/* Main Document Body Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-8 print-card">
        
        {/* Formal Header & Administrative Title with Official Logo */}
        <div className="relative text-center space-y-4 pb-8 border-b-2 border-slate-200 dark:border-slate-800 bg-gradient-to-b from-emerald-500/5 via-teal-500/5 to-transparent rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5 font-mono">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isFa ? `تاریخ صدور: ${reportDate}` : isAr ? `تاريخ الإصدار: ${reportDate}` : `Issued: ${reportDate}`}</span>
            </div>

            <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-3.5 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
              <BadgeCheck className="w-4 h-4 text-emerald-600" />
              <span className="font-bold">{isFa ? 'تأییدیه رسمی معتبر' : isAr ? 'اعتماد رسمي موثق' : 'Official Certified Document'}</span>
            </div>

            <div className="font-mono text-[11px] text-slate-600 dark:text-slate-400">
              REF: REF-2026-HQ-SAFAR
            </div>
          </div>

          <div className="flex justify-center pt-2">
            <Logo size="lg" showSubtitle={false} lang={lang} />
          </div>

          <div className="space-y-1.5 text-center dir-rtl">
            <span className="text-xs sm:text-sm font-black text-emerald-700 dark:text-emerald-400 tracking-wide block uppercase">
              {isFa ? 'دبیرخانه عمومی آستان مقدس حسینی' : 'الأمانة العامة للعتبة الحسينية المقدسة'}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-snug">
              {isFa ? 'مجتمع خدماتی سید الشهداء (عليه السلام)' : isAr ? 'مجمع سيد الشهداء (عليه السلام) الخدمي' : 'Syed Al-Shuhada Service Complex'}
            </h1>
            <p className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300 max-w-2xl mx-auto">
              {isFa
                ? 'گزارش جامع آماری یکپارچه از دستاوردها و شاخص‌های خدمات میدانی'
                : isAr
                ? 'التقرير التكاملي الإحصائي الموحد لمخرجات ومؤشرات الخدمات الميدانية'
                : 'Unified Statistical Operational Report for Field Services'}
            </p>
          </div>

          {/* Duration & Global Metric Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3 text-xs font-bold">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">
              <Calendar className="w-4 h-4 text-emerald-600" />
              <span>
                {isFa
                  ? `مدت پوشش: ${fmt(records.length)} روز متوالی`
                  : isAr
                  ? `مدة التغطية: ${records.length} يوماً متواصلاً`
                  : `Duration: ${records.length} Operational Days`}
              </span>
            </div>
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-emerald-600 text-white rounded-xl shadow-md shadow-emerald-600/20">
              <Award className="w-4 h-4" />
              <span>
                {isFa
                  ? `مجموع خدمات: ${fmt(metrics.grandTotal)} بهره‌مند`
                  : isAr
                  ? `إجمالي الخدمات: ${fmt(metrics.grandTotal)} مستفيد`
                  : `Grand Total: ${fmt(metrics.grandTotal)} Services`}
              </span>
            </div>
          </div>
        </div>

        {/* Executive Overview Summary Banner */}
        <div className="p-5 bg-gradient-to-r from-emerald-900/10 via-teal-900/5 to-slate-900/5 dark:from-emerald-950/40 dark:to-slate-900/40 rounded-2xl border border-emerald-500/20 space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">
              {isFa
                ? 'خلاصه اجرایی شاخص‌های میدانی'
                : isAr
                ? 'الخلاصة التنفيذية للمؤشرات الميدانية'
                : 'Executive Operational Summary'}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
            {isFa
              ? `کادرهای میدانی مجتمع خدماتی سید الشهداء (علیه السلام) در این دوره به نتایج فوق‌العاده‌ای دست یافتند و مجموع بهره‌مندان و خدمات ارائه شده از مرز ${fmt(metrics.grandTotal)} خدمت گذشت. بخش توزیع آب بیشترین سهم را با ${fmt(waterPct)}٪ به خود اختصاص داد و پس از آن بخش غذا و پذیرایی با ${fmt(foodPct)}٪ قرار دارد.`
              : isAr
              ? `حققت الكوادر الميدانية في مجمع سيد الشهداء (عليه السلام) الخدمي نتائج استثنائية خلال هذه الفترة، حيث تجاوز إجمالي المستفيدين والخدمات المقدمة حاجز ${fmt(metrics.grandTotal)} خدمة. وشكل قطاع توزيع المياه النسبية العظمى بواقع ${waterPct}%، متبوعاً بقطاع الوجبات والضيافة بنسبة ${foodPct}%، مع استقرار تام في خدمات الإيواء والمجاميع الصحية.`
              : `Operational teams achieved exceptional outcomes reaching ${fmt(metrics.grandTotal)} total service deliveries. Water cup distribution accounted for ${waterPct}% of total volume, followed by catering at ${foodPct}%, maintaining peak stability throughout.`}
          </p>
        </div>

        {/* Major KPIs Dashboard Bento Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-black text-slate-600 dark:text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-600" />
              <span>
                {isFa
                  ? 'شاخص‌های عملکرد بر اساس بخش‌ها'
                  : isAr
                  ? 'مؤشرات الأداء القياسية حسب القطاعات'
                  : 'Sector Performance Metrics'}
              </span>
            </h4>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3.5">
            {/* Water */}
            <div className="p-4 bg-blue-50/60 dark:bg-blue-950/20 rounded-2xl border border-blue-100 dark:border-blue-900/30 space-y-2 text-right dir-rtl">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                  <Droplets className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-blue-700 dark:text-blue-300 bg-blue-100 dark:bg-blue-900/60 px-2 py-0.5 rounded-full">
                  {fmt(waterPct)}%
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {isFa ? 'لیوان‌های آب' : isAr ? 'أقداح المياه' : 'Water Cups'}
                </span>
                <span className="text-lg font-black text-blue-700 dark:text-blue-400 block font-mono">
                  {fmt(metrics.totalWaterCups)}
                </span>
              </div>
              <div className="w-full bg-blue-200 dark:bg-blue-950 rounded-full h-1.5 overflow-hidden">
                <div className="bg-blue-600 h-full rounded-full" style={{ width: `${Math.min(waterPct, 100)}%` }} />
              </div>
            </div>

            {/* Meals */}
            <div className="p-4 bg-amber-50/60 dark:bg-amber-950/20 rounded-2xl border border-amber-100 dark:border-amber-900/30 space-y-2 text-right dir-rtl">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                  <UtensilsCrossed className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 rounded-full">
                  {fmt(foodPct)}%
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {isFa ? 'وعده‌های غذایی' : isAr ? 'وجبات الطعام' : 'Food Meals'}
                </span>
                <span className="text-lg font-black text-amber-700 dark:text-amber-400 block font-mono">
                  {fmt(metrics.totalFoodMeals)}
                </span>
              </div>
              <div className="w-full bg-amber-200 dark:bg-amber-950 rounded-full h-1.5 overflow-hidden">
                <div className="bg-amber-600 h-full rounded-full" style={{ width: `${Math.min(foodPct, 100)}%` }} />
              </div>
            </div>

            {/* Sanitation */}
            <div className="p-4 bg-purple-50/60 dark:bg-purple-950/20 rounded-2xl border border-purple-100 dark:border-purple-900/30 space-y-2 text-right dir-rtl">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                  <Bath className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-purple-700 dark:text-purple-300 bg-purple-100 dark:bg-purple-900/60 px-2 py-0.5 rounded-full">
                  {fmt(sanitPct)}%
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {isFa ? 'مجموعه بهداشتی' : isAr ? 'المجاميع الصحية' : 'Sanitation'}
                </span>
                <span className="text-lg font-black text-purple-700 dark:text-purple-400 block font-mono">
                  {fmt(metrics.totalSanitation)}
                </span>
              </div>
              <div className="w-full bg-purple-200 dark:bg-purple-950 rounded-full h-1.5 overflow-hidden">
                <div className="bg-purple-600 h-full rounded-full" style={{ width: `${Math.min(sanitPct, 100)}%` }} />
              </div>
            </div>

            {/* Housing */}
            <div className="p-4 bg-teal-50/60 dark:bg-teal-950/20 rounded-2xl border border-teal-100 dark:border-teal-900/30 space-y-2 text-right dir-rtl">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-xl bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
                  <Home className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-teal-700 dark:text-teal-300 bg-teal-100 dark:bg-teal-900/60 px-2 py-0.5 rounded-full">
                  {fmt(housingPct)}%
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {isFa ? 'اسکان و مأوا' : isAr ? 'الإيواء والسكن' : 'Housing'}
                </span>
                <span className="text-lg font-black text-teal-700 dark:text-teal-400 block font-mono">
                  {fmt(metrics.totalHousing)}
                </span>
              </div>
              <div className="w-full bg-teal-200 dark:bg-teal-950 rounded-full h-1.5 overflow-hidden">
                <div className="bg-teal-600 h-full rounded-full" style={{ width: `${Math.min(housingPct, 100)}%` }} />
              </div>
            </div>

            {/* Departments */}
            <div className="p-4 bg-indigo-50/60 dark:bg-indigo-950/20 rounded-2xl border border-indigo-100 dark:border-indigo-900/30 space-y-2 text-right dir-rtl">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Building2 className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-900/60 px-2 py-0.5 rounded-full">
                  {fmt(deptPct)}%
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {isFa ? 'خدمت بخش‌ها' : isAr ? 'خدمة الأقسام' : 'Departments'}
                </span>
                <span className="text-lg font-black text-indigo-700 dark:text-indigo-400 block font-mono">
                  {fmt(metrics.totalDepartments)}
                </span>
              </div>
              <div className="w-full bg-indigo-200 dark:bg-indigo-950 rounded-full h-1.5 overflow-hidden">
                <div className="bg-indigo-600 h-full rounded-full" style={{ width: `${Math.min(deptPct, 100)}%` }} />
              </div>
            </div>

            {/* WiFi */}
            <div className="p-4 bg-sky-50/60 dark:bg-sky-950/20 rounded-2xl border border-sky-100 dark:border-sky-900/30 space-y-2 text-right dir-rtl">
              <div className="flex items-center justify-between">
                <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                  <Wifi className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-sky-700 dark:text-sky-300 bg-sky-100 dark:bg-sky-900/60 px-2 py-0.5 rounded-full">
                  {fmt(netPct)}%
                </span>
              </div>
              <div>
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {isFa ? 'خدمات اینترنت' : isAr ? 'خدمات الإنترنت' : 'WiFi Services'}
                </span>
                <span className="text-lg font-black text-sky-700 dark:text-sky-400 block font-mono">
                  {fmt(metrics.totalInternet)}
                </span>
              </div>
              <div className="w-full bg-sky-200 dark:bg-sky-950 rounded-full h-1.5 overflow-hidden">
                <div className="bg-sky-600 h-full rounded-full" style={{ width: `${Math.min(netPct, 100)}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Breakdown Bento Modules */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Catering Breakdown Card */}
          <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-2">
                <Utensils className="w-4 h-4 text-amber-600" />
                <span>
                  {isFa
                    ? 'جزئیات بخش غذایی و پذیرایی'
                    : isAr
                    ? 'تفاصيل قطاع الوجبات والضيافة'
                    : 'Catering & Hospitality Detailed Metrics'}
                </span>
              </h4>
              <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 font-mono">
                {fmt(metrics.totalFoodMeals)} {isFa ? 'وعده' : isAr ? 'وجبة' : 'meals'}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2 text-center text-xs dir-rtl">
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <Coffee className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{isFa ? 'صبحانه' : isAr ? 'فطور' : 'B-fast'}</span>
                <span className="font-extrabold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalBreakfast)}</span>
              </div>
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <Utensils className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{isFa ? 'ناهار' : isAr ? 'غداء' : 'Lunch'}</span>
                <span className="font-extrabold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalLunch)}</span>
              </div>
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <UtensilsCrossed className="w-4 h-4 text-amber-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{isFa ? 'شام' : isAr ? 'عشاء' : 'Dinner'}</span>
                <span className="font-extrabold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalDinner)}</span>
              </div>
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <Apple className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{isFa ? 'میوه' : isAr ? 'فواكه' : 'Fruits'}</span>
                <span className="font-extrabold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalFruits)}</span>
              </div>
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <span className="text-xs mx-auto block mb-1">🍦</span>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{isFa ? 'بستنی' : isAr ? 'آيس كريم' : 'Ice Cream'}</span>
                <span className="font-extrabold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalIceCream)}</span>
              </div>
            </div>
          </div>

          {/* Accommodation & Sanitation Breakdown Card */}
          <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-purple-600" />
                <span>
                  {isFa
                    ? 'جزئیات اسکان و مجموعه بهداشتی'
                    : isAr
                    ? 'تفاصيل السكن والمجاميع الصحية'
                    : 'Sanitation & Accommodation Breakdown'}
                </span>
              </h4>
              <span className="text-[11px] font-bold text-purple-700 dark:text-purple-400 font-mono">
                {fmt(metrics.totalSanitation + metrics.totalHousing)} {isFa ? 'خدمت' : isAr ? 'خدمة' : 'services'}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-xs dir-rtl">
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <UserCheck className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{isFa ? 'سرویس آقایان' : isAr ? 'صحيات الرجال' : 'Men Sanit.'}</span>
                <span className="font-extrabold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalMenRestrooms)}</span>
              </div>
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <UserCheck className="w-4 h-4 text-rose-500 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{isFa ? 'سرویس بانوان' : isAr ? 'صحيات النساء' : 'Women Sanit.'}</span>
                <span className="font-extrabold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalWomenRestrooms)}</span>
              </div>
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <Home className="w-4 h-4 text-teal-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{isFa ? 'اسکان همکف' : isAr ? 'السكن الأرضي' : 'Ground Floor'}</span>
                <span className="font-extrabold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalHousing - metrics.totalSecondFloor)}</span>
              </div>
              <div className="p-2.5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
                <Layers className="w-4 h-4 text-teal-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-500 dark:text-slate-400 block">{isFa ? 'طبقه دوم' : isAr ? 'الطابق الثاني' : '2nd Floor'}</span>
                <span className="font-extrabold text-slate-900 dark:text-white font-mono">{fmt(metrics.totalSecondFloor)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Peak Day & Operational Averages Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 dir-rtl">
          <div className="p-4 bg-emerald-50/70 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800/40 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-emerald-800 dark:text-emerald-300 font-bold flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-500" />
                <span>
                  {isFa
                    ? 'اوج خدمات عملیاتی (روز بیشترین خدمت)'
                    : isAr
                    ? 'ذروة التقديم التشغيلي (أعلى يوم خدمة)'
                    : 'Peak Operational Day'}
                </span>
              </span>
              <p className="text-xl font-black text-slate-900 dark:text-white font-mono">
                {peakRecord?.safarDay || '—'}
              </p>
            </div>
            <div className="text-left font-mono">
              <span className="text-xs text-slate-500 dark:text-slate-400 block">{isFa ? 'مجموع خدمات روز اوج' : isAr ? 'إجمالي خدمات الذروة' : 'Peak Day Total'}</span>
              <span className="text-lg font-black text-emerald-700 dark:text-emerald-400">
                {fmt(peakTotal)}
              </span>
            </div>
          </div>

          <div className="p-4 bg-slate-100 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-slate-700 dark:text-slate-300 font-bold flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-teal-600" />
                <span>
                  {isFa
                    ? 'میانگین و حد وسط روزانه'
                    : isAr
                    ? 'المعدل والوسيط اليومي'
                    : 'Daily Average Beneficiaries'}
                </span>
              </span>
              <p className="text-xl font-black text-slate-900 dark:text-white font-mono">
                {fmt(avgDaily)}
              </p>
            </div>
            <div className="text-left font-mono">
              <span className="text-xs text-slate-500 dark:text-slate-400 block">{isFa ? 'خدمت / روز' : isAr ? 'خدمة / يوم' : 'services / day'}</span>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block">
                {isFa ? 'روند پایدار' : isAr ? 'تأدية متوازنة' : 'Stable Flow'}
              </span>
            </div>
          </div>
        </div>

        {/* Master Data Breakdown Table */}
        <div className="space-y-3">
          <div className="flex items-center justify-between dir-rtl">
            <h4 className="text-xs font-black text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-600" />
              <span>
                {isFa
                  ? 'دفتر دیجیتال تفکیکی و جامع روزانه'
                  : isAr
                  ? 'السجل الرقمي التفصيلي اليومي الشامل'
                  : 'Comprehensive Daily Operational Master Log'}
              </span>
            </h4>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <table className="w-full text-xs text-right text-slate-800 dark:text-slate-200">
              <thead className="bg-slate-100 dark:bg-slate-800/90 font-bold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3 text-right">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                      {isFa ? 'روز (صفر)' : isAr ? 'اليوم (صفر)' : 'Day'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Building2 className="w-3.5 h-3.5 text-indigo-600" />
                      {isFa ? 'بخش‌ها' : isAr ? 'الأقسام' : 'Depts'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Droplets className="w-3.5 h-3.5 text-blue-600" />
                      {isFa ? 'آب' : isAr ? 'الماء' : 'Water'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Utensils className="w-3.5 h-3.5 text-amber-600" />
                      {isFa ? 'غذا' : isAr ? 'الوجبات' : 'Meals'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Bath className="w-3.5 h-3.5 text-purple-600" />
                      {isFa ? 'بهداشتی' : isAr ? 'الصحيات' : 'Sanitation'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Home className="w-3.5 h-3.5 text-teal-600" />
                      {isFa ? 'اسکان' : isAr ? 'السكن' : 'Housing'}
                    </span>
                  </th>
                  <th className="p-3 text-center">
                    <span className="inline-flex items-center gap-1">
                      <Wifi className="w-3.5 h-3.5 text-sky-600" />
                      {isFa ? 'اینترنت' : isAr ? 'الإنترنت' : 'WiFi'}
                    </span>
                  </th>
                  <th className="p-3 text-center font-black text-emerald-700 dark:text-emerald-400">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {isFa ? 'مجموع روز' : isAr ? 'إجمالي اليوم' : 'Daily Total'}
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
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/30 font-bold'
                          : idx % 2 === 0
                          ? 'bg-white dark:bg-slate-900'
                          : 'bg-slate-50/50 dark:bg-slate-800/40'
                      }
                    >
                      <td className="p-3 font-bold font-sans text-right flex items-center gap-1.5">
                        {isPeak && <Flame className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                        <span>{r.safarDay}</span>
                      </td>
                      <td className="p-3">{fmt(r.departments)}</td>
                      <td className="p-3">{fmt(r.waterCups)}</td>
                      <td className="p-3">{fmt(foodTotal)}</td>
                      <td className="p-3">{fmt(sanitTotal)}</td>
                      <td className="p-3">{fmt(housingTotal)}</td>
                      <td className="p-3">{fmt(r.internet)}</td>
                      <td className="p-3 font-black text-emerald-700 dark:text-emerald-400 bg-emerald-500/5">
                        {fmt(total)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-slate-100 dark:bg-slate-800 font-black border-t-2 border-slate-300 dark:border-slate-700 text-center font-mono">
                <tr>
                  <td className="p-3.5 text-right font-sans">{isFa ? 'مجموع کل نهایی' : isAr ? 'الإجمالي الكلي النهائي' : 'Grand Totals'}</td>
                  <td className="p-3.5">{fmt(metrics.totalDepartments)}</td>
                  <td className="p-3.5">{fmt(metrics.totalWaterCups)}</td>
                  <td className="p-3.5">{fmt(metrics.totalFoodMeals)}</td>
                  <td className="p-3.5">{fmt(metrics.totalSanitation)}</td>
                  <td className="p-3.5">{fmt(metrics.totalHousing)}</td>
                  <td className="p-3.5">{fmt(metrics.totalInternet)}</td>
                  <td className="p-3.5 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 text-sm">
                    {fmt(metrics.grandTotal)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Verification Seals & Official Signatures Footer (No Logo) */}
        <div className="pt-8 border-t-2 border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black text-lg shadow-md shadow-emerald-600/20">
                ✓
              </div>
              <div className="dir-rtl text-right">
                <h5 className="font-bold text-xs text-slate-900 dark:text-white">
                  {isFa ? 'اعتباربخشی و مهر الکترونیکی مستمر' : isAr ? 'التوثيق والاعتماد الإلكتروني المباشر' : 'Digital Authentication & Official Stamp'}
                </h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isFa ? 'این گزارش به صورت خودکار از طریق سامانه تحلیل و مدیریت خدمات میدانی استخراج گردیده است' : isAr ? 'تم استخراج وتدقيق هذا التقرير تلقائياً عبر منظومة إدارة التحليلات الميدانية' : 'Auto-generated and verified by Field Services Analytics System'}
                </p>
              </div>
            </div>

            <div className="text-right dir-rtl text-[11px] font-mono text-slate-600 dark:text-slate-400">
              <p>DOC-ID: HQ-SAFAR-2026-FINAL</p>
              <p>{isFa ? `تاریخ چاپ: ${reportDate}` : isAr ? `تاريخ الطباعة: ${reportDate}` : `Printed: ${reportDate}`}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-4 text-xs font-semibold text-slate-800 dark:text-slate-200">
            <div className="text-right dir-rtl space-y-10">
              <p className="font-bold">{isFa ? 'امضای مدیر مجتمع سید الشهداء (ع) الخدمی:' : isAr ? 'توقيع مسؤول مجمع سيد الشهداء (ع) الخدمي:' : 'Complex Operations Manager Signature:'}</p>
              <div className="border-b-2 border-slate-400 border-dashed w-56" />
              <p className="text-[10px] text-slate-400">{isFa ? 'نام و امضای رسمی' : isAr ? 'الاسم والتوقيع الرسمي' : 'Name & Official Signature'}</p>
            </div>
            <div className="text-right dir-rtl space-y-10">
              <p className="font-bold">{isFa ? 'تأییدیه واحد آمار و پیگیری:' : isAr ? 'اعتماد وحدة الإحصاء والمتابعة:' : 'Statistics & Operations Unit Approval:'}</p>
              <div className="border-b-2 border-slate-400 border-dashed w-56" />
              <p className="text-[10px] text-slate-400">{isFa ? 'مهر رسمی و تاریخ' : isAr ? 'الختم والتاريخ' : 'Official Stamp & Date'}</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
