import React from 'react';
import {
  LayoutDashboard,
  BrainCircuit,
  FileSpreadsheet,
  Upload,
  Printer,
  Globe,
  Sun,
  Moon,
} from 'lucide-react';
import { ViewTab, Language } from '../types';
import { Logo } from './Logo';

interface HeaderProps {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  onOpenImportExport: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  lang,
  setLang,
  isDarkMode,
  setIsDarkMode,
  onOpenImportExport,
}) => {
  const isAr = lang === 'ar';
  const isFa = lang === 'fa';
  const isEn = lang === 'en';

  const languages: { code: Language; name: string; flag: string }[] = [
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'fa', name: 'فارسی', flag: '🇮🇷' },
  ];

  const getDashboardLabel = () => {
    if (isFa) return 'داشبورد تحلیل‌ها';
    if (isEn) return 'Dashboard';
    return 'لوحة التحليلات';
  };

  const getInsightsLabel = () => {
    if (isFa) return 'تحلیل‌های هوشمند';
    if (isEn) return 'Insights';
    return 'تحليلات ذكية';
  };

  const getReportsLabel = () => {
    if (isFa) return 'گزارش رسمی';
    if (isEn) return 'Official Report';
    return 'التقرير الرسمي';
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Official Branding with Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <Logo size="md" showSubtitle={true} lang={lang} />
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              {getDashboardLabel()}
            </button>

            <button
              onClick={() => setActiveTab('insights')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'insights'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <BrainCircuit className="w-4 h-4" />
              {getInsightsLabel()}
            </button>

            <button
              onClick={() => setActiveTab('reports')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'reports'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              {getReportsLabel()}
            </button>
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenImportExport}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
              title={isFa ? 'ورودی و خروجی CSV' : isEn ? 'Import / Export CSV' : 'استيراد وتصدير CSV'}
            >
              <Upload className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden sm:inline">
                {isFa ? 'فایل CSV' : isEn ? 'CSV File' : 'ملف CSV'}
              </span>
            </button>

            {/* Print button */}
            <button
              onClick={() => window.print()}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title={isFa ? 'چاپ گزارش' : isEn ? 'Print Report' : 'طباعة التقرير'}
            >
              <Printer className="w-4 h-4" />
            </button>

            {/* 3-Language Selector Pills */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-bold">
              {languages.map((item) => (
                <button
                  key={item.code}
                  onClick={() => setLang(item.code)}
                  className={`px-2 py-1 rounded-md transition-all ${
                    lang === item.code
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                  title={item.name}
                >
                  <span className="text-[11px]">{item.name}</span>
                </button>
              ))}
            </div>

            {/* Theme switcher */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title={isFa ? 'تغییر حالت شب/روز' : isEn ? 'Toggle Theme' : 'تغيير المظهر'}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>
          </div>
        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-slate-200/60 dark:border-slate-800">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex flex-col items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg ${
              activeTab === 'dashboard' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>{isFa ? 'اصلی' : isAr ? 'الرئيسية' : 'Dashboard'}</span>
          </button>
          <button
            onClick={() => setActiveTab('insights')}
            className={`flex flex-col items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg ${
              activeTab === 'insights' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500'
            }`}
          >
            <BrainCircuit className="w-4 h-4" />
            <span>{isFa ? 'تحلیل‌ها' : isAr ? 'تحليلات' : 'Insights'}</span>
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`flex flex-col items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg ${
              activeTab === 'reports' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{isFa ? 'گزارش' : isAr ? 'تقرير' : 'Report'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
