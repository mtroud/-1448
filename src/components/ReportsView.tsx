import React from 'react';
import { ServiceRecord, MetricSummary, Language } from '../types';
import { formatNumber, formatNumberEn } from '../utils/dataHelper';
import { Printer, Download, Award, ShieldCheck, Calendar } from 'lucide-react';

interface ReportsViewProps {
  records: ServiceRecord[];
  metrics: MetricSummary;
  lang: Language;
}

export const ReportsView: React.FC<ReportsViewProps> = ({ records, metrics, lang }) => {
  const isAr = lang === 'ar';
  const fmt = isAr ? formatNumber : formatNumberEn;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Printable Header & Action Toolbar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4 no-print">
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>{isAr ? 'التقرير الإحصائي الرسمي الشامل' : 'Official Statistical Report'}</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isAr ? 'نسخة جاهزة للطباعة والتوقيع والعرض التنفيذي' : 'Executive printable summary report'}
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>{isAr ? 'طباعة التقرير (Print PDF)' : 'Print Report (PDF)'}</span>
          </button>
        </div>

        {/* Official Letterhead */}
        <div className="text-center space-y-2 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-600 text-white font-extrabold text-xl shadow-md mb-2">
            🕋
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            {isAr ? 'تقرير إحصائيات الخدمات الميدانية والمواكب' : 'Field Operations Final Service Report'}
          </h2>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {isAr ? 'الفترة التشغيلية: شهر صفر الخير' : 'Operational Period: Safar Event Campaign'}
          </p>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-[11px] font-medium text-slate-600 dark:text-slate-300">
            <Calendar className="w-3.5 h-3.5 text-emerald-600" />
            <span>{isAr ? `عدد الأيام المسجلة: ${records.length} يوماً` : `Recorded Days: ${records.length} Days`}</span>
          </div>
        </div>

        {/* Executive Summary Cards in Report */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700">
            <span className="text-xs text-slate-500 dark:text-slate-400 font-medium block">
              {isAr ? 'المجموع الكلي النهائي' : 'Grand Total Services'}
            </span>
            <span className="text-xl font-black text-slate-900 dark:text-white mt-1 block">
              {fmt(metrics.grandTotal)}
            </span>
          </div>

          <div className="p-3 bg-amber-50 dark:bg-amber-950/20 rounded-xl border border-amber-100 dark:border-amber-900/30">
            <span className="text-xs text-amber-700 dark:text-amber-300 font-medium block">
              {isAr ? 'إجمالي وجبات التغذية' : 'Total Meals'}
            </span>
            <span className="text-xl font-black text-amber-700 dark:text-amber-400 mt-1 block">
              {fmt(metrics.totalFoodMeals)}
            </span>
          </div>

          <div className="p-3 bg-blue-50 dark:bg-blue-950/20 rounded-xl border border-blue-100 dark:border-blue-900/30">
            <span className="text-xs text-blue-700 dark:text-blue-300 font-medium block">
              {isAr ? 'توزيع أقداح المياه' : 'Water Cups'}
            </span>
            <span className="text-xl font-black text-blue-700 dark:text-blue-400 mt-1 block">
              {fmt(metrics.totalWaterCups)}
            </span>
          </div>

          <div className="p-3 bg-purple-50 dark:bg-purple-950/20 rounded-xl border border-purple-100 dark:border-purple-900/30">
            <span className="text-xs text-purple-700 dark:text-purple-300 font-medium block">
              {isAr ? 'المجاميع الصحية' : 'Sanitation Total'}
            </span>
            <span className="text-xl font-black text-purple-700 dark:text-purple-400 mt-1 block">
              {fmt(metrics.totalSanitation)}
            </span>
          </div>
        </div>

        {/* Table of Breakdown */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
          <table className="w-full text-xs text-right text-slate-800 dark:text-slate-200">
            <thead className="bg-slate-100 dark:bg-slate-800 font-bold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-2.5 text-center">{isAr ? 'اليوم' : 'Day'}</th>
                <th className="p-2.5 text-center">{isAr ? 'الأقسام' : 'Depts'}</th>
                <th className="p-2.5 text-center">{isAr ? 'الماء' : 'Water'}</th>
                <th className="p-2.5 text-center">{isAr ? 'الوجبات' : 'Meals'}</th>
                <th className="p-2.5 text-center">{isAr ? 'صحيات' : 'Sanit.'}</th>
                <th className="p-2.5 text-center">{isAr ? 'السكن' : 'Housing'}</th>
                <th className="p-2.5 text-center">{isAr ? 'الإنترنت' : 'WiFi'}</th>
                <th className="p-2.5 text-center font-extrabold text-emerald-700">{isAr ? 'إجمالي اليوم' : 'Total'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 font-mono text-center">
              {records.map((r) => {
                const foodTotal = r.breakfast + r.lunch + r.dinner + r.fruits + r.iceCream;
                const sanitTotal = r.menRestrooms + r.womenRestrooms;
                const housingTotal = r.housing + r.secondFloor;
                const total =
                  r.departments + r.waterCups + foodTotal + sanitTotal + housingTotal + r.internet;

                return (
                  <tr key={r.id}>
                    <td className="p-2 font-bold font-sans text-right">{r.safarDay}</td>
                    <td className="p-2">{fmt(r.departments)}</td>
                    <td className="p-2">{fmt(r.waterCups)}</td>
                    <td className="p-2">{fmt(foodTotal)}</td>
                    <td className="p-2">{fmt(sanitTotal)}</td>
                    <td className="p-2">{fmt(housingTotal)}</td>
                    <td className="p-2">{fmt(r.internet)}</td>
                    <td className="p-2 font-bold text-emerald-700">{fmt(total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Signature Line */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
          <div>
            <p>{isAr ? 'توقيع مسؤول المجمع الخدمي:' : 'Service Complex Manager Signature:'}</p>
            <p className="mt-8 border-b border-slate-400 w-48 inline-block" />
          </div>
          <div>
            <p>{isAr ? 'اعتماد وحدة الإحصاء والمتابعة:' : 'Statistics & Operations Unit Approval:'}</p>
            <p className="mt-8 border-b border-slate-400 w-48 inline-block" />
          </div>
        </div>
      </div>
    </div>
  );
};
