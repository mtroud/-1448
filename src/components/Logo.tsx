import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ size = 'md', showSubtitle = true }) => {
  const sizeClasses = {
    sm: 'w-9 h-9',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
  };

  return (
    <div className="flex items-center gap-3 dir-rtl">
      {/* Emblem SVG */}
      <div className={`relative shrink-0 ${sizeClasses[size]} flex items-center justify-center`}>
        <svg
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-md"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Arc - Text Guide Arc */}
          <path
            d="M 30 90 A 70 70 0 0 1 170 90"
            stroke="#475569"
            strokeWidth="3"
            strokeDasharray="4 2"
            fill="none"
            opacity="0.5"
          />

          {/* Dome Outline */}
          <path
            d="M 50 140 C 50 80, 100 35, 100 35 C 100 35, 150 80, 150 140 Z"
            fill="url(#domeGrad)"
            stroke="#991b1b"
            strokeWidth="4"
          />

          {/* Red Flag atop Dome */}
          <path d="M 100 35 L 100 15 L 118 22 L 100 30 Z" fill="#dc2626" />
          <line x1="100" y1="35" x2="100" y2="15" stroke="#991b1b" strokeWidth="2.5" />

          {/* Green Swoosh Wave */}
          <path
            d="M 20 120 C 60 170, 150 170, 185 100 C 160 160, 80 175, 20 120 Z"
            fill="url(#greenWave)"
          />

          {/* Dark Grey Wave */}
          <path
            d="M 35 100 C 70 150, 140 140, 165 70 C 145 130, 75 145, 35 100 Z"
            fill="url(#darkWave)"
          />

          {/* Arabic Calligraphy "مجمع سيد الشهداء" simulation */}
          <text
            x="100"
            y="75"
            textAnchor="middle"
            fill="#0f766e"
            fontSize="18"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
          >
            مَجْمَع
          </text>
          <text
            x="100"
            y="115"
            textAnchor="middle"
            fill="#09090b"
            fontSize="26"
            fontWeight="900"
            fontFamily="Tahoma, sans-serif"
          >
            سَيّد الشُّهَدَاء
          </text>
          <text
            x="100"
            y="138"
            textAnchor="middle"
            fill="#047857"
            fontSize="14"
            fontWeight="bold"
            fontFamily="sans-serif"
          >
            (ع) الخَدَمِي
          </text>

          {/* Gradients */}
          <defs>
            <linearGradient id="domeGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#f8fafc" />
            </linearGradient>
            <linearGradient id="greenWave" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
            <linearGradient id="darkWave" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Text Branding */}
      {showSubtitle && (
        <div className="flex flex-col text-right">
          <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 leading-tight">
            الأمانة العامة للعتبة الحسينية المقدسة
          </span>
          <h1 className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight leading-snug">
            مجمع سيد الشهداء (عليه السلام) الخدمي
          </h1>
        </div>
      )}
    </div>
  );
};
