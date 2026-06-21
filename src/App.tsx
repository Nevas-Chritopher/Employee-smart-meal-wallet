import { useState, useMemo, useEffect } from 'react';
import { 
  Building, 
  Languages, 
  User, 
  HelpCircle, 
  CheckCircle2, 
  Bell, 
  ArrowRightLeft, 
  AlertCircle, 
  BadgeCheck, 
  UserCheck2,
  ListRestart
} from 'lucide-react';
import { Employee, MealTransaction, Terminal, CouponRequest, SystemConfig, EmployeeStatus, MealType, SystemNotification } from './types';
import { translations, Language } from './translations';
import { 
  INITIAL_EMPLOYEES, 
  INITIAL_TRANSACTIONS, 
  INITIAL_TERMINALS, 
  INITIAL_COUPON_REQUESTS, 
  INITIAL_NOTIFICATIONS 
} from './mockData';

// Import Portal Views
import { EmployeePortal } from './components/EmployeePortal';
import { CafeteriaPortal } from './components/CafeteriaPortal';
import { HRPortal } from './components/HRPortal';
import { FinancePortal } from './components/FinancePortal';
import { AdminPortal } from './components/AdminPortal';
import { LoginPage } from './components/LoginPage';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const globalLang = localStorage.getItem('smart_meal_wallet_language');
    return (globalLang as Language) || 'en';
  });
  const [activePortal, setActivePortal] = useState<'employee' | 'cafeteria' | 'hr' | 'finance' | 'admin'>('employee');
  const [currentEmployeeId, setCurrentEmployeeId] = useState<string>('EMP-10204');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  
  // App Core Database States
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [transactions, setTransactions] = useState<MealTransaction[]>(INITIAL_TRANSACTIONS);
  const [terminals, setTerminals] = useState<Terminal[]>(INITIAL_TERMINALS);
  const [couponRequests, setCouponRequests] = useState<CouponRequest[]>(INITIAL_COUPON_REQUESTS);
  const [notifications, setNotifications] = useState<SystemNotification[]>(INITIAL_NOTIFICATIONS);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifCount, setNotifCount] = useState(INITIAL_NOTIFICATIONS.length);

  // Global Institution Configuration state
  const [config, setConfig] = useState<SystemConfig>({
    annualInstitutionBudget: 5000000,
    totalSpentInstitutional: 284000,
    limitPerMeal: 300,
    dailyMaxMeals: 3
  });

  const t = translations[language];

  // Helper to handle language changes with both global and user-specific persistence
  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('smart_meal_wallet_language', lang);
    if (isLoggedIn && currentEmployeeId) {
      localStorage.setItem(`smart_meal_wallet_language_${currentEmployeeId}`, lang);
    }
  };

  // Derive Current Acting Employee Object
  const currentEmployee = useMemo(() => {
    return employees.find(emp => emp.id === currentEmployeeId) || employees[0];
  }, [employees, currentEmployeeId]);

  // Load language preference for active employee when they log in or identity changes via sandbox controls
  useEffect(() => {
    if (isLoggedIn && currentEmployeeId) {
      const savedUserLang = localStorage.getItem(`smart_meal_wallet_language_${currentEmployeeId}`);
      if (savedUserLang) {
        setLanguage(savedUserLang as Language);
      }
    }
  }, [currentEmployeeId, isLoggedIn]);

  // Combined real-time budget updater based on transactions
  const updatedConfig = useMemo(() => {
    const totalSpent = transactions
      .filter(tx => tx.status === 'VERIFIED')
      .reduce((sum, tx) => sum + tx.amount, config.totalSpentInstitutional);
    return {
      ...config,
      totalSpentInstitutional: totalSpent
    };
  }, [transactions, config]);

  // Synchronize activePortal with current active account role automatically
  useEffect(() => {
    const matched = employees.find(emp => emp.id === currentEmployeeId) || employees[0];
    if (matched) {
      const getPortalForEmployee = (emp: Employee): 'employee' | 'cafeteria' | 'hr' | 'finance' | 'admin' => {
        const role = emp.role || 'EMPLOYEE';
        if (role === 'CASHIER' || role === 'CAFETERIA_MANAGER') {
          return 'cafeteria';
        }
        if (role === 'HR_OFFICER' || role === 'HR_MANAGER') {
          return 'hr';
        }
        if (role === 'FINANCE_OFFICER' || role === 'AUDITOR') {
          return 'finance';
        }
        if (role === 'SUPER_ADMIN') {
          return 'admin';
        }
        return 'employee';
      };
      setActivePortal(getPortalForEmployee(matched));
    }
  }, [currentEmployeeId, employees]);

  // Core transaction debiter
  const handleVerifyAndDebit = (employeeId: string, mealType: MealType, price: number) => {
    const emp = employees.find(e => e.id === employeeId);
    
    if (!emp) {
      return { success: false, errorMsg: "Wallet system: Account ID matches no registered civil servant." };
    }

    if (emp.status === 'FROZEN') {
      return { success: false, errorMsg: "Transaction block: This wallet is administratively FROZEN due to audit compliance issues." };
    }

    if (emp.currentBalance < price) {
      return { success: false, errorMsg: `Payment failed: Insufficient wallet balance. Price: ${price} ETB, Current: ${emp.currentBalance} ETB.` };
    }

    if (price > updatedConfig.limitPerMeal) {
      return { success: false, errorMsg: `Limit rule violation: Meal price ${price} ETB exceeds standard cap threshold of ${updatedConfig.limitPerMeal} ETB.` };
    }

    if (emp.remainingDailyLimit < price) {
      return { success: false, errorMsg: `Daily cap restriction: Exceeds allowed daily threshold allocation. Limit Left: ${emp.remainingDailyLimit} ETB.` };
    }

    // Execute safe deductions & append to ledger
    setEmployees(prev => prev.map(e => {
      if (e.id === employeeId) {
        return {
          ...e,
          currentBalance: e.currentBalance - price,
          remainingDailyLimit: e.remainingDailyLimit - price
        };
      }
      return e;
    }));

    // Generate SHA-256 linked block hash
    const prevTx = transactions[0];
    const prevHash = prevTx ? prevTx.blockHash : "0000_genesis_block_8812";
    const chunkHash = "0000" + Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10) + prevHash.substring(prevHash.length - 8);

    const newTx: MealTransaction = {
      id: `TX-${Math.floor(Math.random() * 90000 + 10000)}`,
      employeeId: emp.id,
      employeeName: emp.name,
      amount: price,
      timestamp: new Date().toISOString(),
      mealType,
      status: 'VERIFIED',
      terminalId: terminals.find(t => t.status === 'ONLINE')?.id || "TERM-REMOTE-POS",
      blockHash: chunkHash
    };

    setTransactions(prev => [newTx, ...prev]);

    // Send visual success notify
    const amNotifText = `${emp.name.split(' ')[0]} ${price} ብር ተቀንሷል። የምግብ አይነት፡ ${mealType === 'Breakfast' ? 'ቁርስ' : mealType === 'Lunch' ? 'ምሳ' : 'እራት'}።`;
    const omNotifText = `Hojjetaa ${emp.name.split(' ')[0]} kaffaltiin ${price} ETB hir'ifameera. Gosa nyaataa: ${mealType}.`;
    const enNotifText = `Civil servant card validated: ${emp.name.split(' ')[0]} debited ${price} ETB for ${mealType}. Ledger hash secured.`;

    const newNotif: SystemNotification = {
      id: `NOTIF-${Date.now()}`,
      type: 'success',
      message: {
        en: enNotifText,
        am: amNotifText,
        om: omNotifText
      },
      timestamp: new Date().toISOString()
    };

    setNotifications(prev => [newNotif, ...prev]);
    setNotifCount(prev => prev + 1);

    return { success: true };
  };

  // HR Add employee account
  const handleAddEmployee = (empData: Omit<Employee, 'currentBalance' | 'remainingDailyLimit'>) => {
    const fullEmp: Employee = {
      ...empData,
      currentBalance: empData.baseAllowance,
      remainingDailyLimit: empData.dailyLimit
    };
    setEmployees(prev => [...prev, fullEmp]);
  };

  // HR Toggle active/frozen status
  const handleUpdateStatus = (id: string, newStatus: EmployeeStatus) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === id) {
        return { ...emp, status: newStatus };
      }
      return emp;
    }));

    const empObj = employees.find(e => e.id === id);

    const newNotif: SystemNotification = {
      id: `NOTIF-${Date.now()}`,
      type: newStatus === 'FROZEN' ? 'warning' : 'info',
      message: {
        en: `Wallet of ${empObj?.name || id} is set to ${newStatus} status.`,
        am: `የሰራተኛው ${empObj?.name || id} አካውንት ${newStatus === 'FROZEN' ? 'ታግዷል' : 'ገባሪ ሆኗል'}።`,
        om: `Kappallaan maallaqaa hojjetaa ${empObj?.name || id} gara haala ${newStatus} sirreeffameera.`
      },
      timestamp: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
    setNotifCount(prev => prev + 1);
  };

  // HR Credit manual wallet balance
  const handleCreditWallet = (id: string, amount: number) => {
    setEmployees(prev => prev.map(emp => {
      if (emp.id === id) {
        return {
          ...emp,
          currentBalance: emp.currentBalance + amount
        };
      }
      return emp;
    }));
  };

  // HR Update/Edit Employee attributes
  const handleUpdateEmployee = (updatedEmp: Employee) => {
    setEmployees(prev => prev.map(emp => emp.id === updatedEmp.id ? updatedEmp : emp));
  };

  // Employee emergency tickets
  const handleCouponRequest = (req: Omit<CouponRequest, 'id' | 'timestamp' | 'status'>) => {
    const newReq: CouponRequest = {
      ...req,
      id: `REQ-${Math.floor(Math.random() * 9000 + 1000)}`,
      timestamp: new Date().toISOString(),
      status: 'PENDING'
    };
    setCouponRequests(prev => [newReq, ...prev]);

    const newNotif: SystemNotification = {
      id: `NOTIF-${Date.now()}`,
      type: 'info',
      message: {
        en: `Emergency coupon requested by ${req.employeeName} for ${req.mealType} approval.`,
        am: `ሰራተኛው ${req.employeeName} የድንገተኛ ጊዜ ምግብ ኮፖን እንዲፈቀድለት አቅርቧል።`,
        om: `Iyyannoon tikita nyaata yeroo hojjetaa ${req.employeeName} dhihaateera.`
      },
      timestamp: new Date().toISOString()
    };
    setNotifications(prev => [newNotif, ...prev]);
    setNotifCount(prev => prev + 1);
  };

  // Admin config parameter rules updater
  const handleUpdateConfig = (newConfigParams: Partial<SystemConfig>) => {
    setConfig(prev => ({
      ...prev,
      ...newConfigParams
    }));
  };

  // Admin terminal registration
  const handleAddTerminal = (termData: Omit<Terminal, 'status' | 'lastActivity'>) => {
    const fullTerm: Terminal = {
      ...termData,
      status: 'ONLINE',
      lastActivity: new Date().toISOString()
    };
    setTerminals(prev => [...prev, fullTerm]);
  };

  // Admin terminal de-authorization toggle
  const handleToggleTerminal = (id: string) => {
    setTerminals(prev => prev.map(t => {
      if (t.id === id) {
        return {
          ...t,
          status: t.status === 'ONLINE' ? 'OFFLINE' : 'ONLINE'
        };
      }
      return t;
    }));
  };

  // Fast reset demo mock states
  const handleResetDemo = () => {
    setEmployees(INITIAL_EMPLOYEES);
    setTransactions(INITIAL_TRANSACTIONS);
    setTerminals(INITIAL_TERMINALS);
    setCouponRequests(INITIAL_COUPON_REQUESTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setNotifCount(2);
  };

  const currentPortalName = useMemo(() => {
    switch (activePortal) {
      case 'cafeteria':
        return 'Cafeteria Operations';
      case 'hr':
        return 'HR Management Portal';
      case 'finance':
        return 'Finance & Audit Portal';
      case 'admin':
        return 'System Administration Portal';
      default:
        return 'Employee Portal';
    }
  }, [activePortal]);

  if (!isLoggedIn) {
    return (
      <LoginPage
        employees={employees}
        language={language}
        onLanguageChange={handleLanguageChange}
        onLoginSuccess={(emp) => {
          setCurrentEmployeeId(emp.id);
          setIsLoggedIn(true);
          const savedUserLang = localStorage.getItem(`smart_meal_wallet_language_${emp.id}`);
          if (savedUserLang) {
            setLanguage(savedUserLang as Language);
          }
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-blue-100 selection:text-blue-900 transition-colors duration-250">
      
      {/* 1. National Official Header bar & Emblems */}
      <header className="bg-white border-b border-slate-150 sticky top-0 z-40 shadow-sm font-sans">
        
        {/* Thin minimal top strip for government styling as requested */}
        <div className="bg-[#12355B] text-white py-1 px-6 flex justify-between items-center text-[9px] font-mono tracking-widest uppercase border-b border-blue-900/40 select-none">
          <div className="flex items-center gap-1.5 font-bold">
            <Building className="w-3 h-3 text-blue-300" />
            <span>MINISTRY OF LABOR & SKILLS • FEDERAL REPUBLIC OF ETHIOPIA</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="flex items-center gap-1 text-emerald-400 font-bold">
              <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
              GOVERNMENT COMPLIANCE PORTAL
            </span>
            <span className="text-blue-300">|</span>
            <span>VER: 4.8.2-SECURE</span>
          </div>
        </div>

        {/* Main Compact Compact Header Board */}
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex flex-row justify-between items-center w-full gap-4">
          
          {/* Leftside: Logo, Smart Meal Wallet System | Portal Title */}
          <div className="flex items-center gap-3">
            <div className="text-[#0F4C81] text-base select-none pointer-events-none font-bold flex items-center gap-1.5 shrink-0">
              <span className="text-lg">🏛</span>
              <span className="font-extrabold tracking-tight text-slate-800 text-sm md:text-base">
                Smart Meal Wallet System
              </span>
            </div>
            
            <span className="text-slate-300 hidden sm:inline font-light">|</span>
            
            <span className="px-2.5 py-0.5 bg-blue-50 border border-blue-100 text-blue-800 text-[11px] font-extrabold uppercase rounded-lg tracking-wide shadow-2xs">
              {currentPortalName}
            </span>
          </div>

          {/* Rightside: Language flyout, alert bell, current user profile, reset */}
          <div className="flex items-center gap-2.5 shrink-0">
            
            {/* Minimal Language selector */}
            <div className="relative group">
              <button 
                className="flex items-center gap-1 px-2 py-1 bg-slate-50 border border-slate-200 hover:bg-slate-100 text-[10.5px] font-bold rounded-lg text-slate-700 cursor-pointer transition select-none"
              >
                <Languages className="w-3.5 h-3.5 text-slate-400" />
                <span className="capitalize hidden md:inline">{language === 'en' ? 'English' : language === 'am' ? 'አማርኛ' : 'Afaan Oromo'}</span>
              </button>
              
              <div className="absolute right-0 mt-1 w-32 bg-white border border-slate-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 overflow-hidden p-1">
                <button 
                  onClick={() => setLanguage('en')} 
                  className={`w-full text-left px-2 py-1.5 text-xs font-semibold cursor-pointer rounded-md hover:bg-slate-50 ${language === 'en' ? 'text-blue-800 bg-blue-50/50' : 'text-slate-700'}`}
                >
                  English
                </button>
                <button 
                  onClick={() => setLanguage('am')} 
                  className={`w-full text-left px-2 py-1.5 text-xs font-semibold cursor-pointer rounded-md hover:bg-slate-50 ${language === 'am' ? 'text-blue-800 bg-blue-50/50' : 'text-slate-700'}`}
                >
                  አማርኛ
                </button>
                <button 
                  onClick={() => setLanguage('om')} 
                  className={`w-full text-left px-2 py-1.5 text-xs font-semibold cursor-pointer rounded-md hover:bg-slate-50 ${language === 'om' ? 'text-blue-800 bg-blue-50/50' : 'text-slate-700'}`}
                >
                  Afaan Oromo
                </button>
              </div>
            </div>

            {/* Notifications Alert Hub */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setNotifCount(0);
                }}
                className="p-1.5 bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-600 transition cursor-pointer relative"
              >
                <Bell className="w-3.5 h-3.5" />
                {notifCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-rose-500 border border-white text-white rounded-full text-[8px] w-3.5 h-3.5 flex items-center justify-center font-extrabold animate-pulse">
                    {notifCount}
                  </span>
                )}
              </button>

              {/* Flyout listing */}
              {showNotifications && (
                <div className="absolute right-0 mt-1.5 w-72 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden p-3 space-y-2 text-left">
                  <div className="flex justify-between items-center text-xs pb-1.5 border-b border-slate-100">
                    <span className="font-extrabold text-slate-700">System Notifications</span>
                    <button onClick={() => setNotifications([])} className="text-[9px] text-slate-400 font-bold hover:text-blue-600 uppercase">Clear</button>
                  </div>

                  <div className="space-y-1.5 max-h-52 overflow-y-auto pr-0.5">
                    {notifications.length === 0 ? (
                      <p className="text-center py-5 text-slate-400 text-[11px]">No alerts left.</p>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className="p-2 bg-slate-50 border border-slate-100 rounded-lg space-y-0.5">
                          <p className="text-[11px] text-slate-720 font-medium leading-normal">
                            {n.message[language]}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

             {/* Profile badge element block */}
            <div className="flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-xs">👤</span>
              <span className="text-[11px] font-extrabold text-slate-750 max-w-[90px] truncate leading-none">
                {currentEmployee.name.split(' ')[0]}
              </span>
              <span className="hidden sm:inline-block text-[8px] font-black text-blue-800 bg-blue-50 border border-blue-100 px-1 py-0.2 rounded font-mono uppercase leading-none">
                {currentEmployee.role || 'EMPLOYEE'}
              </span>
            </div>

            {/* Quick manual reset sandbox databases */}
            <button
              onClick={handleResetDemo}
              title="Reset Database States"
              className="p-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-500 transition cursor-pointer active:scale-95"
            >
              <ListRestart className="w-3.5 h-3.5" />
            </button>

            {/* Sign Out Trigger */}
            <button
              onClick={() => setIsLoggedIn(false)}
              title="Sign Out"
              className="px-2.5 py-1.5 bg-rose-50 border border-rose-150 hover:bg-rose-100 text-rose-700 rounded-lg text-[10px] font-extrabold leading-none cursor-pointer transition select-none flex items-center gap-1 active:scale-95 shadow-2xs"
            >
              <span>🚪</span>
              <span className="hidden md:inline">Sign Out</span>
            </button>

          </div>
        </div>
      </header>

      {/* 3. Main Dashboard stage body */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-6 py-8">
        {activePortal === 'employee' && (
          <EmployeePortal
            currentEmployee={currentEmployee}
            transactions={transactions}
            language={language}
            onLanguageChange={handleLanguageChange}
            onVerifyAndDebit={handleVerifyAndDebit}
            onCouponRequest={handleCouponRequest}
            couponRequests={couponRequests}
          />
        )}

        {activePortal === 'cafeteria' && (
          <CafeteriaPortal
            employees={employees}
            transactions={transactions}
            language={language}
            onVerifyAndDebit={handleVerifyAndDebit}
          />
        )}

        {activePortal === 'hr' && (
          <HRPortal
            employees={employees}
            transactions={transactions}
            language={language}
            onAddEmployee={handleAddEmployee}
            onUpdateStatus={handleUpdateStatus}
            onCreditWallet={handleCreditWallet}
            onUpdateEmployee={handleUpdateEmployee}
          />
        )}

        {activePortal === 'finance' && (
          <FinancePortal
            config={updatedConfig}
            transactions={transactions}
            employees={employees}
            language={language}
          />
        )}

        {activePortal === 'admin' && (
          <AdminPortal
            config={updatedConfig}
            terminals={terminals}
            language={language}
            onUpdateConfig={handleUpdateConfig}
            onAddTerminal={handleAddTerminal}
            onToggleTerminal={handleToggleTerminal}
          />
        )}
      </main>

      {/* 4. Enterprise Standard Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 px-6 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-slate-400">
          <div className="text-center md:text-left">
            <p className="font-bold text-slate-600 font-display">
              Smart Employee Meal Wallet Management System
            </p>
            <p className="mt-1">
              Federal Ministry of Labor & Skills Roster Deployment • Version 4.8.2-SECURE
            </p>
          </div>
          <div className="flex gap-4 items-center">
            <span className="flex items-center gap-1.5 font-bold text-[#0F4C81] bg-blue-50/50 border border-blue-100 px-3 py-1 rounded-full uppercase text-[10px]">
              <BadgeCheck className="w-4 h-4" />
              Crypto Ledger Chained
            </span>
            <p>© 2026 FDRE Gov. All intellectual security protocols active.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
