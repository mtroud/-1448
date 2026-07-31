import React, { useState } from 'react';
import { X, Rocket, Check, Copy, ExternalLink, Globe, Terminal, Layers } from 'lucide-react';
import { Language } from '../types';

interface DeploymentGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const DeploymentGuideModal: React.FC<DeploymentGuideModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const isAr = lang === 'ar';
  const [copiedCmd, setCopiedCmd] = useState(false);

  if (!isOpen) return null;

  const copyBuildCommand = () => {
    navigator.clipboard.writeText('npm run build');
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 dir-rtl">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-teal-500/10 text-teal-600 dark:text-teal-400 flex items-center justify-center">
              <Rocket className="w-4 h-4" />
            </div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              {isAr ? 'دليل النشر على Vercel و Netlify' : 'Deploy to Vercel & Netlify'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {isAr
            ? 'هذه المنظومة مصممة لتعمل كـ SPA متجاوبة مع كافة الشاشات وجاهزة للنشر الفوري بنقرة واحدة على منصات Vercel أو Netlify.'
            : 'Fully optimized for responsive single-page deployment on Vercel or Netlify.'}
        </p>

        {/* Build Command Box */}
        <div className="bg-slate-900 text-slate-100 rounded-xl p-3.5 space-y-2 font-mono text-xs">
          <div className="flex items-center justify-between text-slate-400 text-[11px] font-sans">
            <span className="flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isAr ? 'أمر البناء والتجهيز (Build Command)' : 'Build Command'}</span>
            </span>
            <button
              onClick={copyBuildCommand}
              className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              {copiedCmd ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedCmd ? (isAr ? 'تم النسخ' : 'Copied') : (isAr ? 'نسخ' : 'Copy')}</span>
            </button>
          </div>
          <p className="text-emerald-400 font-bold">$ npm run build</p>
          <p className="text-[11px] text-slate-400 font-sans">
            {isAr ? 'يتم إنشاء مجلد الإنتاج dist جاهزاً للرفع السريع.' : 'Outputs clean production files in dist/'}
          </p>
        </div>

        {/* Platform 1: Vercel */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-2">
              <Globe className="w-4 h-4 text-black dark:text-white" />
              <span>{isAr ? '1. النشر على Vercel (موصى به)' : '1. Deploying on Vercel'}</span>
            </h4>
            <a
              href="https://vercel.com/new"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 hover:underline"
            >
              <span>Vercel.com</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <ol className="list-decimal list-inside text-xs text-slate-600 dark:text-slate-300 space-y-1 pr-2">
            <li>{isAr ? 'قم بربط مستودع GitHub الخاص بك على Vercel.' : 'Connect your GitHub repository to Vercel.'}</li>
            <li>{isAr ? 'اختر الإطار Vite / React (يتم الاكتشاف تلقائياً).' : 'Select Vite / React Framework Preset.'}</li>
            <li>{isAr ? 'اضغط Deploy ليكون موقعك لايف خلال ثوانٍ.' : 'Click Deploy to launch instantly.'}</li>
          </ol>
        </div>

        {/* Platform 2: Netlify */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-xs text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-teal-600" />
              <span>{isAr ? '2. النشر على Netlify' : '2. Deploying on Netlify'}</span>
            </h4>
            <a
              href="https://app.netlify.com/drop"
              target="_blank"
              rel="noreferrer"
              className="text-[11px] font-bold text-teal-600 dark:text-teal-400 flex items-center gap-1 hover:underline"
            >
              <span>Netlify Drop</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <ol className="list-decimal list-inside text-xs text-slate-600 dark:text-slate-300 space-y-1 pr-2">
            <li>{isAr ? 'شغّل الأمر npm run build في جهازك.' : 'Run npm run build locally.'}</li>
            <li>{isAr ? 'اسحب مجلد dist وأسقطه مباشرة في صفحة Netlify Drop.' : 'Drag & Drop the dist/ folder to Netlify Drop.'}</li>
            <li>{isAr ? 'يحصل موقعك فوراً على رابط HTTPS مجاني.' : 'Get a live HTTPS URL immediately.'}</li>
          </ol>
        </div>
      </div>
    </div>
  );
};
