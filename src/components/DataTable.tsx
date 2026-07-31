import React, { useState } from 'react';
import { ServiceRecord, Language } from '../types';
import { formatNumber, formatNumberEn } from '../utils/dataHelper';
import {
  Plus,
  Trash2,
  RotateCcw,
  Search,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  FileSpreadsheet,
} from 'lucide-react';

interface DataTableProps {
  records: ServiceRecord[];
  onUpdateRecord: (id: string, field: keyof ServiceRecord, value: any) => void;
  onAddRecord: () => void;
  onDeleteRecord: (id: string) => void;
  onResetData: () => void;
  lang: Language;
}

export const DataTable: React.FC<DataTableProps> = ({
  records,
  onUpdateRecord,
  onAddRecord,
  onDeleteRecord,
  onResetData,
  lang,
}) => {
  const isAr = lang === 'ar';
  const fmt = isAr ? formatNumber : formatNumberEn;
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRecords = records.filter(
    (r) =>
      r.safarDay.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.notes || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden space-y-4 p-4 sm:p-6">
      {/* Top Table Control Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {isAr ? 'جدول إدخال وتعديل بيانات الخدمة الميدانية' : 'Field Operations Data Entry & Grid'}
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {isAr
              ? 'يمكنك تعديل أي رقم مباشرة داخل الخلايا وتتحدث التحليلات والرسوم البيانية فوراً'
              : 'Direct live cell editing — charts and totals automatically update'}
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
          {/* Search box */}
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute right-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={isAr ? 'بحث باليوم أو الملاحظات...' : 'Search day or notes...'}
              className="w-full pr-9 pl-3 py-1.5 bg-slate-50 dark:bg-slate-800 text-xs border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <button
            onClick={onAddRecord}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs rounded-xl transition-colors shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'إضافة يوم جديد' : 'Add Day'}</span>
          </button>

          <button
            onClick={onResetData}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-medium text-xs rounded-xl border border-slate-200 dark:border-slate-700 transition-colors"
            title={isAr ? 'استعادة البيانات الأصلية' : 'Reset default data'}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{isAr ? 'إعادة ضبط' : 'Reset'}</span>
          </button>
        </div>
      </div>

      {/* Responsive Horizontal Scroll Table Container */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-xs text-right text-slate-700 dark:text-slate-200 border-collapse">
          <thead className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700 sticky top-0 z-10">
            <tr>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[110px]">
                {isAr ? 'صفر / اليوم' : 'Day'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[90px] bg-rose-50/50 dark:bg-rose-950/20">
                {isAr ? 'الأقسام' : 'Depts'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[95px] bg-blue-50/50 dark:bg-blue-950/20">
                {isAr ? 'قدح ماء' : 'Water Cups'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[90px] bg-amber-50/50 dark:bg-amber-950/20">
                {isAr ? 'الفطور' : 'Breakfast'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[90px] bg-amber-50/50 dark:bg-amber-950/20">
                {isAr ? 'غداء' : 'Lunch'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[90px] bg-amber-50/50 dark:bg-amber-950/20">
                {isAr ? 'عشاء' : 'Dinner'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[85px] bg-amber-50/50 dark:bg-amber-950/20">
                {isAr ? 'فواكه' : 'Fruits'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[85px] bg-amber-50/50 dark:bg-amber-950/20">
                {isAr ? 'ايس كريم' : 'Ice Cream'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[95px] bg-purple-50/50 dark:bg-purple-950/20">
                {isAr ? 'صحيات رجال' : 'Men Rest'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[95px] bg-purple-50/50 dark:bg-purple-950/20">
                {isAr ? 'صحيات نساء' : 'Women Rest'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[90px] bg-teal-50/50 dark:bg-teal-950/20">
                {isAr ? 'سكن' : 'Housing'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[95px] bg-teal-50/50 dark:bg-teal-950/20">
                {isAr ? 'الطابق الثاني' : '2nd Floor'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[90px] bg-sky-50/50 dark:bg-sky-950/20">
                {isAr ? 'انترينت' : 'WiFi'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[120px] bg-emerald-100/70 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-extrabold">
                {isAr ? 'إجمالي اليوم' : 'Day Total'}
              </th>
              <th className="p-3 text-center border-l border-slate-200 dark:border-slate-700 min-w-[140px]">
                {isAr ? 'ملاحظات' : 'Notes'}
              </th>
              <th className="p-3 text-center min-w-[60px]">{isAr ? 'إجراء' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredRecords.map((r, idx) => {
              const foodTotal = r.breakfast + r.lunch + r.dinner + r.fruits + r.iceCream;
              const sanitTotal = r.menRestrooms + r.womenRestrooms;
              const housingTotal = r.housing + r.secondFloor;
              const rowTotal =
                r.departments + r.waterCups + foodTotal + sanitTotal + housingTotal + r.internet;

              const isPeak = rowTotal > 150000;

              return (
                <tr
                  key={r.id}
                  className={`hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors ${
                    isPeak ? 'bg-amber-50/30 dark:bg-amber-950/10' : idx % 2 === 0 ? 'bg-white dark:bg-slate-900' : 'bg-slate-50/30 dark:bg-slate-800/30'
                  }`}
                >
                  {/* Safar Day Input */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800 font-bold">
                    <input
                      type="text"
                      value={r.safarDay}
                      onChange={(e) => onUpdateRecord(r.id, 'safarDay', e.target.value)}
                      className="w-full text-center py-1 px-1 bg-transparent font-semibold text-slate-900 dark:text-white rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </td>

                  {/* Departments */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.departments || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'departments', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-rose-500"
                    />
                  </td>

                  {/* Water Cups */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.waterCups || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'waterCups', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                  </td>

                  {/* Breakfast */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.breakfast || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'breakfast', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </td>

                  {/* Lunch */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.lunch || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'lunch', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </td>

                  {/* Dinner */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.dinner || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'dinner', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </td>

                  {/* Fruits */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.fruits || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'fruits', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </td>

                  {/* Ice Cream */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.iceCream || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'iceCream', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </td>

                  {/* Men Restrooms */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.menRestrooms || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'menRestrooms', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    />
                  </td>

                  {/* Women Restrooms */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.womenRestrooms || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'womenRestrooms', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-purple-500"
                    />
                  </td>

                  {/* Housing */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.housing || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'housing', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </td>

                  {/* Second Floor */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.secondFloor || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'secondFloor', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-teal-500"
                    />
                  </td>

                  {/* Internet */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="number"
                      value={r.internet || 0}
                      onChange={(e) => onUpdateRecord(r.id, 'internet', Number(e.target.value))}
                      className="w-full text-center py-1 px-1 bg-transparent font-mono rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-500"
                    />
                  </td>

                  {/* Calculated Day Grand Total */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800 text-center font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50/50 dark:bg-emerald-950/30">
                    {fmt(rowTotal)}
                  </td>

                  {/* Notes */}
                  <td className="p-1.5 border-l border-slate-200 dark:border-slate-800">
                    <input
                      type="text"
                      value={r.notes || ''}
                      onChange={(e) => onUpdateRecord(r.id, 'notes', e.target.value)}
                      placeholder={isAr ? 'ملاحظة...' : 'Note...'}
                      className="w-full py-1 px-2 bg-transparent text-xs rounded focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </td>

                  {/* Delete button */}
                  <td className="p-1.5 text-center">
                    <button
                      onClick={() => onDeleteRecord(r.id)}
                      className="p-1 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded transition-colors"
                      title={isAr ? 'حذف السجل' : 'Delete Record'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
