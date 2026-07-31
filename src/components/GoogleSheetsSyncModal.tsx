import React, { useState } from 'react';
import { ServiceRecord, Language } from '../types';
import { fetchGoogleSheetData } from '../utils/googleSheets';
import {
  X,
  FileSpreadsheet,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Link2,
  HelpCircle,
  Eye,
  EyeOff,
  Sparkles,
} from 'lucide-react';

interface GoogleSheetsSyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSyncRecords: (records: ServiceRecord[], sheetUrl: string) => void;
  currentSheetUrl: string;
  isExecutiveMode: boolean;
  setIsExecutiveMode: (executive: boolean) => void;
  lang: Language;
}

export const GoogleSheetsSyncModal: React.FC<GoogleSheetsSyncModalProps> = ({
  isOpen,
  onClose,
  onSyncRecords,
  currentSheetUrl,
  isExecutiveMode,
  setIsExecutiveMode,
  lang,
}) => {
  const isAr = lang === 'ar';
  const [sheetInput, setSheetInput] = useState(currentSheetUrl);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSync = async () => {
    if (!sheetInput.trim()) {
      setErrorMsg(isAr ? 'يرجى إدخال رابط جدول بيانات جوجل' : 'Please enter a Google Sheet URL');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const records = await fetchGoogleSheetData(sheetInput);
      onSyncRecords(records, sheetInput);
      setSuccessMsg(
        isAr
          ? `تم ربط وتحديث ${records.length} سجل بنجاح من جدول بيانات جوجل!`
          : `Successfully synced ${records.length} records from Google Sheets!`
      );
    } catch (err: any) {
      setErrorMsg(
        err.message || (isAr ? 'حدث خطأ أثناء جلب البيانات' : 'Error fetching Google Sheet data')
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 dir-rtl">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              📊
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {isAr ? 'ربط مباشر مع جدول بيانات جوجل (Google Sheets)' : 'Google Sheets Direct Sync'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {isAr ? 'إدخال البيانات في جوجل شيت وعرض النتائج فقط في الموقع' : 'Enter data in Sheets & display results only'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Messages */}
        {errorMsg && (
          <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Executive Mode Toggle Option */}
        <div className="p-4 bg-emerald-500/10 dark:bg-emerald-950/30 border border-emerald-500/20 rounded-2xl flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-xs text-emerald-900 dark:text-emerald-300">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>{isAr ? 'وضع العرض التنفيذي (إظهار النتائج والتقرير فقط)' : 'Executive Results-Only View'}</span>
            </div>
            <p className="text-[11px] text-emerald-700 dark:text-emerald-400 leading-normal">
              {isAr
                ? 'إخفاء تبويب إدخال وتعديل البيانات بحيث يعرض الموقع اللوحة والتحليلات والتقرير الرسمي فقط للمشاهدين.'
                : 'Hide manual data entry grid so visitors see only charts, analytics, and official report.'}
            </p>
          </div>

          <button
            onClick={() => setIsExecutiveMode(!isExecutiveMode)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              isExecutiveMode
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {isExecutiveMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{isExecutiveMode ? (isAr ? 'مُفعّل (نتائج فقط)' : 'Active (Results Only)') : (isAr ? 'تعطيل' : 'Disabled')}</span>
          </button>
        </div>

        {/* Google Sheet URL Input */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
            <Link2 className="w-4 h-4 text-emerald-600" />
            <span>{isAr ? 'رابط جدول بيانات جوجل (Google Sheets URL):' : 'Google Sheets URL or Sheet ID:'}</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={sheetInput}
              onChange={(e) => setSheetInput(e.target.value)}
              placeholder="https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKv..."
              className="flex-1 p-2.5 bg-slate-50 dark:bg-slate-800 text-xs border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono"
            />
            <button
              onClick={handleSync}
              disabled={loading}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center gap-1.5 shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span>{loading ? (isAr ? 'جاري الجلب...' : 'Syncing...') : (isAr ? 'مزامنة وتحديث' : 'Sync Now')}</span>
            </button>
          </div>
        </div>

        {/* Step-by-Step Instructions */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
          <h4 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-teal-600" />
            <span>{isAr ? 'خطوات ربط جدول بيانات جوجل بسرعة:' : 'Quick setup steps for Google Sheets:'}</span>
          </h4>
          <ol className="list-decimal list-inside text-xs text-slate-600 dark:text-slate-300 space-y-1.5 pr-2 leading-relaxed">
            <li>
              {isAr
                ? 'افتح جدول بيانات جوجل (Google Sheet) الخاص بك والذي يحتوي على بيانات الخدمات.'
                : 'Open your Google Sheet containing service metrics.'}
            </li>
            <li>
              {isAr
                ? 'اضغط زر (مشاركة Share) أعلى اليسار، واختر (أي شخص لديه الرابط يمكنه العرض Anyone with the link can view).'
                : 'Click Share -> Set permission to "Anyone with the link can view".'}
            </li>
            <li>
              {isAr
                ? 'انسخ رابط الصفحة من المتصفح والصقه في الصندوق أعلاه واضغط "مزامنة وتحديث".'
                : 'Copy the URL from your browser address bar and paste it above.'}
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
};
