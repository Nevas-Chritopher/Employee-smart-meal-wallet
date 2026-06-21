import React from 'react';
import { CreditCard, Shield, RefreshCw } from 'lucide-react';

interface WalletCardProps {
  currentBalance: number;
  reservedBalance: number;
  employeeName: string;
  employeeId: string;
  department: string;
  isOffline: boolean;
}

export const WalletCard: React.FC<WalletCardProps> = ({
  currentBalance,
  reservedBalance,
  employeeName,
  employeeId,
  department,
  isOffline
}) => {
  const availableBalance = currentBalance - reservedBalance;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0B2545] via-[#134074] to-[#0B2545] text-white p-6 shadow-xl border border-slate-800 transition-all duration-300 hover:shadow-2xl">
      {/* Decorative vector background ripples representing the currency flows */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-b from-white/10 to-transparent rounded-bl-full pointer-events-none" />
      <div className="absolute bottom-2 right-4 text-white/5 font-black text-6xl tracking-widest pointer-events-none select-none font-sans">
        ETB
      </div>

      {/* Chip and Network status */}
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          {/* Simulated gold contact chip */}
          <div className="w-10 h-8 rounded-md bg-gradient-to-r from-yellow-300 via-amber-200 to-yellow-400 p-1 flex flex-col justify-between border border-yellow-500 shadow-sm">
            <div className="flex gap-1">
              <span className="w-2 h-1.5 bg-slate-800/20 rounded-xs" />
              <span className="w-2 h-1.5 bg-slate-800/20 rounded-xs" />
            </div>
            <div className="h-0.5 w-full bg-slate-800/10" />
            <div className="flex gap-1 justify-end">
              <span className="w-2 h-1.5 bg-slate-800/20 rounded-xs" />
              <span className="w-2 h-1.5 bg-slate-800/20 rounded-xs" />
            </div>
          </div>
          
          {/* Security badge and Ministry Label */}
          <div className="flex flex-col text-left">
            <span className="text-[10px] font-mono tracking-widest text-[#8DA9C4] font-bold uppercase">
              FDRE Ministry of Labor & Skills
            </span>
            <span className="text-[9px] font-semibold text-slate-300 uppercase tracking-wider">
              Smart Meal Wallet Card
            </span>
          </div>
        </div>

        {/* Security Indicator */}
        <div className="flex items-center gap-1.5 bg-white/10 rounded-full px-2.5 py-1 text-[9.5px] font-bold font-mono">
          <Shield className="w-3 h-3 text-emerald-400" />
          <span className="text-emerald-300">SECURE</span>
        </div>
      </div>

      {/* Balances Presentation */}
      <div className="grid grid-cols-1 gap-2 text-left mb-6">
        <div>
          <span className="text-[11px] uppercase tracking-wider text-slate-300 font-bold block">
            AVAILABLE BALANCE
          </span>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-3xl font-extrabold tracking-tight text-white leading-none font-sans">
              {availableBalance.toLocaleString()}
            </span>
            <span className="text-base font-bold text-amber-300 font-mono">ETB</span>
          </div>
        </div>
      </div>

      {/* Secondary balances breakdown (Current, Reserved) */}
      <div className="flex justify-between items-center text-[11px] font-mono border-t border-white/10 pt-3.5 mt-2 bg-black/10 -mx-6 -mb-6 px-6 py-3">
        <div className="flex flex-col text-left">
          <span className="text-slate-400 text-[9px] uppercase font-bold">Current Subsidy</span>
          <strong className="text-white text-xs">{currentBalance.toLocaleString()} ETB</strong>
        </div>
        <div className="flex flex-col text-center">
          <span className="text-slate-400 text-[9px] uppercase font-bold">Reserved Prep</span>
          <strong className="text-rose-300 text-xs">{reservedBalance} ETB</strong>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-slate-400 text-[9px] uppercase font-bold">Identity ID</span>
          <strong className="text-[#EEF4F8] text-[10px] uppercase font-bold">{employeeId.slice(0, 8)}</strong>
        </div>
      </div>
    </div>
  );
};
