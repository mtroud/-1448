import React, { useState } from 'react';
import { ServiceRecord, Language } from '../types';
import { exportToCSV, parseCSVInput } from '../utils/dataHelper';
import { X, Download, Upload, FileText, Check, FileSpreadsheet, AlertCircle } from 'lucide-react';

interface DataImportExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  records: ServiceRecord[];
  onImportRecords: (newRecords: ServiceRecord[]) => void;
  lang: Language;
}

export const DataImportExportModal: React.FC<DataImportExportModalProps> = ({
  isOpen,
  onClose,
  records,
  onImportRecords,
  lang,
}) => {
  const isAr = lang === 'ar';
  const isFa = lang === 'fa';
  const [pasteText, setPasteText] = useState('');
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleDownloadCSV = () => {
    const csvContent = exportToCSV(records);
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `service_analytics_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadJSON = () => {
    const jsonContent = JSON.stringify(records, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `service_data_${Date.now()}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const content = evt.target?.result as string;
      if (content) {
        try {
          const parsed = parseCSVInput(content);
          if (parsed.length > 0) {
            onImportRecords(parsed);
            onClose();
          } else {
            setErrorMsg(
              isFa
                ? 'فایل CSV خوانده نشد، لطفاً فرمت را بررسی کنید'
                : isAr
                ? 'تعذر قراءة ملف CSV، يرجى التأكد من التنسيق'
                : 'Invalid CSV structure'
            );
          }
        } catch (err) {
          setErrorMsg(
            isFa
              ? 'خطا در خواندن فایل'
              : isAr
              ? 'حدث خطأ أثناء تحليل الملف'
              : 'Error parsing file'
          );
        }
      }
    };
    reader.readAsText(file);
  };

  const handleImportText = () => {
    if (!pasteText.trim()) return;
    try {
      const parsed = parseCSVInput(pasteText);
      if (parsed.length > 0) {
        onImportRecords(parsed);
        onClose();
      } else {
        setErrorMsg(
          isFa
            ? 'هیچ سطر معتبری یافت نشد'
            : isAr
            ? 'لم يتم العثور على أسطر صالحة'
            : 'No valid lines parsed'
        );
      }
    } catch (err) {
      setErrorMsg(
        isFa
          ? 'از صحت فرمت متن وارد شده مطمئن شوید'
          : isAr
          ? 'تأكد من تنسيق النص المدخل'
          : 'Parse error'
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 dir-rtl">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              {isFa
                ? 'مدیریت و خروجی فایل‌های داده (CSV / JSON)'
                : isAr
                ? 'إدارة وتصدير ملفات البيانات (CSV / JSON)'
                : 'Import & Export Data Files'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 rounded-xl text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Section 1: Export Buttons */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            {isFa
              ? 'دانلود رکوردهای فعلی:'
              : isAr
              ? 'تنزيل السجلات الحالية:'
              : 'Download Current Dataset:'}
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleDownloadCSV}
              className="flex items-center justify-center gap-2 py-2.5 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{isFa ? 'دانلود CSV (فایل اکسل)' : isAr ? 'تنزيل CSV (ملف إكسل)' : 'Download CSV'}</span>
            </button>
            <button
              onClick={handleDownloadJSON}
              className="flex items-center justify-center gap-2 py-2.5 px-3 bg-slate-800 hover:bg-slate-900 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
            >
              <FileText className="w-4 h-4" />
              <span>{isFa ? 'دانلود JSON' : isAr ? 'تنزيل JSON' : 'Download JSON'}</span>
            </button>
          </div>
        </div>

        {/* Section 2: Upload CSV File */}
        <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            {isFa
              ? 'آپلود فایل CSV از سیستم:'
              : isAr
              ? 'رفع ملف CSV من جهازك:'
              : 'Upload CSV file from computer:'}
          </label>
          <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-300 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 rounded-xl cursor-pointer bg-slate-50 dark:bg-slate-800/40 transition-colors">
            <Upload className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mb-1" />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {isFa ? 'برای انتخاب فایل CSV کلیک کنید' : isAr ? 'اضغط لاختيار ملف CSV' : 'Click to select CSV file'}
            </span>
            <input type="file" accept=".csv" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        {/* Section 3: Paste CSV text directly */}
        <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
            {isFa
              ? 'یا جای‌گذاری مستقیم متن CSV در اینجا:'
              : isAr
              ? 'أو لصق محتوى CSV مباشرة هنا:'
              : 'Or paste raw CSV text:'}
          </label>
          <textarea
            rows={3}
            value={pasteText}
            onChange={(e) => setPasteText(e.target.value)}
            placeholder={
              isFa
                ? 'صفر,بخش‌ها,لیوان آب,ناهار,شام...'
                : isAr
                ? 'صفر,الاقسام,قدح ماء,غداء,عشاء...'
                : 'Raw CSV text...'
            }
            className="w-full p-2.5 bg-slate-50 dark:bg-slate-800 text-xs border border-slate-200 dark:border-slate-700 rounded-xl font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button
            onClick={handleImportText}
            disabled={!pasteText.trim()}
            className="w-full py-2 bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 text-white font-semibold text-xs rounded-xl transition-colors"
          >
            {isFa ? 'وارد کردن داده‌های جای‌گذاری شده' : isAr ? 'استيراد البيانات الملصقة' : 'Import Pasted Data'}
          </button>
        </div>
      </div>
    </div>
  );
};
