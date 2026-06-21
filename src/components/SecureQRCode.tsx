import React, { useState, useEffect } from 'react';
import { RefreshCw, ShieldCheck, Timer } from 'lucide-react';
import { Language, translations } from '../translations';

interface SecureQRCodeProps {
  token: string;
  language: Language;
  onRefresh: () => void;
}

export const SecureQRCode: React.FC<SecureQRCodeProps> = ({ token, language, onRefresh }) => {
  const [timeLeft, setTimeLeft] = useState(60);
  const t = translations[language];

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          onRefresh();
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [onRefresh]);

  const handleManualRefresh = () => {
    setTimeLeft(60);
    onRefresh();
  };

  return (
    <div className="flex flex-col items-center bg-white border border-slate-200 rounded-2xl p-6 shadow-sm transition hover:shadow-md">
      {/* Header Guard badge */}
      <div className="flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-800 rounded-full text-xs font-semibold tracking-wide border border-blue-100 mb-4 uppercase">
        <ShieldCheck className="w-3.5 h-3.5" />
        {t.secLabel}
      </div>

      {/* QR Visual Canvas */}
      <div className="relative w-56 h-56 bg-white border border-slate-150 rounded-xl p-3 flex items-center justify-center shadow-inner overflow-hidden">
        {/* Dynamic Watermark pattern */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none select-none flex flex-wrap gap-2 text-[8px] font-mono rotate-12">
          {Array.from({ length: 40 }).map((_, i) => (
            <span key={i}>GOV-SEC-{token.slice(-4)}</span>
          ))}
        </div>

        {/* Outer security spinning ring */}
        <div 
          className="absolute inset-0.5 border-2 border-dashed border-blue-250 rounded-lg animate-spin" 
          style={{ animationDuration: '180s' }}
        />

        {/* Vector QR Representation */}
        <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900 transition-all duration-350">
          {/* Position corners for authentic QR look */}
          <rect x="5" y="5" width="22" height="22" fill="currentColor" rx="2" />
          <rect x="9" y="9" width="14" height="14" fill="white" rx="1" />
          <rect x="12" y="12" width="8" height="8" fill="currentColor" />

          <rect x="73" y="5" width="22" height="22" fill="currentColor" rx="2" />
          <rect x="77" y="9" width="14" height="14" fill="white" rx="1" />
          <rect x="80" y="12" width="8" height="8" fill="currentColor" />

          <rect x="5" y="73" width="22" height="22" fill="currentColor" rx="2" />
          <rect x="9" y="77" width="14" height="14" fill="white" rx="1" />
          <rect x="12" y="80" width="8" height="8" fill="currentColor" />

          {/* Core center state shield */}
          <rect x="42" y="42" width="16" height="16" fill="currentColor" rx="2" />
          <path d="M47 47 L53 53 M53 47 L47 53" stroke="white" strokeWidth="1.5" strokeLinecap="round" />

          {/* Semi-random generated bit blocks based on token */}
          {Array.from({ length: 14 }).map((_, r) => {
            const row = r * 4 + 32;
            return Array.from({ length: 24 }).map((_, c) => {
              const col = c * 3 + 14;
              // Skip corner finder zones & center emblem
              if (
                (row < 30 && col < 30) || 
                (row < 30 && col > 70) || 
                (row > 70 && col < 30) ||
                (row > 38 && row < 62 && col > 38 && col < 62)
              ) return null;
              
              // Seed from code string
              const seedIndex = (r * 24 + c) % token.length;
              const isFilled = token.charCodeAt(seedIndex) % 2 === 0;
              return isFilled ? (
                <rect 
                  key={`${r}-${c}`} 
                  x={col} 
                  y={row} 
                  width="2.3" 
                  height="2.3" 
                  fill="currentColor" 
                  rx="0.5"
                />
              ) : null;
            });
          })}
        </svg>
      </div>

      {/* Alphanumeric Token and Timer indicator */}
      <div className="w-full mt-4 flex items-center justify-between text-slate-600 bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-sm font-mono tracking-wider">
        <span className="font-bold text-slate-800">{token}</span>
        <div className="flex items-center gap-1.5 text-blue-700 font-semibold bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md text-xs">
          <Timer className="w-3.5 h-3.5" />
          <span>{timeLeft}s</span>
        </div>
      </div>

      <p className="text-center text-xs text-slate-400 mt-3 max-w-xs leading-relaxed">
        {t.empQRDesc}
      </p>

      {/* Refresh Trigger */}
      <button
        onClick={handleManualRefresh}
        className="mt-4 flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-200 text-slate-700 hover:text-blue-700 hover:bg-blue-50 hover:border-blue-200 rounded-xl text-xs font-semibold cursor-pointer transition-all active:scale-95"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        {t.empQRRefresh}
      </button>
    </div>
  );
};
