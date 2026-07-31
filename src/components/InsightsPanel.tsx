import React from 'react';
import { ServiceRecord, MetricSummary, Language } from '../types';
import { formatNumber, formatNumberEn } from '../utils/dataHelper';
import {
  BrainCircuit,
  Zap,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Award,
  Flame,
  PieChart,
} from 'lucide-react';

interface InsightsPanelProps {
  records: ServiceRecord[];
  metrics: MetricSummary;
  lang: Language;
}

export const InsightsPanel: React.FC<InsightsPanelProps> = ({ records, metrics, lang }) => {
  const isAr = lang === 'ar';
  const fmt = isAr ? formatNumber : formatNumberEn;

  // Find peak day by grand total
  let peakRecord: ServiceRecord | null = null;
  let maxDayTotal = 0;

  records.forEach((r) => {
    const foodTotal = r.breakfast + r.lunch + r.dinner + r.fruits + r.iceCream;
    const sanitTotal = r.menRestrooms + r.womenRestrooms;
    const housingTotal = r.housing + r.secondFloor;
    const dayTotal =
      r.departments + r.waterCups + foodTotal + sanitTotal + housingTotal + r.internet;

    if (dayTotal > maxDayTotal) {
      maxDayTotal = dayTotal;
      peakRecord = r;
    }
  });

  const waterPerPerson = metrics.grandTotal
    ? (metrics.totalWaterCups / (metrics.totalFoodMeals + metrics.totalHousing || 1)).toFixed(1)
    : '0';

  const menSanitPercent = metrics.totalSanitation
    ? Math.round((metrics.totalMenRestrooms / metrics.totalSanitation) * 100)
    : 50;
  const womenSanitPercent = 100 - menSanitPercent;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-lg border border-indigo-800/40">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center border border-indigo-400/30">
            <BrainCircuit className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-white">
              {isAr ? 'التحليلات الذكية والتوصيات الميدانية' : 'Smart Operations Intelligence'}
            </h3>
            <p className="text-xs text-indigo-200">
              {isAr ? 'تقييم كفاءة التوزيع وحساب مؤشرات الأداء الرئيسية' : 'Performance evaluation & logistics insights'}
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Highlight 1: Peak Demand Day */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="p-2 bg-amber-500/10 text-amber-600 rounded-xl">
              <Flame className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/50 px-2.5 py-1 rounded-full">
              {isAr ? 'أعلى يوم خدمة' : 'Peak Day'}
            </span>
          </div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            {isAr ? 'يوم الذروة الاستيعابية' : 'Maximum Demand Peak'}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isAr
              ? `سجل يوم (${peakRecord?.safarDay || '12 صفر'}) أعلى معدل لتقديم الخدمات والمأكولات والماء.`
              : `Day (${peakRecord?.safarDay || '12 Safar'}) reached peak beneficiary volume.`}
          </p>
          <div className="bg-amber-500/10 rounded-xl p-3 text-center border border-amber-500/20">
            <span className="text-xs text-amber-800 dark:text-amber-300 font-semibold block">
              {isAr ? 'إجمالي مستفيدي يوم الذروة' : 'Peak Day Beneficiaries'}
            </span>
            <span className="text-2xl font-black text-amber-600 dark:text-amber-400">
              {fmt(maxDayTotal)}
            </span>
          </div>
        </div>

        {/* Highlight 2: Water & Food Consumption Balance */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="p-2 bg-blue-500/10 text-blue-600 rounded-xl">
              <Zap className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/50 px-2.5 py-1 rounded-full">
              {isAr ? 'معدل المياه/الوجبات' : 'Water/Meal Ratio'}
            </span>
          </div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            {isAr ? 'كفاءة توزيع المياه' : 'Water Supply Efficiency'}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isAr
              ? `يتم توزيع ما معدله ${waterPerPerson} قدح ماء مقابل كل وجبة طعام أو سكن.`
              : `Average of ${waterPerPerson} water cups served per meal/housing beneficiary.`}
          </p>
          <div className="bg-blue-500/10 rounded-xl p-3 text-center border border-blue-500/20">
            <span className="text-xs text-blue-800 dark:text-blue-300 font-semibold block">
              {isAr ? 'إجمالي أقدام المياه الموزعة' : 'Total Cups Served'}
            </span>
            <span className="text-2xl font-black text-blue-600 dark:text-blue-400">
              {fmt(metrics.totalWaterCups)}
            </span>
          </div>
        </div>

        {/* Highlight 3: Sanitation Load Split */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="p-2 bg-purple-500/10 text-purple-600 rounded-xl">
              <PieChart className="w-5 h-5" />
            </span>
            <span className="text-xs font-bold text-purple-600 bg-purple-50 dark:bg-purple-950/50 px-2.5 py-1 rounded-full">
              {isAr ? 'توازن صحي' : 'Sanitation Balance'}
            </span>
          </div>
          <h4 className="font-bold text-slate-900 dark:text-white text-base">
            {isAr ? 'مقارنة الخدمات الصحية' : 'Sanitation Demographics'}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isAr
              ? `نسبة مستفيدي مجاميع الرجال (${menSanitPercent}%) مقابل النساء (${womenSanitPercent}%).`
              : `Restroom beneficiaries: Men (${menSanitPercent}%) vs Women (${womenSanitPercent}%).`}
          </p>

          <div className="space-y-1.5 pt-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-purple-600">{isAr ? 'رجال' : 'Men'}: {menSanitPercent}%</span>
              <span className="text-pink-600">{isAr ? 'نساء' : 'Women'}: {womenSanitPercent}%</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden flex">
              <div className="bg-purple-600 h-full" style={{ width: `${menSanitPercent}%` }} />
              <div className="bg-pink-500 h-full" style={{ width: `${womenSanitPercent}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* Operational Recommendations Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
        <h4 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span>{isAr ? 'التوصيات التشغيلية واللوجستية' : 'Logistical Action Plan Recommendations'}</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3 p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mt-2 shrink-0" />
            <div>
              <p className="font-bold text-xs text-slate-900 dark:text-white">
                {isAr ? 'تعزيز مخزون الوجبات السريعة' : 'Buffer Supply for Meals'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isAr
                  ? 'رفع جاهزية وجبة الغداء والعشاء بنسبة 25% في الأيام الممتدة بين 14 و 20 صفر.'
                  : 'Increase lunch and dinner preparation buffers between Safar 14 and 20.'}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
            <span className="w-2 h-2 rounded-full bg-blue-500 mt-2 shrink-0" />
            <div>
              <p className="font-bold text-xs text-slate-900 dark:text-white">
                {isAr ? 'التبريد ومحطات قدح الماء' : 'Water Chilling & Dispensers'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isAr
                  ? 'تأمين نقاط توزيع مياه إضافية بجانب المجمع الصحي والمبنى الرئيسي للطابق الثاني.'
                  : 'Add extra water distribution points near the restroom complex and 2nd floor.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
