import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { KPICards } from './components/KPICards';
import { AnalyticsCharts } from './components/AnalyticsCharts';
import { InsightsPanel } from './components/InsightsPanel';
import { ReportsView } from './components/ReportsView';
import { DataImportExportModal } from './components/DataImportExportModal';
import { initialServiceRecords } from './data/initialData';
import { calculateMetrics } from './utils/dataHelper';
import { fetchGoogleSheetData, DEFAULT_GOOGLE_SHEET_URL } from './utils/googleSheets';
import { ServiceRecord, ViewTab, Language } from './types';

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

  const [activeTab, setActiveTab] = useState<ViewTab>('dashboard');
  const [lang, setLang] = useState<Language>('ar');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isImportExportOpen, setIsImportExportOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  // Automatically fetch fresh live data from default Google Sheet on app mount
  useEffect(() => {
    let isMounted = true;
    setIsSyncing(true);
    fetchGoogleSheetData(DEFAULT_GOOGLE_SHEET_URL)
      .then((newRecords) => {
        if (isMounted && newRecords.length > 0) {
          setRecords(newRecords);
        }
      })
      .catch((err) => {
        console.warn('Auto sync Google Sheets on launch warning:', err);
      })
      .finally(() => {
        if (isMounted) setIsSyncing(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Save records to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('field_service_records_v1', JSON.stringify(records));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [records]);

  // Sync dark mode class on <html> element
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const metrics = calculateMetrics(records);

  const handleImportRecords = (newRecords: ServiceRecord[]) => {
    setRecords(newRecords);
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
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <KPICards metrics={metrics} recordsCount={records.length} lang={lang} />
            <AnalyticsCharts records={records} metrics={metrics} lang={lang} />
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
      <DataImportExportModal
        isOpen={isImportExportOpen}
        onClose={() => setIsImportExportOpen(false)}
        records={records}
        onImportRecords={handleImportRecords}
        lang={lang}
      />
    </div>
  );
}
