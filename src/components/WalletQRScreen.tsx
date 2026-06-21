import React, { useState, useEffect } from 'react';
import { ShieldAlert, ShieldCheck, RefreshCw, Clock, ArrowLeft, Wifi, WifiOff } from 'lucide-react';
import { Language } from '../translations';

interface WalletQRScreenProps {
  employeeName: string;
  employeeId: string;
  language: Language;
  onBackToHome: () => void;
  isOffline: boolean;
  onToggleOffline: () => void;
}

export const WalletQRScreen: React.FC<WalletQRScreenProps> = ({
  employeeName,
  employeeId,
  language,
  onBackToHome,
  isOffline,
  onToggleOffline
}) => {
  const [secondsRemaining, setSecondsRemaining] = useState(120);
  const [qrToken, setQrToken] = useState(`TOKEN_WL_${Math.floor(Math.random() * 900000 + 100000)}`);

  // Simulated countdown code refresh
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          // Regenerate token code
          setQrToken(`TOKEN_WL_${Math.floor(Math.random() * 900000 + 100000)}`);
          return 120;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleManualRegenerate = () => {
    setQrToken(`TOKEN_WL_${Math.floor(Math.random() * 900000 + 100000)}`);
    setSecondsRemaining(120);
  };

  const minutesRemaining = Math.floor(secondsRemaining / 60);
  const secondsDisplay = String(secondsRemaining % 60).padStart(2, '0');

  return (
    <div className="space-y-4">
      {/* Top back actions bar */}
      <div className="flex items-center justify-between pb-2">
        <button 
          onClick={onBackToHome} 
          className="p-1 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
        <span className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">
          Dynamic Security Token
        </span>
      </div>

      {/* Beautiful dynamic authenticator interface */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
        
        {/* Certificate active state */}
        <span className="text-[10px] uppercase font-black tracking-widest text-[#134074] bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full mb-5 flex items-center gap-1">
          <ShieldCheck className="w-4 h-4 text-emerald-500 fill-emerald-100 shrink-0" />
          CRYPTOGRAPHIC AUTH ACTIVE
        </span>

        {/* Big high quality QR block */}
        <div className="relative w-56 h-56 bg-white border border-slate-200 rounded-2xl p-4 shadow-inner flex items-center justify-center overflow-hidden mb-4">
          
          {/* Animated decorative outer spin indicator */}
          <div className="absolute inset-1 border-2 border-dashed border-[#134074]/30 rounded-xl animate-spin" style={{ animationDuration: '90s' }} />

          {/* Secure scanning beam simulator to look futuristic */}
          <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-lg animate-bounce" style={{ animationDuration: '3s' }} />

          <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900 transition-all duration-300">
            {/* Standard QR squares corners */}
            <rect x="5" y="5" width="22" height="22" fill="currentColor" rx="1.5" />
            <rect x="9" y="9" width="14" height="14" fill="white" rx="0.5" />
            <rect x="12" y="12" width="8" height="8" fill="currentColor" />

            <rect x="73" y="5" width="22" height="22" fill="currentColor" rx="1.5" />
            <rect x="77" y="9" width="14" height="14" fill="white" rx="0.5" />
            <rect x="80" y="12" width="8" height="8" fill="currentColor" />

            <rect x="5" y="73" width="22" height="22" fill="currentColor" rx="1.5" />
            <rect x="9" y="77" width="14" height="14" fill="white" rx="0.5" />
            <rect x="12" y="80" width="8" height="8" fill="currentColor" />

            {/* Inner tiny secure square */}
            <rect x="42" y="42" width="16" height="16" fill="currentColor" rx="1.5" />
            <circle cx="50" cy="50" r="3" fill="white" />

            {/* Simulated bit clusters generated in response to token */}
            {Array.from({ length: 14 }).map((_, r) => {
              const row = r * 4 + 32;
              return Array.from({ length: 24 }).map((_, c) => {
                const col = c * 3 + 14;
                if (
                  (row < 30 && col < 30) || 
                  (row < 30 && col > 70) || 
                  (row > 70 && col < 30) || 
                  (row > 38 && row < 62 && col > 38 && col < 62)
                ) return null;
                
                const charVal = qrToken.charCodeAt((r * 24 + c) % qrToken.length);
                const isPixel = charVal % 3 !== 0;
                return isPixel ? (
                  <rect key={`${r}-${c}`} x={col} y={row} width="2.2" height="2.2" fill="currentColor" rx="0.3" />
                ) : null;
              });
            })}
          </svg>
        </div>

        {/* Live ticking progress indicator card */}
        <div className="flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-xl px-4 py-2 text-xs font-mono font-extrabold text-[#134074] mb-5">
          <Clock className="w-4 h-4 text-[#134074]" />
          <span>CODE REFRESH: {minutesRemaining}:{secondsDisplay}</span>
        </div>

        {/* Security profile details */}
        <div className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4.5 text-left space-y-2.5 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-400 font-bold block">Employee Name</span>
            <strong className="text-slate-800">{employeeName}</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400 font-bold block">Employee ID</span>
            <strong className="text-slate-800 font-mono">{employeeId}</strong>
          </div>
          <div className="flex justify-between pb-2 border-b border-slate-205">
            <span className="text-slate-400 font-bold block">Wallet Auth Code</span>
            <strong className="text-slate-800 font-mono tracking-wider">{qrToken}</strong>
          </div>
          <div className="flex justify-between items-center pt-1 text-[11px]">
            <span className="text-slate-400 font-extrabold uppercase">Connectivity Status</span>
            
            <button 
              onClick={onToggleOffline}
              className={`p-1 px-3.5 rounded-lg border font-bold transition flex items-center gap-1 cursor-pointer ${
                isOffline 
                  ? "bg-amber-100 border-amber-250 text-amber-805 text-[10px]" 
                  : "bg-emerald-50 border-emerald-205 text-emerald-700 text-[10px]"
              }`}
            >
              {isOffline ? (
                <>
                  <WifiOff className="w-3 h-3 text-amber-700" />
                  <span>OFFLINE MODE active</span>
                </>
              ) : (
                <>
                  <Wifi className="w-3 h-3 text-emerald-600" />
                  <span>SECURED ONLINE</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Manual force reload trigger */}
        <button
          onClick={handleManualRegenerate}
          className="mt-4 w-full py-3 bg-slate-50 hover:bg-slate-100 border border-slate-250 hover:border-slate-300 font-extrabold text-xs text-slate-700 rounded-xl transition cursor-pointer min-h-[44px]"
        >
          Regenerate New Token
        </button>
      </div>

      {/* Helpful Non-Technical Employee Hint */}
      <div className="bg-blue-50/40 border border-blue-105 rounded-2xl p-4 text-left text-xs text-blue-800 flex gap-3">
        <ShieldCheck className="w-5 h-5 text-blue-800 shrink-0" />
        <p className="leading-relaxed">
          <strong>Tip for Dining:</strong> Keep this QR code open and present it of table-side scanners. Terminals automatically check, debit, and approve lunches without paper coupon slips.
        </p>
      </div>
    </div>
  );
};
