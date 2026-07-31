import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { KPICards } from './components/KPICards';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { DataTable } from './components/DataTable';
import { InsightsPanel } from './components/InsightsPanel';
import { ReportsView } from './components/ReportsView';
import { DataImportExportModal } from './components/DataImportExportModal';
import { DeploymentGuideModal } from './components/DeploymentGuideModal';
import { GoogleSheetsSyncModal } from './components/GoogleSheetsSyncModal';
import { initialServiceRecords } from './data/initialData';
import { calculateMetrics } from './utils/dataHelper';
import { fetchGoogleSheetData } from './utils/googleSheets';
import { ServiceRecord, ViewTab, Language } from './types';
import { Sparkles, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [records, setRecords] = useState<ServiceRecord[]>(() => {
    try {
      const saved = localStorage.getItem('field_service_records_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error loading saved records:', e);
    }
    return initialServiceRecords;
  });

  const [googleSheetUrl, setGoogleSheetUrl] = useState<string>(() => {
    return localStorage.getItem('google_sheet_url_v1') || '';
  });

  const [isExecutiveMode, setIsExecutiveMode] = useState<boolean>(() => {
    return localStorage.getItem('executive_mode_v1') === 'true';
  });

  const [activeTab, setActiveTab] = useState<ViewTab>('dashboard');
  const [lang, setLang] = useState<Language>('ar');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  const [isImportExportOpen, setIsImportExportOpen] = useState(false);
  const [isDeployModalOpen, setIsDeployModalOpen] = useState(false);
  const [isGoogleSheetsModalOpen, setIsGoogleSheetsModalOpen] = useState(false);
  const [isAutoSyncing, setIsAutoSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<string>('');

  // Save records to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('field_service_records_v1', JSON.stringify(records));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [records]);

  // Save Google Sheet URL & Executive Mode
  useEffect(() => {
    localStorage.setItem('google_sheet_url_v1', googleSheetUrl);
  }, [googleSheetUrl]);

  useEffect(() => {
    localStorage.setItem('executive_mode_v1', String(isExecutiveMode));
  }, [isExecutiveMode]);

  // Automatic background refresh from Google Sheet if URL is saved
  useEffect(() => {
    if (googleSheetUrl) {
      setIsAutoSyncing(true);
      fetchGoogleSheetData(googleSheetUrl)
        .then((newRecords) => {
          if (newRecords.length > 0) {
            setRecords(newRecords);
            setSyncStatus(
              lang === 'ar'
                ? `تم المزامنة التلقائية مع جوجل شيت (${newRecords.length} سجل)`
                : `Auto-synced from Google Sheets (${newRecords.length} records)`
            );
          }
        })
        .catch((err) => {
          console.warn('Auto sync Google Sheets warning:', err);
        })
        .finally(() => {
          setIsAutoSyncing(false);
        });
    }
  }, []);

  // Sync dark mode class on <html> element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const metrics = calculateMetrics(records);

  const handleUpdateRecord = (id: string, field: keyof ServiceRecord, value: any) => {
    setRecords((prev) =>
      prev.map((rec) => {
        if (rec.id === id) {
          return { ...rec, [field]: value };
        }
        return rec;
      })
    );
  };

  const handleAddRecord = () => {
    const nextDayNum = records.length + 5;
    const newRecord: ServiceRecord = {
      id: `rec-${Date.now()}`,
      safarDay: `${nextDayNum} صفر`,
      departments: 1000,
      waterCups: 10000,
      breakfast: 2000,
      lunch: 3000,
      dinner: 2500,
      menRestrooms: 1500,
      womenRestrooms: 1500,
      secondFloor: 500,
      housing: 1000,
      internet: 500,
      fruits: 1000,
      iceCream: 500,
      notes: 'يوم خدمة جديد',
    };
    setRecords((prev) => [...prev, newRecord]);
  };

  const handleDeleteRecord = (id: string) => {
    if (records.length <= 1) return;
    setRecords((prev) => prev.filter((r) => r.id !== id));
  };

  const handleResetData = () => {
    setRecords(initialServiceRecords);
  };

  const handleImportRecords = (newRecords: ServiceRecord[]) => {
    setRecords(newRecords);
  };

  const handleSyncGoogleSheets = (newRecords: ServiceRecord[], sheetUrl: string) => {
    setRecords(newRecords);
    setGoogleSheetUrl(sheetUrl);
    setSyncStatus(
      lang === 'ar'
        ? `تم تحديث البيانات المباشرة بنجاح من جوجل شيت (${newRecords.length} سجل)`
        : `Successfully updated ${newRecords.length} records from Google Sheets`
    );
  };

  const isAr = lang === 'ar';

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200"
    >
      {/* App Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        setLang={setLang}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        onOpenImportExport={() => setIsImportExportOpen(true)}
        onOpenDeployModal={() => setIsDeployModalOpen(true)}
        onOpenGoogleSheetsModal={() => setIsGoogleSheetsModalOpen(true)}
        onAddNewRow={handleAddRecord}
        isExecutiveMode={isExecutiveMode}
        isGoogleSheetsConnected={!!googleSheetUrl}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Sync Status Banner */}
        {syncStatus && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs flex items-center justify-between no-print animate-in fade-in duration-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{syncStatus}</span>
            </div>
            <button
              onClick={() => setSyncStatus('')}
              className="text-xs text-emerald-600 hover:underline font-bold"
            >
              {isAr ? 'إغلاق' : 'Dismiss'}
            </button>
          </div>
        )}

        {/* Executive Mode Info Notice */}
        {isExecutiveMode && (
          <div className="p-3.5 bg-slate-900 text-white rounded-xl text-xs flex items-center justify-between no-print shadow-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                {isAr
                  ? 'الموقع حالياً في وضع "العرض التنفيذي والتقارير فقط". يتم عرض النتائج الإحصائية ومخرجات التقرير المزامنة مباشرة مع Google Sheets.'
                  : 'Operating in Executive Results-Only mode. Displaying live synced analytics & reports.'}
              </span>
            </div>
            <button
              onClick={() => setIsGoogleSheetsModalOpen(true)}
              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold rounded-lg transition-colors shrink-0"
            >
              {isAr ? 'إعدادات الجلب' : 'Sync Config'}
            </button>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <KPICards metrics={metrics} recordsCount={records.length} lang={lang} />
            <AnalyticsCharts records={records} metrics={metrics} lang={lang} />
          </div>
        )}

        {!isExecutiveMode && activeTab === 'table' && (
          <div className="animate-in fade-in duration-200">
            <DataTable
              records={records}
              onUpdateRecord={handleUpdateRecord}
              onAddRecord={handleAddRecord}
              onDeleteRecord={handleDeleteRecord}
              onResetData={handleResetData}
              lang={lang}
            />
          </div>
        )}

        {activeTab === 'insights' && (
          <div className="animate-in fade-in duration-200">
            <InsightsPanel records={records} metrics={metrics} lang={lang} />
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="animate-in fade-in duration-200">
            <ReportsView records={records} metrics={metrics} lang={lang} />
          </div>
        )}
      </main>

      {/* Modals */}
      <GoogleSheetsSyncModal
        isOpen={isGoogleSheetsModalOpen}
        onClose={() => setIsGoogleSheetsModalOpen(false)}
        onSyncRecords={handleSyncGoogleSheets}
        currentSheetUrl={googleSheetUrl}
        isExecutiveMode={isExecutiveMode}
        setIsExecutiveMode={setIsExecutiveMode}
        lang={lang}
      />

      <DataImportExportModal
        isOpen={isImportExportOpen}
        onClose={() => setIsImportExportOpen(false)}
        records={records}
        onImportRecords={handleImportRecords}
        lang={lang}
      />

      <DeploymentGuideModal
        isOpen={isDeployModalOpen}
        onClose={() => setIsDeployModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
