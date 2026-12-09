import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  inverted?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  size = 'md',
  showSubtitle = true,
  inverted = false
}) => {
  const iconDimensions = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-13 h-13'
  }[size];

  const titleSize = {
    sm: 'text-lg',
    md: 'text-xl md:text-2xl',
    lg: 'text-2xl md:text-3xl'
  }[size];

  return (
    <div className="flex items-center gap-3 select-none">
      {/* Dynamic Emblem Compass Shield */}
      <div className={`relative ${iconDimensions} flex-shrink-0 group`}>
        <div className="absolute inset-0 rounded-xl bg-gradient-to-tr from-blue-700 via-indigo-600 to-emerald-500 shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300"></div>
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative w-full h-full p-1.5 text-white drop-shadow"
        >
          {/* Compass outer ring with tick marks */}
          <circle cx="24" cy="24" r="19" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" opacity="0.6" />
          <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.5" opacity="0.8" />
          
          {/* Shield silhouette inside */}
          <path
            d="M24 7L33 11V21C33 27.5 29 33 24 35C19 33 15 27.5 15 21V11L24 7Z"
            fill="rgba(255,255,255,0.18)"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Compass Navigator Needle (Emerald north pointer, Gold south pointer) */}
          <polygon points="24,11 27.5,24 24,21 20.5,24" fill="#34D399" />
          <polygon points="24,31 27,24 24,25.5 21,24" fill="#FBBF24" />
          
          {/* Central jewel node */}
          <circle cx="24" cy="24" r="2.5" fill="#FFFFFF" />
          <circle cx="24" cy="24" r="1" fill="#065F46" />
        </svg>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col leading-tight">
        <div className={`font-black tracking-tight ${titleSize} flex items-center`}>
          <span className={inverted ? 'text-white' : 'text-slate-900'}>Kredit</span>
          <span className="text-emerald-500 ml-0.5">Navigator</span>
        </div>
        {showSubtitle && (
          <span
            className={`text-[10px] tracking-wider uppercase font-semibold ${
              inverted ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Layanan & Bantuan Resmi
          </span>
        )}
      </div>
    </div>
  );
};
