import React, { useState, useMemo } from 'react';
import { 
  Building, 
  Languages, 
  Lock, 
  User, 
  Eye, 
  EyeOff, 
  ShieldAlert, 
  BadgeCheck, 
  Sparkles,
  Command,
  Flame,
  Key
} from 'lucide-react';
import { Employee, SystemRole } from '../types';
import { Language, translations } from '../translations';

interface LoginPageProps {
  employees: Employee[];
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onLoginSuccess: (employee: Employee) => void;
}

export function LoginPage({ employees, language, onLanguageChange, onLoginSuccess }: LoginPageProps) {
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  
  // Hidden Dev Sandbox Status (for testing and role switching)
  const [showDevSandbox, setShowDevSandbox] = useState(false);

  const t = translations[language];

  // Map roles to their specific portal title for presentation
  const getRoleBadge = (role: SystemRole) => {
    switch (role) {
      case 'EMPLOYEE': return { label: 'Employee Portal', color: 'bg-emerald-50 text-emerald-800 border-emerald-200' };
      case 'CASHIER': return { label: 'Cafeteria Cashier (Operations)', color: 'bg-amber-50 text-amber-800 border-amber-200' };
      case 'CAFETERIA_MANAGER': return { label: 'Cafeteria Manager (Operations)', color: 'bg-amber-100 text-amber-900 border-amber-300' };
      case 'HR_OFFICER': return { label: 'HR Officer (Control)', color: 'bg-blue-50 text-blue-800 border-blue-200' };
      case 'HR_MANAGER': return { label: 'HR Director', color: 'bg-indigo-100 text-indigo-900 border-indigo-200' };
      case 'FINANCE_OFFICER': return { label: 'Finance & Treasury', color: 'bg-slate-100 text-slate-800 border-slate-300' };
      case 'AUDITOR': return { label: 'Lead Auditor', color: 'bg-purple-100 text-purple-900 border-purple-200' };
      case 'SUPER_ADMIN': return { label: 'Super Administration', color: 'bg-rose-100 text-rose-900 border-rose-300' };
      default: return { label: 'Civil Servant', color: 'bg-slate-50 text-slate-700 border-slate-200' };
    }
  };

  const currentPortalOfUser = (role?: SystemRole) => {
    const r = role || 'EMPLOYEE';
    if (r === 'CASHIER' || r === 'CAFETERIA_MANAGER') return t.roleCafeteria;
    if (r === 'HR_OFFICER' || r === 'HR_MANAGER') return t.roleHR;
    if (r === 'FINANCE_OFFICER' || r === 'AUDITOR') return t.roleFinance;
    if (r === 'SUPER_ADMIN') return t.roleAdmin;
    return t.roleEmployee;
  };

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!usernameInput.trim()) {
      setErrorMessage(t.authErrNoUser);
      return;
    }

    if (!passwordInput) {
      setErrorMessage(t.authErrNoPass);
      return;
    }

    // Attempt matching email or email prefix (username), strictly checking password
    const normalizedInput = usernameInput.trim().toLowerCase();
    const matchedEmployee = employees.find(emp => {
      const email = emp.email.toLowerCase();
      const prefix = email.split('@')[0];
      const matchId = emp.id.toLowerCase();
      
      const inputIsEmail = normalizedInput.includes('@');
      const inputPrefix = inputIsEmail ? normalizedInput.split('@')[0] : normalizedInput;

      // Define standard modern-to-backward robust username mapping
      const isAbebe = (inputPrefix === 'abebe.k' || inputPrefix === 'abebe.kebede') && emp.id === 'EMP-10204';
      const isSelam = (inputPrefix === 'selam.h' || inputPrefix === 'selamawit.b') && emp.id === 'EMP-10205';
      const isChala = (inputPrefix === 'chala.b' || inputPrefix === 'chala.tolosa') && emp.id === 'EMP-10206';
      const isFatuma = (inputPrefix === 'fatuma.a' || inputPrefix === 'fatuma.m') && emp.id === 'EMP-10207';
      const isSamuel = (inputPrefix === 'samuel.y' || inputPrefix === 'samuel.tekle') && emp.id === 'EMP-10208';
      const isSolomon = (inputPrefix === 'solomon.girma' || inputPrefix === 'solomon') && emp.id === 'EMP-10211';

      if (isAbebe || isSelam || isChala || isFatuma || isSamuel || isSolomon) {
        return true;
      }

      if (inputIsEmail) {
        return email === normalizedInput;
      } else {
        return prefix === inputPrefix || matchId === inputPrefix;
      }
    });

    if (!matchedEmployee) {
      setErrorMessage(t.authErrInvalid);
      return;
    }

    // Verify password (or allow 'password123' fallback)
    const storedPass = matchedEmployee.password || 'password123';
    if (passwordInput !== storedPass) {
      setErrorMessage(t.authErrWrongPass);
      return;
    }

    // Auth success !
    onLoginSuccess(matchedEmployee);
  };

  const handleDevAutoSelect = (emp: Employee) => {
    onLoginSuccess(emp);
  };

  return (
    <div id="government-login-portal" className="min-h-screen bg-[#F0F4F8] flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900 font-sans">
      
      {/* 1. Header Strip */}
      <header className="bg-white border-b border-slate-150 sticky top-0 z-40 shadow-xs">
        <div className="bg-[#12355B] text-white py-1 px-6 flex justify-between items-center text-[9px] font-mono tracking-widest uppercase border-b border-blue-900/40 select-none">
          <div className="flex items-center gap-1.5 font-bold">
            <Building className="w-3 h-3 text-blue-300" />
            <span>{t.governmentTitle} • FEDERAL RECONSTRUCTION SYSTEM</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:flex items-center gap-1 text-blue-200">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-300" />
              {t.secLabel}
            </span>
            <span>VER: 4.8.2-AUTHENTICATOR</span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center w-full">
          <div className="flex items-center gap-2 select-none">
            <span className="text-[#0F4C81] text-lg font-bold">🏛</span>
            <div>
              <h1 className="text-sm font-black text-slate-805 tracking-tight leading-none uppercase">
                {t.authSystemTitle}
              </h1>
              <p className="text-[9px] text-[#0F4C81] font-bold tracking-wider mt-0.5 uppercase">
                {t.authSystemSub}
              </p>
            </div>
          </div>

          {/* Quick Language Toggle */}
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg border border-slate-200">
            {[
              { code: 'en', label: 'EN' },
              { code: 'am', label: 'አማ' },
              { code: 'om', label: 'OM' }
            ].map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => onLanguageChange(lang.code as Language)}
                className={`px-2 py-0.5 rounded text-[10px] font-extrabold cursor-pointer transition ${
                  language === lang.code
                    ? 'bg-[#0F4C81] text-white shadow-xs'
                    : 'text-slate-650 hover:text-slate-900'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 2. Main Login Card Body */}
      <div className="flex-grow flex items-center justify-center p-6 my-4">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-[28px] p-6 shadow-xl flex flex-col gap-5 relative overflow-hidden text-left">
          
          {/* Subtle National Decoration */}
          <div className="absolute top-0 inset-x-0 h-1.5 flex">
            <div className="w-1/3 bg-[#388E3C]" />
            <div className="w-1/3 bg-[#FBC02D]" />
            <div className="w-1/3 bg-[#D32F2F]" />
          </div>

          <div className="text-center space-y-1.5 mt-2">
            <div className="mx-auto w-12 h-12 bg-blue-50 border border-blue-105 rounded-2xl flex items-center justify-center text-[#0F4C81] shadow-inner font-extrabold text-xl">
              🔑
            </div>
            <h2 className="text-lg font-black text-slate-800 tracking-tight">
              {t.authTitle}
            </h2>
            <p className="text-[11px] text-slate-405 font-medium">
              {t.authSubtitle}
            </p>
          </div>

          {errorMessage && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3 flex-col items-start gap-1.5 text-xs text-rose-800 font-semibold animate-pulse">
              <div className="flex items-center gap-1.5 font-bold">
                <ShieldAlert className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{t.authWarning}</span>
              </div>
              <p className="text-[11px] mt-1 pr-1 font-medium">{errorMessage}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleManualLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                {t.authIdentLabel}
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <User className="h-4 w-4 text-slate-400" />
                </span>
                <input
                  type="text"
                  placeholder="e.g. abebe or abebe.kebede@mols.gov.et"
                  value={usernameInput}
                  onChange={(e) => setUsernameInput(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-202 focus:border-blue-505 focus:bg-white rounded-xl text-xs font-semibold text-slate-800 focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[11px] font-bold text-slate-505 uppercase tracking-wider">
                  {t.authPassLabel}
                </label>
                <div className="text-[10px] text-slate-400 font-medium font-mono select-none">
                  SSL Encrypted
                </div>
              </div>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-4 w-4 text-slate-400" />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-202 focus:border-blue-505 focus:bg-white rounded-xl text-xs font-semibold text-slate-805 focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center cursor-pointer text-slate-400 hover:text-slate-650"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#0F4C81] hover:bg-[#0c3c66] text-white py-3 rounded-xl font-extrabold text-xs tracking-wider uppercase shadow-md hover:shadow-lg transition cursor-pointer flex items-center justify-center gap-1.5 select-none"
            >
              <BadgeCheck className="w-4 h-4 text-blue-300" />
              <span>{t.authLoginBtn}</span>
            </button>
          </form>

          {/* Standard legal warning block */}
          <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl text-[10px] leading-normal text-slate-500 text-center font-mono">
            ⚠️ {t.authLegalWarning}
          </div>

        </div>
      </div>

      {/* 3. Footer containing Hidden Developer Demo Mode Selector */}
      <footer className="bg-white border-t border-slate-200 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400">
          <div>
            <p className="font-bold text-slate-500">
              FDRE Department Smart Meal Ledger (Audit Console)
            </p>
            <p className="text-[10px] mt-0.5">
              Secure administrative directory with cryptographically audited transaction logs.
            </p>
          </div>
          
          <div className="flex gap-4 items-center">
            {/* hidden sandbox control trigger disguised as a professional secure system tool */}
            <button
              type="button"
              onClick={() => setShowDevSandbox(!showDevSandbox)}
              className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded text-[10px] font-mono font-bold tracking-tight text-slate-500 cursor-pointer select-none transition flex items-center gap-1.5 shrink-0"
            >
              <Command className="w-3 h-3 text-slate-400" />
              <span>{showDevSandbox ? 'Hide Client Directory Bypass' : 'Secured Auditor Sandbox Controls'}</span>
            </button>
          </div>
        </div>

        {/* Developer sandbox Drawer Panel only displayed when auditor sandbox was clicked */}
        {showDevSandbox && (
          <div className="max-w-7xl mx-auto mt-4 p-4.5 bg-blue-950 border border-blue-800 text-blue-100 rounded-3xl text-left shadow-2xl animate-fade-in">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-blue-800 pb-3 mb-3">
              <div>
                <h3 className="text-xs font-black text-amber-300 tracking-wider uppercase font-mono flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
                  {t.authSandboxTitle}
                </h3>
                <p className="text-[10px] text-blue-300 font-sans mt-1">
                  {t.authSandboxDesc}
                </p>
              </div>
              <div className="px-2.5 py-1 bg-blue-900 border border-blue-800 text-white rounded font-mono text-[9px] font-bold uppercase tracking-wider">
                AUDIT ENTRAIN BYPASS
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
              {employees.map((emp) => {
                const badge = getRoleBadge(emp.role || 'EMPLOYEE');
                const portalName = currentPortalOfUser(emp.role);
                return (
                  <div 
                    key={emp.id} 
                    className="p-3 bg-blue-900/60 border border-blue-800/80 rounded-2xl hover:border-blue-700 hover:bg-blue-900 flex flex-col justify-between gap-2.5 transition"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[8px] font-bold text-amber-400 font-mono tracking-wide">{emp.id}</span>
                        <span className={`text-[8px] font-black border px-1.5 py-0.2 rounded font-sans uppercase ${badge.color}`}>
                          {emp.role || 'EMPLOYEE'}
                        </span>
                      </div>
                      <h4 className="text-[11.5px] font-black text-white leading-tight truncate">
                        {emp.name.split(' ')[0]} {emp.name.split(' ')[1] || ''}
                      </h4>
                      <p className="text-[9px] text-blue-200 truncate font-mono">
                        User: <strong className="text-white select-all">{emp.email.split('@')[0]}</strong>
                      </p>
                      <p className="text-[9px] text-blue-200 font-mono">
                        Pass: <strong className="text-white select-all">password123</strong>
                      </p>
                      <div className="text-[8px] text-slate-300 font-sans italic">
                        Routes to: <strong className="text-amber-300 font-medium">{portalName}</strong>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDevAutoSelect(emp)}
                      className="w-full bg-blue-950 font-bold hover:bg-blue-900 text-white py-1 cursor-pointer rounded-lg text-[10px] select-none text-center border border-blue-800 hover:border-blue-700 transition"
                    >
                      Bypass & Sign In
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </footer>
    </div>
  );
}
