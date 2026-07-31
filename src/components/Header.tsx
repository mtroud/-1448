import React from 'react';
import {
  LayoutDashboard,
  TableProperties,
  BrainCircuit,
  FileSpreadsheet,
  Download,
  Upload,
  Printer,
  Globe,
  Sun,
  Moon,
  Rocket,
  PlusCircle,
} from 'lucide-react';
import { ViewTab, Language } from '../types';

interface HeaderProps {
  activeTab: ViewTab;
  setActiveTab: (tab: ViewTab) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  onOpenImportExport: () => void;
  onOpenDeployModal: () => void;
  onOpenGoogleSheetsModal: () => void;
  onAddNewRow: () => void;
  isExecutiveMode: boolean;
  isGoogleSheetsConnected: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  lang,
  setLang,
  isDarkMode,
  setIsDarkMode,
  onOpenImportExport,
  onOpenDeployModal,
  onOpenGoogleSheetsModal,
  onAddNewRow,
  isExecutiveMode,
  isGoogleSheetsConnected,
}) => {
  const isAr = lang === 'ar';

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-200 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Branding */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20 font-bold text-lg">
              📊
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white tracking-tight leading-none">
                  {isAr ? 'منظومة تحليلات الخدمات الميدانية' : 'Field Services Analytics'}
                </h1>
                {isExecutiveMode && (
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-bold rounded-full">
                    {isAr ? 'تقرير ومخرجات فقط' : 'Results Only'}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                {isAr ? 'متابعة وإدارة المستفيدين والمواكب' : 'Pilgrimage & Service Complex Operational Hub'}
              </p>
            </div>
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
              {isAr ? 'لوحة التحليلات' : 'Dashboard'}
            </button>

            {!isExecutiveMode && (
              <button
                onClick={() => setActiveTab('table')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === 'table'
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
                }`}
              >
                <TableProperties className="w-4 h-4" />
                {isAr ? 'إدخال وتعديل البيانات' : 'Data Entry'}
              </button>
            )}

            <button
              onClick={() => setActiveTab('insights')}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'insights'
                  ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-700/50'
              }`}
            >
              <BrainCircuit className="w-4 h-4" />
              {isAr ? 'تحليلات ذكية' : 'Insights'}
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
              {isAr ? 'التقرير الرسمي' : 'Official Report'}
            </button>
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            {/* Google Sheets Sync Button */}
            <button
              onClick={onOpenGoogleSheetsModal}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-all shadow-xs border ${
                isGoogleSheetsConnected
                  ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-700'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700 border-transparent'
              }`}
              title={isAr ? 'إدخال البيانات عبر جوجل شيت' : 'Connect Google Sheets'}
            >
              <span className="text-sm">🟢</span>
              <span className="hidden sm:inline">
                {isGoogleSheetsConnected
                  ? isAr
                    ? 'متصل بجوجل شيت'
                    : 'Google Sheets Connected'
                  : isAr
                  ? 'ربط جوجل شيت'
                  : 'Google Sheets'}
              </span>
            </button>

            {!isExecutiveMode && (
              <button
                onClick={onAddNewRow}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs rounded-lg transition-colors shadow-xs"
                title={isAr ? 'إضافة سجل جديد' : 'Add New Record'}
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>{isAr ? 'إضافة يوم' : 'Add Record'}</span>
              </button>
            )}

            <button
              onClick={onOpenImportExport}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
              title={isAr ? 'استيراد وتصدير CSV' : 'Import / Export CSV'}
            >
              <Upload className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="hidden sm:inline">{isAr ? 'ملف CSV' : 'CSV File'}</span>
            </button>

            <button
              onClick={onOpenDeployModal}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-teal-500 to-emerald-600 text-white text-xs font-semibold rounded-lg shadow-xs hover:opacity-95 transition-all"
              title={isAr ? 'كيفية النشر على Vercel أو Netlify' : 'Deploy to Vercel/Netlify'}
            >
              <Rocket className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isAr ? 'رفع الموقع' : 'Deploy'}</span>
            </button>

            {/* Print button */}
            <button
              onClick={() => window.print()}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title={isAr ? 'طباعة التقرير' : 'Print Report'}
            >
              <Printer className="w-4 h-4" />
            </button>

            {/* Language switch */}
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors border border-slate-200 dark:border-slate-700"
              title="تغيير اللغة / Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-teal-600" />
              <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            {/* Theme switcher */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              title={isAr ? 'تغيير المظهر' : 'Toggle Theme'}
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
            <span>{isAr ? 'الرئيسية' : 'Dashboard'}</span>
          </button>
          {!isExecutiveMode && (
            <button
              onClick={() => setActiveTab('table')}
              className={`flex flex-col items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg ${
                activeTab === 'table' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500'
              }`}
            >
              <TableProperties className="w-4 h-4" />
              <span>{isAr ? 'إدخال البيانات' : 'Data Entry'}</span>
            </button>
          )}
          <button
            onClick={() => setActiveTab('insights')}
            className={`flex flex-col items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg ${
              activeTab === 'insights' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500'
            }`}
          >
            <BrainCircuit className="w-4 h-4" />
            <span>{isAr ? 'تحليلات' : 'Insights'}</span>
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`flex flex-col items-center gap-1 px-3 py-1 text-xs font-medium rounded-lg ${
              activeTab === 'reports' ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-slate-500'
            }`}
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>{isAr ? 'تقرير' : 'Report'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
