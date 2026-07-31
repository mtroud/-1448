import React from 'react';
import logoImg from '../assets/images/complex_logo_1785505124223.jpg';
import { Language } from '../types';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
  className?: string;
  lang?: Language;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showSubtitle = true,
  className = '',
  lang = 'ar',
}) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-11 h-11',
    lg: 'w-20 h-20',
    xl: 'w-28 h-28',
  };

  const isEn = lang === 'en';
  const isFa = lang === 'fa';

  const subtitle = isFa
    ? 'دبیرخانه آستان مقدس حسینی'
    : isEn
    ? 'Holy Shrine of Imam Hussain (AS)'
    : 'الأمانة العامة للعتبة الحسينية المقدسة';

  const title = isFa
    ? 'مجتمع خدماتی سید الشهداء (عليه السلام)'
    : isEn
    ? 'Syed Al-Shuhada Service Complex'
    : 'مجمع سيد الشهداء (عليه السلام) الخدمي';

  return (
    <div className={`flex items-center gap-3 ${isEn ? 'dir-ltr' : 'dir-rtl'} ${className}`}>
      <div className={`relative shrink-0 ${sizeClasses[size]} rounded-full overflow-hidden shadow-sm border border-slate-200/60 dark:border-slate-800 bg-white flex items-center justify-center p-0.5`}>
        <img
          src={logoImg}
          alt={title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain"
        />
      </div>

      {showSubtitle && (
        <div className={`flex flex-col ${isEn ? 'text-left' : 'text-right'}`}>
          <span className="text-[10px] sm:text-[11px] font-bold text-emerald-700 dark:text-emerald-400 leading-tight">
            {subtitle}
          </span>
          <h1 className="text-xs sm:text-base font-black text-slate-900 dark:text-white tracking-tight leading-snug">
            {title}
          </h1>
        </div>
      )}
    </div>
  );
};
