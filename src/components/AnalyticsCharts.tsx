import React, { useState } from 'react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { ServiceRecord, MetricSummary, Language } from '../types';
import { getFormattedNumber } from '../utils/dataHelper';
import { BarChart3, LineChart, PieChart as PieIcon, Layers } from 'lucide-react';

interface AnalyticsChartsProps {
  records: ServiceRecord[];
  metrics: MetricSummary;
  lang: Language;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ records, metrics, lang }) => {
  const isAr = lang === 'ar';
  const isFa = lang === 'fa';
  const isEn = lang === 'en';
  const fmt = (val: number) => getFormattedNumber(val, lang);
  const [trendChartType, setTrendChartType] = useState<'area' | 'bar'>('area');

  const getDailyTotalLabel = () => (isFa ? 'مجموع روزانه' : isEn ? 'Daily Total' : 'إجمالي اليوم');
  const getWaterLabel = () => (isFa ? 'آب' : isEn ? 'Water' : 'الماء');
  const getFoodLabel = () => (isFa ? 'غذا' : isEn ? 'Food' : 'الطعام');
  const getHousingLabel = () => (isFa ? 'اسکان' : isEn ? 'Housing' : 'السكن');
  const getSanitationLabel = () => (isFa ? 'بهداشت' : isEn ? 'Sanitation' : 'المجاميع الصحية');

  // Chart 1: Daily Trend Data
  const trendData = records.map((r) => {
    const foodTotal = r.breakfast + r.lunch + r.dinner + r.fruits + r.iceCream;
    const sanitTotal = r.menRestrooms + r.womenRestrooms;
    const housingTotal = r.housing + r.secondFloor;
    const totalDayBeneficiaries =
      r.departments + r.waterCups + foodTotal + sanitTotal + housingTotal + r.internet;

    return {
      name: r.safarDay,
      [getDailyTotalLabel()]: totalDayBeneficiaries,
      [getWaterLabel()]: r.waterCups,
      [getFoodLabel()]: foodTotal,
      [getHousingLabel()]: housingTotal,
      [getSanitationLabel()]: sanitTotal,
    };
  });

  // Chart 2: Meal Breakdown Data
  const mealsData = [
    { name: isFa ? 'صبحانه' : isEn ? 'Breakfast' : 'الفطور', value: metrics.totalBreakfast, color: '#f59e0b' },
    { name: isFa ? 'ناهار' : isEn ? 'Lunch' : 'الغداء', value: metrics.totalLunch, color: '#10b981' },
    { name: isFa ? 'شام' : isEn ? 'Dinner' : 'العشاء', value: metrics.totalDinner, color: '#6366f1' },
    { name: isFa ? 'میوه' : isEn ? 'Fruits' : 'الفواكه', value: metrics.totalFruits, color: '#ec4899' },
    { name: isFa ? 'بستنی' : isEn ? 'Ice Cream' : 'الآيس كريم', value: metrics.totalIceCream, color: '#06b6d4' },
  ];

  // Chart 3: Service Type Pie Data
  const pieData = [
    { name: isFa ? 'وعده‌های غذایی' : isEn ? 'Meals' : 'وجبات الطعام', value: metrics.totalFoodMeals, color: '#f59e0b' },
    { name: isFa ? 'لیوان‌های آب' : isEn ? 'Water' : 'أقداح المياه', value: metrics.totalWaterCups, color: '#3b82f6' },
    { name: isFa ? 'بهداشتی' : isEn ? 'Sanitation' : 'المجاميع الصحية', value: metrics.totalSanitation, color: '#a855f7' },
    { name: isFa ? 'اسکان و مأوا' : isEn ? 'Housing' : 'السكن والإيواء', value: metrics.totalHousing, color: '#14b8a6' },
    { name: isFa ? 'بخش‌ها' : isEn ? 'Departments' : 'الأقسام', value: metrics.totalDepartments, color: '#f43f5e' },
    { name: isFa ? 'اینترنت' : isEn ? 'Internet' : 'الإنترنت', value: metrics.totalInternet, color: '#0284c7' },
  ];

  // Custom tooltip formatter
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className={`bg-slate-900/95 text-white p-3 rounded-xl shadow-xl border border-slate-700 text-xs ${isEn ? 'dir-ltr' : 'dir-rtl'}`}>
          <p className="font-bold text-emerald-400 border-b border-slate-700 pb-1 mb-1.5">{label}</p>
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center justify-between gap-4 py-0.5">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
                <span>{entry.name}:</span>
              </span>
              <span className="font-bold font-mono text-emerald-300">{fmt(entry.value)}</span>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Row 1: Main Trend Chart */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {isFa
                  ? 'روند زمانی بهره‌مندان در طول دوره خدمت‌رسانی'
                  : isEn
                  ? 'Service Beneficiaries Daily Trend'
                  : 'المنحنى الزمني للمستفيدين طيلة فترة الخدمة'}
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {isFa
                ? 'پیگیری رشد روزانه خدمات بر اساس روزهای تجمیعی'
                : isEn
                ? 'Daily tracking of aggregated services'
                : 'متابعة النمو اليومي للخدمات حسب الأيام التراكمية'}
            </p>
          </div>

          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setTrendChartType('area')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                trendChartType === 'area'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <LineChart className="w-3.5 h-3.5" />
              <span>{isFa ? 'نمودار مساحتی' : isEn ? 'Area' : 'منحنى مساحي'}</span>
            </button>
            <button
              onClick={() => setTrendChartType('bar')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-medium transition-colors ${
                trendChartType === 'bar'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>{isFa ? 'نمودار ستونی' : isEn ? 'Bar' : 'أعمدة بيانية'}</span>
            </button>
          </div>
        </div>

        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {trendChartType === 'area' ? (
              <AreaChart data={trendData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.05} />
                  </linearGradient>
                  <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Area
                  type="monotone"
                  dataKey={getDailyTotalLabel()}
                  stroke="#10b981"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorTotal)"
                />
                <Area
                  type="monotone"
                  dataKey={getWaterLabel()}
                  stroke="#3b82f6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorWater)"
                />
              </AreaChart>
            ) : (
              <BarChart data={trendData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${v / 1000}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey={getFoodLabel()} fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey={getWaterLabel()} fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <Bar dataKey={getSanitationLabel()} fill="#a855f7" radius={[4, 4, 0, 0]} />
                <Bar dataKey={getHousingLabel()} fill="#14b8a6" radius={[4, 4, 0, 0]} />
              </BarChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Row 2: Grid of Two Secondary Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 2: Meal Category Breakdown */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-amber-500" />
                <span>
                  {isFa
                    ? 'تفکیک وعده‌های پذیرایی و غذا'
                    : isEn
                    ? 'Meals & Catering Breakdown'
                    : 'توزيع وجبات الضيافة والتغذية'}
                </span>
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isFa
                  ? 'مقایسه مجموع صبحانه، ناهار، شام، میوه و بستنی'
                  : isEn
                  ? 'Comparison of breakfast, lunch, dinner & refreshments'
                  : 'مقارنة إجمالي الفطور، الغداء، العشاء والفواكه'}
              </p>
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mealsData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis type="number" stroke="#94a3b8" fontSize={11} tickFormatter={(v) => `${v / 1000}k`} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} tickLine={false} width={80} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                  {mealsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Service Distribution Pie */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <PieIcon className="w-4 h-4 text-purple-500" />
                <span>
                  {isFa
                    ? 'درصد سهم هر نوع خدمت'
                    : isEn
                    ? 'Service Categories Share'
                    : 'النسبة المئوية لكل نوع خدمة'}
                </span>
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {isFa
                  ? 'سهم هر بخش خدماتی از کل دستاورد عملیاتی'
                  : isEn
                  ? 'Proportions of operational output'
                  : 'حصة كل قطاع خدمي من إجمالي الإنجاز'}
              </p>
            </div>
          </div>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-pie-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
