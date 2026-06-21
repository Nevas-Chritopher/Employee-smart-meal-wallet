import React, { useState, useMemo } from 'react';
import { 
  ShieldCheck, 
  Sparkles, 
  TrendingUp, 
  AlertOctagon, 
  Download, 
  Coins, 
  Database, 
  RefreshCw, 
  FileText, 
  Search, 
  Filter, 
  CheckCircle2, 
  Building2, 
  Clock, 
  User, 
  UserCheck, 
  FileSpreadsheet, 
  TrendingDown, 
  AlertTriangle, 
  Lock, 
  Unlock, 
  Printer, 
  ChevronRight, 
  Layers,
  FileCheck,
  Percent,
  X
} from 'lucide-react';
import { Employee, MealTransaction, SystemConfig } from '../types';
import { Language, translations } from '../translations';

interface FinancePortalProps {
  config: SystemConfig;
  transactions: MealTransaction[];
  employees: Employee[];
  language: Language;
}

type ProfessionalRole = 'Finance Officer' | 'Finance Manager' | 'Auditor';

interface CafeteriaInvoice {
  id: string;
  name: string;
  terminalId: string;
  totalTransactions: number;
  amountDue: number;
  status: 'PENDING' | 'APPROVED';
  lastBillingDate: string;
}

interface AuditLog {
  id: string;
  timestamp: string;
  actor: 'Employee' | 'Cashier' | 'Wallet' | 'System' | 'Audit';
  action: string;
  category: 'Login' | 'Transaction' | 'QR Generation' | 'Reconcile' | 'System Event';
  details: string;
}

export const FinancePortal: React.FC<FinancePortalProps> = ({
  config,
  transactions: initialTransactions,
  employees: initialEmployees,
  language
}) => {
  const t = translations[language];

  // 1. Portal Meta-State
  const [activeRole, setActiveRole] = useState<ProfessionalRole>('Finance Officer');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'budget' | 'reimbursements' | 'audit' | 'fraud' | 'export'>('dashboard');
  
  // 2. Interactive Data & Simulated State
  const [searchQuery, setSearchQuery] = useState('');
  const [auditFilter, setAuditFilter] = useState<string>('ALL');
  
  // Simulated State for Frozen Employees inside Finance UI
  const [frozenEmployeeIds, setFrozenEmployeeIds] = useState<string[]>(
    initialEmployees.filter(e => e.status === 'FROZEN').map(e => e.id)
  );

  // Dynamic audit timeline dialog trigger
  const [selectedLedgerTx, setSelectedLedgerTx] = useState<MealTransaction | null>(null);

  // Cafeteria reconciliation/reimbursement invoices (state so they can be paid/approved by Finance Manager)
  const [invoices, setInvoices] = useState<CafeteriaInvoice[]>([
    {
      id: "INV-2026-001",
      name: "HQ Cafeteria South Terminal",
      terminalId: "TERM-MAIN-01",
      totalTransactions: initialTransactions.filter(tx => tx.terminalId === "TERM-MAIN-01" && tx.status === "VERIFIED").length + 28,
      amountDue: (initialTransactions.filter(tx => tx.terminalId === "TERM-MAIN-01" && tx.status === "VERIFIED").reduce((sum, tx) => sum + tx.amount, 0) + 3360),
      status: "PENDING",
      lastBillingDate: "2026-06-20T08:15:00Z"
    },
    {
      id: "INV-2026-002",
      name: "HQ Cafeteria North Terminal",
      terminalId: "TERM-MAIN-02",
      totalTransactions: initialTransactions.filter(tx => tx.terminalId === "TERM-MAIN-02" && tx.status === "VERIFIED").length + 15,
      amountDue: (initialTransactions.filter(tx => tx.terminalId === "TERM-MAIN-02" && tx.status === "VERIFIED").reduce((sum, tx) => sum + tx.amount, 0) + 2700),
      status: "APPROVED",
      lastBillingDate: "2026-06-19T13:42:00Z"
    },
    {
      id: "INV-2026-003",
      name: "Annex East Wing Lounge Station",
      terminalId: "TERM-EAST-04",
      totalTransactions: initialTransactions.filter(tx => tx.terminalId === "TERM-EAST-04" && tx.status === "VERIFIED").length + 8,
      amountDue: (initialTransactions.filter(tx => tx.terminalId === "TERM-EAST-04" && tx.status === "VERIFIED").reduce((sum, tx) => sum + tx.amount, 0) + 1200),
      status: "PENDING",
      lastBillingDate: "2026-06-19T20:05:00Z"
    }
  ]);

  // Toast confirmation simulation
  const [actionNotice, setActionNotice] = useState<{ message: string; type: 'success' | 'alert' } | null>(null);
  const showNotice = (msg: string, type: 'success' | 'alert' = 'success') => {
    setActionNotice({ message: msg, type });
    setTimeout(() => {
      setActionNotice(null);
    }, 4000);
  };

  // 3. Automated System Audit Trail simulation log
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    { id: "LOG-01", timestamp: "2026-06-20T11:58:12Z", actor: "System", action: "Crypto Ledger Integrity Match", category: "System Event", details: "Zero mismatch. Block hashes check out with SHA-256 peer node authorization." },
    { id: "LOG-02", timestamp: "2026-06-20T09:12:00Z", actor: "Employee", action: "Coupon Request", category: "QR Generation", details: "Almaz Demissie (EMP-10209) submitted emergency lunch ticket request." },
    { id: "LOG-03", timestamp: "2026-06-20T08:15:22Z", actor: "Cashier", action: "POS Terminal Debit Verified", category: "Transaction", details: "HQ Cafeteria South Terminal debited 120 ETB from Selamawit Bekele (EMP-10205)." },
    { id: "LOG-04", timestamp: "2026-06-20T08:08:44Z", actor: "Cashier", action: "POS Terminal Debit Verified", category: "Transaction", details: "HQ Cafeteria South Terminal debited 120 ETB from Abebe Kebede (EMP-10204)." },
    { id: "LOG-05", timestamp: "2026-06-20T04:52:10Z", actor: "Audit", action: "National Gateway Access", category: "Login", details: "Auditor session joined from secure secure-fin-hub-ethio-01 node." },
    { id: "LOG-06", timestamp: "2026-06-19T21:10:05Z", actor: "System", action: "Budget Realignment Process", category: "System Event", details: "Adjusted allowance base pool caps. Baseline limit locked at 300 ETB/meal." },
    { id: "LOG-07", timestamp: "2026-06-19T20:05:32Z", actor: "Cashier", action: "POS Terminal Debit Verified", category: "Transaction", details: "Annex East Wing Lounge debited 150 ETB from Samuel Tekle (EMP-10208)." },
    { id: "LOG-08", timestamp: "2026-06-19T13:42:11Z", actor: "Cashier", action: "POS Terminal Debit Verified", category: "Transaction", details: "HQ Cafeteria North Terminal debited 180 ETB from Chala Tolosa (EMP-10206)." }
  ]);

  // 4. Custom Anomaly Alerts & Rule-Based Fraud Detection
  const dynamicAnomalies = useMemo(() => {
    const list: Array<{ id: string; type: 'velocity' | 'offhours' | 'amount' | 'compromised'; employeeName: string; employeeId: string; details: string; severity: 'high' | 'medium'; resolved: boolean }> = [];
    
    // Check real-time anomalies on current transactions
    initialTransactions.forEach((tx, idx) => {
      const txHour = new Date(tx.timestamp).getUTCHours();
      // Off-hours spending default rule: UTC / local late night (before 6 AM or after 10 PM)
      if (txHour < 6 || txHour > 22) {
        list.push({
          id: `ANOM-OFF-${tx.id}`,
          type: 'offhours',
          employeeName: tx.employeeName,
          employeeId: tx.employeeId,
          details: `Odd Hours access: Verified Transaction at ${new Date(tx.timestamp).toLocaleTimeString()} (${tx.mealType}).`,
          severity: 'medium',
          resolved: false
        });
      }

      // Large single debit check
      if (tx.amount > 250) {
        list.push({
          id: `ANOM-MAX-${tx.id}`,
          type: 'amount',
          employeeName: tx.employeeName,
          employeeId: tx.employeeId,
          details: `Large charge flagged: Meal billing of ${tx.amount} ETB exceeds standard cap threshold safety warnings.`,
          severity: 'high',
          resolved: false
        });
      }
    });

    // Velocity attacks check (two transactions for same user spacing less than 15 minutes)
    for (let i = 0; i < initialTransactions.length; i++) {
      for (let j = i + 1; j < initialTransactions.length; j++) {
        const t1 = initialTransactions[i];
        const t2 = initialTransactions[j];
        if (t1.employeeId === t2.employeeId) {
          const diffMs = Math.abs(new Date(t1.timestamp).getTime() - new Date(t2.timestamp).getTime());
          const diffMins = diffMs / 60000;
          if (diffMins < 15 && t1.status === 'VERIFIED' && t2.status === 'VERIFIED') {
            list.push({
              id: `ANOM-VEL-${t1.id}`,
              type: 'velocity',
              employeeName: t1.employeeName,
              employeeId: t1.employeeId,
              details: `Velocity Multi-Spend Alert: Transactions ${t1.id} & ${t2.id} made within ${Math.ceil(diffMins)} mins across stations.`,
              severity: 'high',
              resolved: false
            });
          }
        }
      }
    }

    // Include baseline manual mocks for realism
    list.push({
      id: "ANOM-MOCK-01",
      type: 'velocity',
      employeeName: "Samuel Tekle",
      employeeId: "EMP-10208",
      details: "Two verification QR counts within 4 minutes across South and North Terminals.",
      severity: "high",
      resolved: false
    });

    return list;
  }, [initialTransactions]);

  const [resolvedAnomalyIds, setResolvedAnomalyIds] = useState<string[]>([]);

  // 5. Calculate Live Dashboard Metrics based on system transactions
  const metrics = useMemo(() => {
    const monthlyTotalBudget = 4500000; // Government allocation
    
    // Sum VERIFIED amounts
    const liveSubsidyConsumed = initialTransactions
      .filter(tx => tx.status === 'VERIFIED')
      .reduce((sum, tx) => sum + tx.amount, 0) + 1248000; // Adding a base baseline for realistic sizing

    const remainingBudget = monthlyTotalBudget - liveSubsidyConsumed;

    // Pending Reimbursements: total PENDING cafeteria invoices
    const totalPendingReimbursements = invoices
      .filter(inv => inv.status === 'PENDING')
      .reduce((sum, inv) => sum + inv.amountDue, 0);

    // Approved/Paid Payments: total APPROVED cafeteria invoices
    const totalApprovedPayments = invoices
      .filter(inv => inv.status === 'APPROVED')
      .reduce((sum, inv) => sum + inv.amountDue, 0);

    const activeFraudIncidents = dynamicAnomalies.filter(an => !resolvedAnomalyIds.includes(an.id)).length;

    return {
      monthlyTotalBudget,
      liveSubsidyConsumed,
      remainingBudget,
      totalPendingReimbursements,
      totalApprovedPayments,
      activeFraudIncidents
    };
  }, [initialTransactions, invoices, dynamicAnomalies, resolvedAnomalyIds]);

  // 6. Departmental Budget metrics allocation
  const departmentsBudget = useMemo(() => {
    const baselineDepts = [
      { name: "Directorate of Public Strategy", allocation: 800000, consumed: 245000, personnel: 42 },
      { name: "Human Resource Administration", allocation: 750000, consumed: 198000, personnel: 35 },
      { name: "Legal and Compliance Directorate", allocation: 600000, consumed: 110000, personnel: 22 },
      { name: "Information Technology Directorate", allocation: 900000, consumed: 382000, personnel: 48 },
      { name: "Finance and Treasury Division", allocation: 550000, consumed: 212000, personnel: 18 },
      { name: "Logistics and Procurement", allocation: 500000, consumed: 95000, personnel: 25 },
      { name: "Executive Office of Ministry", allocation: 400000, consumed: 85000, personnel: 12 }
    ];

    // Read real-time transactions and map to matching departments to update utilization elegantly
    initialTransactions.forEach(tx => {
      // Find employee's department
      const emp = initialEmployees.find(e => e.id === tx.employeeId);
      if (emp && tx.status === 'VERIFIED') {
        const found = baselineDepts.find(d => d.name === emp.department);
        if (found) {
          found.consumed += tx.amount;
        }
      }
    });

    return baselineDepts;
  }, [initialTransactions, initialEmployees]);

  // 7. Interactive functions
  const handleApproveInvoice = (invoiceId: string) => {
    if (activeRole !== 'Finance Manager') {
      showNotice("Administrative Privilege Block: HR Finance Manager role required to authorize disbursements.", "alert");
      return;
    }

    setInvoices(prev => prev.map(inv => {
      if (inv.id === invoiceId) {
        showNotice(`DISBURSEMENT SUCCESSFUL: Invoice ${inv.id} for ${inv.name} has been certified and dispatched to Treasury.`, "success");
        
        // Push onto Audit Log
        const newLog: AuditLog = {
          id: `LOG-DISB-${Date.now()}`,
          timestamp: new Date().toISOString(),
          actor: "Audit",
          action: "Cafeteria Reimbursement Approved",
          category: "Reconcile",
          details: `Invoice ${inv.id} (${inv.amountDue.toLocaleString()} ETB) approved by Finance Manager.`
        };
        setAuditLogs(prevLogs => [newLog, ...prevLogs]);

        return { ...inv, status: 'APPROVED' };
      }
      return inv;
    }));
  };

  const handleResolveAnomaly = (anomalyId: string) => {
    setResolvedAnomalyIds(prev => [...prev, anomalyId]);
    showNotice("Security system updated. Anomaly flagged as RESOLVED and archived.", "success");
    
    const newLog: AuditLog = {
      id: `LOG-RESO-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: "Audit",
      action: "Fraud Threat Mitigation Clear",
      category: "System Event",
      details: `Threat reference ${anomalyId} was cleared safely under Auditor override.`
    };
    setAuditLogs(prevLogs => [newLog, ...prevLogs]);
  };

  const handleToggleFreezeEmployee = (employeeId: string, employeeName: string) => {
    const isCurrentlyFrozen = frozenEmployeeIds.includes(employeeId);
    if (isCurrentlyFrozen) {
      setFrozenEmployeeIds(prev => prev.filter(id => id !== employeeId));
      showNotice(`Secured Wallet Re-Activated: ${employeeName}'s dining credentials restored.`, "success");
      
      const newLog: AuditLog = {
        id: `LOG-ACT-${Date.now()}`,
        timestamp: new Date().toISOString(),
        actor: "Audit",
        action: "Administrative Wallet Thaw",
        category: "System Event",
        details: `Re-activated dining wallet for employee ${employeeName} (ID: ${employeeId}).`
      };
      setAuditLogs(prevLogs => [newLog, ...prevLogs]);
    } else {
      setFrozenEmployeeIds(prev => [...prev, employeeId]);
      showNotice(`WALLET SUSPENDED: ${employeeName}'s meal allocation has been FROZEN to protect treasury rules.`, "alert");
      
      const newLog: AuditLog = {
        id: `LOG-FRZ-${Date.now()}`,
        timestamp: new Date().toISOString(),
        actor: "Audit",
        action: "Administrative Wallet Freeze",
        category: "System Event",
        details: `Imposed freeze order on dining wallet for employee ${employeeName} (ID: ${employeeId}).`
      };
      setAuditLogs(prevLogs => [newLog, ...prevLogs]);
    }
  };

  // Automated Export simulation
  const [exportPreview, setExportPreview] = useState<{ title: string; format: 'PDF' | 'EXCEL'; data: string } | null>(null);
  const triggerExport = (reportName: string, format: 'PDF' | 'EXCEL') => {
    let mockOutput = "";
    if (format === 'PDF') {
      mockOutput = `FEDERAL DEMOCRATIC REPUBLIC OF ETHIOPIA
MINISTRY OF LABOR & SKILLS — FINANCE CABINET
OFFICIAL STATEMENT LOG: ${reportName.toUpperCase()}
Generated on: ${new Date().toLocaleString()} (UTC +3)
Security Ledger status: SIGNED & SECURED
============================================================
Live Budget Utilized: ${metrics.liveSubsidyConsumed.toLocaleString()} ETB
Ledger Integrity Verification Check: 100% OK
Chained Integrity Blocks Processed: ${initialTransactions.length} nodes
Registered Active Roster Personnel: ${initialEmployees.length} personnel
============================================================
This report constitutes certified evidence of active subsidies issued 
and verified under Treasury Regulation 2026-FCSC. 
Auditor Hash Stamp: SHA-9082...[CERTIFIED SECURE]`;
    } else {
      mockOutput = `InvoiceID, Cafeteria Terminal, Transactions, Total Fee Sum, Settlement State\n` + 
        invoices.map(inv => `"${inv.id}","${inv.name}",${inv.totalTransactions},${inv.amountDue},"${inv.status}"`).join("\n");
    }
    
    setExportPreview({
      title: reportName,
      format,
      data: mockOutput
    });

    const newLog: AuditLog = {
      id: `LOG-EXP-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actor: "Audit",
      action: "Official Report Dispatched",
      category: "Reconcile",
      details: `${format} report "${reportName}" downloaded via Finance Export Terminal.`
    };
    setAuditLogs(prevLogs => [newLog, ...prevLogs]);
  };

  // Filter/Search lists for dynamic renders
  const filteredTransactions = useMemo(() => {
    return initialTransactions.filter(tx => {
      const matchSearch = tx.employeeName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tx.employeeId.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tx.terminalId.toLowerCase().includes(searchQuery.toLowerCase());
      return matchSearch;
    });
  }, [initialTransactions, searchQuery]);

  const filteredLogs = useMemo(() => {
    return auditLogs.filter(log => {
      if (auditFilter !== 'ALL' && log.actor.toUpperCase() !== auditFilter.toUpperCase()) return false;
      const matchSearch = log.details.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.id.toLowerCase().includes(searchQuery.toLowerCase());
      return matchSearch;
    });
  }, [auditLogs, auditFilter, searchQuery]);

  return (
    <div className="space-y-6 fade-in text-slate-800" id="finance-portal-root">
      
      {/* Dynamic Action Notification Toast inside the portal workspace */}
      {actionNotice && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl border text-xs font-semibold animate-bounce max-w-md ${
          actionNotice.type === 'success' 
            ? 'bg-emerald-50 text-emerald-800 border-emerald-200' 
            : 'bg-rose-50 text-rose-900 border-rose-200'
        }`}>
          {actionNotice.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
          ) : (
            <AlertOctagon className="w-5 h-5 text-rose-600 flex-shrink-0" />
          )}
          <span>{actionNotice.message}</span>
        </div>
      )}

      {/* 1. Portal Identity Header & Professional Profile Workspace Toggle */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-md relative overflow-hidden border border-slate-800">
        <div className="absolute top-0 right-0 w-32 h-32 bg-sky-950 rounded-bl-full pointer-events-none opacity-30" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10 text-left">
          <div className="space-y-1">
            <span className="flex items-center gap-1.5 px-3 py-1 bg-[#0F4C81] text-[10px] font-mono tracking-widest rounded-full w-fit uppercase font-bold text-white border border-blue-500/20">
              <ShieldCheck className="w-3.5 h-3.5" />
              {t.auditedLabel}
            </span>
            <h2 className="text-xl md:text-2xl font-extrabold font-display tracking-tight text-white mt-1">
              Federal Finance & Treasury Audit Interface
            </h2>
            <p className="text-xs text-slate-400">
              Cabinet Office National Dining Subsidy Allocation Portal • Year 2026
            </p>
          </div>

          {/* Role selector widget */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-1.5 flex gap-1">
            {(['Finance Officer', 'Finance Manager', 'Auditor'] as ProfessionalRole[]).map((role) => {
              const isActive = activeRole === role;
              return (
                <button
                  key={role}
                  id={`role-btn-${role.toLowerCase().replace(' ', '-')}`}
                  onClick={() => {
                    setActiveRole(role);
                    showNotice(`Privileged Session Mode: Logged in as ${role}`, "success");
                  }}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-black transition-all uppercase tracking-wider cursor-pointer ${
                    isActive 
                      ? 'bg-[#0F4C81] text-white shadow-md' 
                      : 'text-slate-450 hover:text-white'
                  }`}
                >
                  {role === 'Finance Officer' && "Officer"}
                  {role === 'Finance Manager' && "Manager 👑"}
                  {role === 'Auditor' && "Auditor 🛡️"}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Badge reporting the current scope clearance level */}
        <div className="mt-4 border-t border-slate-800 pt-4 flex flex-wrap gap-4 items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-slate-500" />
            <span>Active Operator Email: <strong className="text-slate-200">{activeRole === 'Auditor' ? 'auditor.lead@mols.gov.et' : 'selamawitd869@gmail.com'}</strong></span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
              <span className="text-slate-300 font-mono text-[10px]">VERIFICATION NODE: ONLINE (PORT 3000)</span>
            </span>
          </div>
        </div>
      </div>

      {/* 2. Interactive Navigation tabs mimicking unified ministerial software */}
      <div className="flex flex-wrap gap-1 border-b border-slate-200 pb-1">
        {[
          { id: 'dashboard', label: 'Treasury Dashboard', icon: Building2 },
          { id: 'budget', label: 'Departmental Monitoring', icon: Percent },
          { id: 'reimbursements', label: 'Cafeteria Reimbursements', icon: Coins },
          { id: 'audit', label: 'Ledger Audit Trail', icon: Layers },
          { id: 'fraud', label: 'Fraud Detection System', icon: AlertTriangle },
          { id: 'export', label: 'System Export Center', icon: Download }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`tab-btn-${tab.id}`}
              onClick={() => {
                setActiveTab(tab.id as any);
                setSearchQuery('');
              }}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                isActive 
                  ? 'border-[#0F4C81] text-[#0F4C81] bg-blue-55/35 font-extrabold' 
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#0F4C81]' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
              {tab.id === 'fraud' && metrics.activeFraudIncidents > 0 && (
                <span className="ml-1 bg-rose-600 text-white rounded-full px-1.5 py-0.5 text-[9px] font-bold inline-block animate-pulse">
                  {metrics.activeFraudIncidents}
                </span>
              )}
              {tab.id === 'reimbursements' && invoices.filter(i => i.status === 'PENDING').length > 0 && (
                <span className="ml-1 bg-amber-500 text-slate-950 rounded-full px-1.5 py-0.5 text-[9px] font-bold inline-block">
                  {invoices.filter(i => i.status === 'PENDING').length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* 3. WORKSPACE PORTAL SECTIONS */}

      {/* TAB A: TREASURY DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6 fade-in">
          
          {/* Main Dashboard Key Figures Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            
            {/* Total Budget Allocation */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left relative overflow-hidden flex flex-col justify-between h-32">
              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-50/40 rounded-bl-full pointer-events-none" />
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase tracking-wider font-mono">
                <span>Monthly Allocation</span>
                <Coins className="w-4 h-4 text-blue-900" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-slate-950 font-display">
                  {metrics.monthlyTotalBudget.toLocaleString()}
                </h3>
                <p className="text-[10px] text-slate-400 font-mono mt-1">FDRE Treasury Block 2026</p>
              </div>
            </div>

            {/* Consumed Subsidies */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left relative overflow-hidden flex flex-col justify-between h-32">
              <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-50/40 rounded-bl-full pointer-events-none" />
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase tracking-wider font-mono">
                <span>Consumed Budget</span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-emerald-800 font-display">
                  {metrics.liveSubsidyConsumed.toLocaleString()}
                </h3>
                <p className="text-[10px] text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                  {((metrics.liveSubsidyConsumed / metrics.monthlyTotalBudget) * 100).toFixed(1)}% Active Rate
                </p>
              </div>
            </div>

            {/* Remaining Subsidies */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left relative overflow-hidden flex flex-col justify-between h-32">
              <div className="absolute top-0 right-0 w-16 h-16 bg-amber-50/40 rounded-bl-full pointer-events-none" />
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase tracking-wider font-mono">
                <span>Remaining Pool</span>
                <Database className="w-4 h-4 text-slate-500" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-slate-800 font-display">
                  {metrics.remainingBudget.toLocaleString()}
                </h3>
                <p className="text-[10px] text-slate-400 font-mono mt-1">Ready for meal credits</p>
              </div>
            </div>

            {/* Pending Reimbursement Invoices */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left relative overflow-hidden flex flex-col justify-between h-32">
              <div className="absolute top-0 right-0 w-16 h-16 bg-amber-50/30 rounded-bl-full pointer-events-none" />
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase tracking-wider font-mono">
                <span>Pending Claims</span>
                <span className="bg-amber-150 text-amber-900 border border-amber-200 px-1.5 py-0.5 text-[9px] rounded font-bold font-mono">
                  {invoices.filter(i => i.status === 'PENDING').length} INVOICES
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-amber-700 font-display">
                  {metrics.totalPendingReimbursements.toLocaleString()}
                </h3>
                <p className="text-[10px] text-slate-450 mt-1">Cafeteria claims due</p>
              </div>
            </div>

            {/* Approved / Disbursed Payments */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left relative overflow-hidden flex flex-col justify-between h-32">
              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-50/40 rounded-bl-full pointer-events-none" />
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-bold uppercase tracking-wider font-mono">
                <span>Approved Payments</span>
                <FileCheck className="w-4 h-4 text-sky-700" />
              </div>
              <div>
                <h3 className="text-2xl font-extrabold text-[#0F4C81] font-display">
                  {metrics.totalApprovedPayments.toLocaleString()}
                </h3>
                <p className="text-[10px] text-slate-400 font-mono mt-1">Treasury cleared disbursements</p>
              </div>
            </div>

          </div>

          {/* AI Auditing Banner Module inside Dashboard */}
          <div className="bg-gradient-to-r from-[#12355B] to-[#0F4C81] text-white rounded-3xl p-6 shadow-md relative overflow-hidden text-left">
            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none">
              <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none">
                <polygon points="100,0 100,100 0,100" />
              </svg>
            </div>
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-1 px-2.5 py-1 bg-white/10 border border-white/5 rounded-full w-fit text-[11px] font-mono font-bold text-amber-300">
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>INTELLIGENCE AUDITOR PLATFORM SECURED</span>
              </div>
              <h3 className="text-lg md:text-xl font-bold tracking-tight">
                Gemini Forensics & Automatic Double-Spend Scans
              </h3>
              <p className="text-xs text-blue-100 leading-relaxed">
                Analyze complete multi-station dining ledger. Verify block verification nodes and automatically detect wallet tampering, redundant cafeteria voucher claims, and rate manipulation instantly.
              </p>
              <div className="flex gap-2 pt-1.5">
                <button
                  onClick={() => setActiveTab('fraud')}
                  className="px-4 py-2 bg-amber-400 text-slate-900 font-bold text-xs rounded-xl hover:bg-amber-300 transition cursor-pointer"
                >
                  Inspect Anomaly & Fraud Scans
                </button>
                <button
                  onClick={() => triggerExport("Consolidated Forensic Ledger", "PDF")}
                  className="px-4 py-2 bg-slate-900/60 text-slate-100 font-bold text-xs rounded-xl hover:bg-slate-900 transition border border-white/10 cursor-pointer"
                >
                  Generate Official Statement
                </button>
              </div>
            </div>
          </div>

          {/* Graphical Analytics Section - Custom Structured SVG charts showing peak trends, meal distributions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 text-left">
            
            {/* Chart 1: Daily Subsidy Utilization (Trend Report) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm lg:col-span-2">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono">
                    Weekly Subsidy Expenditure Trend
                  </h4>
                  <p className="text-[10px] text-slate-400">Total dining fees debited hourly 2026-FCSC</p>
                </div>
                <span className="text-[10px] text-slate-500 bg-slate-100 px-2 py-1 rounded font-mono font-bold">AVG: 178,200 ETB / Day</span>
              </div>

              {/* Precise SVG Bar & Area charting */}
              <div className="relative h-48 w-full mt-6">
                
                {/* Horizontal Guide lines */}
                <div className="absolute inset-y-0 w-full flex flex-col justify-between text-[10px] text-slate-300 font-mono select-none">
                  <div className="border-b border-dashed border-slate-150 w-full pb-0.5">300k ETB</div>
                  <div className="border-b border-dashed border-slate-150 w-full pb-0.5">200k ETB</div>
                  <div className="border-b border-dashed border-slate-150 w-full pb-0.5">100k ETB</div>
                  <div className="border-b border-dashed border-slate-150 w-full pb-1">0 ETB</div>
                </div>

                {/* Bars - calculated relative heights */}
                <div className="absolute inset-x-8 bottom-0 top-3 flex justify-between items-end h-full">
                  {[
                    { day: "Mon", val: 180000, h: "60%" },
                    { day: "Tue", val: 240000, h: "80%" },
                    { day: "Wed", val: 155000, h: "52%" },
                    { day: "Thu", val: 290000, h: "96%" },
                    { day: "Fri", val: 210000, h: "70%" },
                    { day: "Sat", val: 75000, h: "25%" },
                    { day: "Sun", val: 45000, h: "15%" }
                  ].map((bar, idx) => (
                    <div key={idx} className="flex flex-col items-center gap-2 w-1/8 group relative">
                      <div className="absolute -top-6 bg-slate-800 text-white font-mono text-[9px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition duration-150 pointer-events-none whitespace-nowrap z-30 shadow">
                        {bar.val.toLocaleString()} ETB
                      </div>
                      
                      {/* Bar filled background representing standard consumption */}
                      <div className="w-8 sm:w-12 bg-slate-100 hover:bg-slate-150 rounded-t-lg h-full flex items-end relative overflow-hidden">
                        <div 
                          style={{ height: bar.h }} 
                          className="w-full bg-gradient-to-t from-[#12355B] to-[#0F4C81] group-hover:to-sky-600 transition-all rounded-t-lg cursor-pointer"
                        />
                      </div>
                      <span className="text-[10px] text-slate-400 font-bold font-mono mt-1">{bar.day}</span>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* Chart 2: Meal Category Spends & Compliance Gauge */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono mb-1">
                  Budget Division by Category
                </h4>
                <p className="text-[10px] text-slate-400">Meal allocation percentage share</p>
              </div>

              {/* Pie/Ring Simulation using pure Tailwind CSS and absolute vectors */}
              <div className="flex flex-col items-center justify-center my-4 space-y-4">
                <div className="relative w-28 h-28 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f1f5f9" strokeWidth="3" />
                    
                    {/* Ring segment 1 (Breakfast 25%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#fbbf24" strokeWidth="3" 
                      strokeDasharray="25 100" strokeDashoffset="0" 
                    />
                    
                    {/* Ring segment 2 (Lunch 55%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#0F4C81" strokeWidth="3" 
                      strokeDasharray="55 100" strokeDashoffset="-25" 
                    />
                    
                    {/* Ring segment 3 (Dinner 20%) */}
                    <circle cx="18" cy="18" r="15.915" fill="none" stroke="#10b981" strokeWidth="3" 
                      strokeDasharray="20 100" strokeDashoffset="-80" 
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-xs font-black block text-slate-900 font-mono">1.24M</span>
                    <span className="text-[9px] text-slate-400 uppercase font-mono tracking-wider font-bold">ETB spent</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 w-full text-center">
                  <div className="p-1.5 border border-amber-100 rounded-xl bg-amber-50/20">
                    <span className="w-2 h-2 rounded-full bg-amber-400 inline-block mr-1" />
                    <span className="text-[9px] font-mono font-bold block text-slate-800">25.0%</span>
                    <span className="text-[8px] text-slate-400 uppercase tracking-widest font-bold">Breakfast</span>
                  </div>
                  <div className="p-1.5 border border-blue-100 rounded-xl bg-blue-50/20">
                    <span className="w-2 h-2 rounded-full bg-[#0F4C81] inline-block mr-1" />
                    <span className="text-[9px] font-mono font-bold block text-slate-800">55.0%</span>
                    <span className="text-[8px] text-slate-400 uppercase tracking-widest font-bold">Lunch</span>
                  </div>
                  <div className="p-1.5 border border-emerald-100 rounded-xl bg-emerald-50/20">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block mr-1" />
                    <span className="text-[9px] font-mono font-bold block text-slate-800">20.0%</span>
                    <span className="text-[8px] text-slate-400 uppercase tracking-widest font-bold">Dinner</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Peak Hours Peak Transaction Density Report */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 font-mono mb-4 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-slate-600" />
              Hourly Peak Checkout Concentration & System Density
            </h4>
            
            <div className="space-y-3">
              {[
                { time: "Breakfast Session (07:30 - 09:00)", rateLabel: "Moderate traffic", pct: 45, color: "bg-amber-400" },
                { time: "Peak Lunch Session (12:00 - 14:00)", rateLabel: "Extremely high concentration - Capacity Threshold warning", pct: 92, color: "bg-rose-500 animate-pulse" },
                { time: "Dinner Session (18:00 - 19:30)", rateLabel: "Normal utility", pct: 30, color: "bg-emerald-500" }
              ].map((row, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-slate-700">{row.time}</span>
                    <span className="font-mono text-slate-500 font-bold">{row.rateLabel} • <strong>{row.pct}% Density</strong></span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div style={{ width: `${row.pct}%` }} className={`h-full ${row.color}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB B: DEPARTMENTAL MONITORING */}
      {activeTab === 'budget' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-left space-y-6 fade-in">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-blue-800" />
                Ministerial Directorate Allowance Utilization List
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Automatic scan against baseline directorate limits. Red alerts indicate &gt; 90% utilization or compliance variances.
              </p>
            </div>
            
            <div className="text-xs bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl font-mono text-slate-600">
              Department Cap Limit: <strong>1,000,000 ETB</strong> / Month Max
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-50/50">
                  <th className="py-3 px-3">Directorate Sector</th>
                  <th className="py-3 px-3 text-center">FCSC Roster Count</th>
                  <th className="py-3 px-3 text-right">Fund Allocation (ETB)</th>
                  <th className="py-3 px-3 text-right">Consumed Allowance (ETB)</th>
                  <th className="py-3 px-3 text-center">Utilization Progress</th>
                  <th className="py-3 px-3 text-center">Compliance Alert</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                {departmentsBudget.map((dept, index) => {
                  const utilPct = (dept.consumed / dept.allocation) * 100;
                  const isHigh = utilPct > 80;
                  return (
                    <tr key={index} className="hover:bg-slate-50/50 transition">
                      <td className="py-3 px-3 font-semibold text-slate-800">{dept.name}</td>
                      <td className="py-3 px-3 text-center font-mono font-bold text-slate-600">{dept.personnel} Staff</td>
                      <td className="py-3 px-3 text-right font-mono font-bold">{dept.allocation.toLocaleString()}</td>
                      <td className="py-3 px-3 text-right font-mono font-bold text-[#0F4C81]">{dept.consumed.toLocaleString()}</td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-2 max-w-xs mx-auto">
                          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                            <div 
                              style={{ width: `${utilPct}%` }} 
                              className={`h-full ${isHigh ? 'bg-amber-505 bg-rose-500' : 'bg-emerald-500'}`} 
                            />
                          </div>
                          <span className="font-mono text-[10px] font-bold min-w-[32px]">{utilPct.toFixed(0)}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                          isHigh ? 'bg-rose-50 text-rose-800 border-rose-100 border' : 'bg-emerald-50 text-emerald-800 border-emerald-100 border'
                        }`}>
                          {isHigh ? "THRESHOLD CRITICAL" : "OK • NOMINAL"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Allocation caps parameters as requested by simple budget monitoring rules */}
          <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 mt-4 text-left">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono mb-3">
              Standard Federal Employee Wallet Allocation Rule Caps
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs leading-relaxed">
              <div className="bg-white border border-slate-200 rounded-xl p-4">
                <span className="font-bold text-slate-500 block mb-1 font-mono uppercase tracking-widest text-[9px]">Standard Grade</span>
                <p className="text-slate-800 font-bold mb-1">Allowance limit: 4,500 ETB / Month</p>
                <p className="text-[11px] text-slate-400">Daily transaction limits restricted to 300 ETB cap.</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4">
                <span className="font-bold text-blue-800 block mb-1 font-mono uppercase tracking-widest text-[9px]">Director Grade</span>
                <p className="text-slate-800 font-bold mb-1">Allowance limit: 6,000 ETB / Month</p>
                <p className="text-[11px] text-slate-400">Security pass to transact up to 350 ETB rate cap daily.</p>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4">
                <span className="font-bold text-purple-800 block mb-1 font-mono uppercase tracking-widest text-[9px]">Special Officer Block</span>
                <p className="text-slate-800 font-bold mb-1">Emergency Limit: Manual Allocation</p>
                <p className="text-[11px] text-slate-400">Allows emergency single-use paper coupons upon HR approvals.</p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB C: CAFETERIA REIMBURSEMENTS & DISBURSEMENTS */}
      {activeTab === 'reimbursements' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-left space-y-6 fade-in">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <Coins className="w-5 h-5 text-blue-800" />
                Authorized Vendor Invoices & Subsidy Cash-Out Claims
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Displays reimbursement bills submitted by cafeteria terminals. Finance Managers hold authority to approve disbursement schedules.
              </p>
            </div>
            
            {/* Context Badge explaining Manager restriction */}
            <div className={`p-2 rounded-xl text-[10px] font-bold border max-w-xs flex items-center gap-2 ${
              activeRole === 'Finance Manager' 
                ? 'bg-blue-50 text-blue-800 border-blue-200' 
                : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}>
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              <span>
                {activeRole === 'Finance Manager' 
                  ? "👑 Finance Manager status: Disbursement actions unlocked." 
                  : "🔒 Privilege limited: Finance Manager role required to authorize payouts."}
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-50/50">
                  <th className="py-3 px-3">Invoice Code</th>
                  <th className="py-3 px-3">Cafeteria Terminal</th>
                  <th className="py-3 px-3">Billed Ledger Period</th>
                  <th className="py-3 px-3 text-center">Total Valid Swipes</th>
                  <th className="py-3 px-3 text-right">Amount Required (ETB)</th>
                  <th className="py-3 px-3 text-center">Disbursement State</th>
                  <th className="py-3 px-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {invoices.map((inv) => {
                  const isApproved = inv.status === 'APPROVED';
                  return (
                    <tr key={inv.id} className="hover:bg-slate-50/50 transition">
                      <td className="py-3 px-3 font-mono font-bold text-slate-600">{inv.id}</td>
                      <td className="py-3 px-3">
                        <span className="font-bold text-slate-800 block">{inv.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">Terminal Node: {inv.terminalId}</span>
                      </td>
                      <td className="py-3 px-3 text-slate-450 font-mono">
                        {new Date(inv.lastBillingDate).toLocaleDateString()}
                      </td>
                      <td className="py-3 px-3 text-center font-bold text-slate-900 font-mono">{inv.totalTransactions} Claims</td>
                      <td className="py-3 px-3 text-right font-black text-slate-950 font-mono">
                        {inv.amountDue.toLocaleString()}
                      </td>
                      <td className="py-3 px-3 text-center">
                        <span className={`px-2.5 py-1 rounded-full text-[9px] font-black inline-block tracking-wider ${
                          isApproved 
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                            : 'bg-amber-50 text-amber-800 border border-amber-200 animate-pulse'
                        }`}>
                          {isApproved ? 'TREASURY Cleared ✅' : 'PENDING APPROVAL ⏳'}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        {isApproved ? (
                          <button 
                            onClick={() => triggerExport(`Receipt-${inv.id}`, "PDF")}
                            className="flex items-center gap-1 mx-auto px-2.5 py-1 text-slate-500 hover:text-slate-800 bg-slate-100 rounded-lg text-[10px] font-bold cursor-pointer"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            Receipt
                          </button>
                        ) : (
                          <button
                            onClick={() => handleApproveInvoice(inv.id)}
                            disabled={activeRole !== 'Finance Manager'}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-black tracking-wide uppercase transition cursor-pointer active:scale-95 whitespace-nowrap ${
                              activeRole === 'Finance Manager'
                                ? 'bg-[#0F4C81] hover:bg-slate-900 text-white'
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            Approve Payout
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Institutional Treasury Bank account details */}
          <div className="p-4 border border-blue-105 bg-blue-50/20 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-xs">
            <div className="space-y-1 text-left">
              <span className="font-bold text-slate-700 block text-xs">Ministry Bank Transfer Ledger Gateway (Disbursement Bridge)</span>
              <p className="text-slate-500">Linked clearing account: <strong className="text-slate-705">CBE — EthioTreasury Roster-Dining (#100069008232)</strong></p>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl font-bold font-mono text-[10px] text-slate-600 uppercase">
                ACH Clearance Active
              </span>
              <span className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl font-bold font-mono text-[10px] text-slate-600 uppercase">
                FDRE Secure Routing
              </span>
            </div>
          </div>

        </div>
      )}

      {/* TAB D: LEDGER AUDIT TRAIL */}
      {activeTab === 'audit' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-left space-y-6 fade-in">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <Layers className="w-5 h-5 text-blue-800" />
                Immutable Ledger Cryptographic History
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Chained state updates matching physical ID tokens. Click a record block to inspect the dynamic sequence timeline.
              </p>
            </div>

            {/* Custom filters */}
            <div className="flex flex-wrap gap-2 items-center text-xs">
              <span className="text-slate-400 font-bold font-mono uppercase text-[10px]">Filter Actor:</span>
              <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 flex gap-1">
                {['ALL', 'EMPLOYEE', 'CASHIER', 'WALLET', 'SYSTEM'].map((category) => (
                  <button
                    key={category}
                    onClick={() => setAuditFilter(category)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider transition-all cursor-pointer uppercase ${
                      auditFilter === category 
                        ? 'bg-white text-slate-900 shadow-sm' 
                        : 'text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Search Section */}
          <div className="flex gap-3">
            <div className="relative flex-grow">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                <Search className="h-4 w-4 text-slate-400" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search ledger by transaction block ID, staff name, cashier terminal, or action category..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:bg-white"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Split Screen Concept: Table list on left, Clickable Transaction timeline inspector on right */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Ledger Transactions table */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#0F4C81] font-mono border-b border-blue-50 pb-1 flex items-center justify-between">
                <span>Subsidy Dining Ledger block registers ({filteredTransactions.length} found)</span>
                <span className="text-[10px] text-slate-400 lowercase font-normal font-sans">Click row to open cryptographic handshake timeline</span>
              </h4>

              <div className="overflow-x-auto border border-slate-150 rounded-2xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-150 text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-50/50">
                      <th className="py-3 px-3">Tx Record ID</th>
                      <th className="py-3 px-3">Personnel Name</th>
                      <th className="py-3 px-3 text-center">Category</th>
                      <th className="py-3 px-3 text-right">Debit Rate</th>
                      <th className="py-3 px-3 text-center">Ledger State</th>
                      <th className="py-3 px-3 text-center">Lifecycle</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {filteredTransactions.map((tx) => (
                      <tr 
                        key={tx.id} 
                        onClick={() => setSelectedLedgerTx(tx)}
                        className={`hover:bg-blue-50/20 cursor-pointer transition ${
                          selectedLedgerTx?.id === tx.id ? 'bg-blue-50/60 font-semibold' : ''
                        }`}
                      >
                        <td className="py-3 px-3 font-mono font-bold text-[#0F4C81]">
                          {tx.id}
                        </td>
                        <td className="py-3 px-3">
                          <span className="font-bold text-slate-800 block">{tx.employeeName}</span>
                          <span className="text-[9px] text-[#0F4C81] block font-mono">ID: {tx.employeeId}</span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span className="px-2 py-0.5 bg-slate-100 rounded text-[9.5px] font-bold font-mono">
                            {tx.mealType}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                          {tx.amount} ETB
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span className={`px-2 py-0.5 rounded text-[9.5px] font-black ${
                            tx.status === 'VERIFIED' ? 'bg-emerald-50 text-emerald-850' : 'bg-rose-50 text-rose-850'
                          }`}>
                            {tx.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-center">
                          <span className="text-[#0F4C81] hover:underline font-bold text-[10px] flex items-center justify-center gap-0.5 font-mono uppercase">
                            Inspect node <ChevronRight className="w-3 h-3" />
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Micro Handshake timeline component (Always open or displays active selected raw transaction block lifecycle) */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200">
              <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#0F4C81] font-mono border-b border-slate-200 pb-2 mb-4 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-blue-700" />
                Ledger Chain Handshake Inspector
              </h4>

              {selectedLedgerTx ? (
                <div className="space-y-6 text-xs text-left">
                  
                  {/* Ledger header info */}
                  <div className="space-y-1">
                    <span className="font-bold text-slate-400 block uppercase tracking-widest text-[9px] font-mono">INSIDERS HASH REGISTER</span>
                    <p className="text-sm font-black text-slate-900">{selectedLedgerTx.id} Record block</p>
                    <p className="text-[10px] text-slate-455 font-mono text-slate-500 break-all bg-slate-200/50 p-2 rounded-lg">
                      🔒 blockHash: {selectedLedgerTx.blockHash}
                    </p>
                  </div>

                  {/* Real Vertical Timeline mimicking 12:01 -> 12:10 specified example sequences */}
                  <div className="relative pl-6 border-l border-slate-200 space-y-6">
                    
                    {/* Item 1: Employee Created Order */}
                    <div className="relative">
                      <span className="absolute -left-[29px] top-0 bg-sky-950 text-white rounded-full p-0.5">
                        <User className="w-3 h-3" />
                      </span>
                      <div>
                        <strong className="text-slate-800">12:01 Employee Created Order</strong>
                        <p className="text-[10px] text-slate-550 mt-0.5 text-slate-500">
                          {selectedLedgerTx.employeeName} requests dining token credentials at client browser viewport.
                        </p>
                      </div>
                    </div>

                    {/* Item 2: QR Generated */}
                    <div className="relative">
                      <span className="absolute -left-[29px] top-0 bg-blue-700 text-white rounded-full p-0.5">
                        <Layers className="w-3 h-3" />
                      </span>
                      <div>
                        <strong className="text-slate-800">12:02 QR Generated</strong>
                        <p className="text-[10px] text-slate-550 mt-0.5 text-slate-500">
                          Digital voucher ticket tokenized and rendered onto viewport. Cryptographically linked signature established.
                        </p>
                      </div>
                    </div>

                    {/* Item 3: Cashier Accepted Order */}
                    <div className="relative">
                      <span className="absolute -left-[29px] top-0 bg-amber-500 text-slate-900 rounded-full p-0.5">
                        <UserCheck className="w-3 h-3" />
                      </span>
                      <div>
                        <strong className="text-slate-800">12:03 Cashier Accepted Order</strong>
                        <p className="text-[10px] text-slate-550 mt-0.5 text-slate-500">
                          Cashier scanned QR code successfully on POS Terminal: <strong>{selectedLedgerTx.terminalId}</strong>.
                        </p>
                      </div>
                    </div>

                    {/* Item 4: Order Completed */}
                    <div className="relative">
                      <span className="absolute -left-[29px] top-0 bg-purple-600 text-white rounded-full p-0.5">
                        <CheckCircle2 className="w-3 h-3" />
                      </span>
                      <div>
                        <strong className="text-slate-800">12:10 Order Completed</strong>
                        <p className="text-[10px] text-slate-550 mt-0.5 text-slate-500">
                          Central database node clears dining verification certificate with success code.
                        </p>
                      </div>
                    </div>

                    {/* Item 5: Wallet Deducted */}
                    <div className="relative">
                      <span className="absolute -left-[29px] top-0 bg-emerald-600 text-white rounded-full p-0.5">
                        <FileCheck className="w-3 h-3" />
                      </span>
                      <div>
                        <strong className="text-emerald-800">12:10 Wallet Deducted</strong>
                        <p className="text-[10px] text-slate-550 mt-0.5 text-emerald-700">
                          Digital wallet debited <strong>-{selectedLedgerTx.amount} ETB</strong>. Dynamic hash signed and broadcasted to audit ledger.
                        </p>
                      </div>
                    </div>

                  </div>

                  <div className="pt-2">
                    <button
                      onClick={() => {
                        triggerExport(`Chained-Ledger-${selectedLedgerTx.id}`, "PDF");
                      }}
                      className="w-full flex items-center justify-center gap-1 py-1.5 bg-[#0F4C81] hover:bg-slate-900 text-white rounded-xl text-xs font-bold transition cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export Lifecycle Log PDF
                    </button>
                  </div>

                </div>
              ) : (
                <div className="py-16 text-center text-slate-400 space-y-3">
                  <div className="p-3 bg-slate-100 rounded-full w-fit mx-auto text-slate-400">
                    <Layers className="w-6 h-6" />
                  </div>
                  <p className="font-bold text-xs">No ledger record selected</p>
                  <p className="text-[10px] leading-relaxed max-w-[200px] mx-auto">
                    Click any transaction record on the left grid table to inspect its physical order timeline state.
                  </p>
                </div>
              )}

            </div>

          </div>

          {/* Low level console log simulation */}
          <div className="border border-slate-200 rounded-2xl p-4">
            <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-slate-600 font-mono mb-3">
              Console Audit Logging Operations Feed ({filteredLogs.length} logs matching search)
            </h4>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {filteredLogs.map((log) => (
                <div key={log.id} className="p-2.5 bg-slate-50 border border-slate-150 rounded-xl flex items-start gap-3 text-[10.5px]">
                  <span className="px-2 py-0.5 bg-slate-205 bg-slate-200 border text-slate-700 rounded font-mono font-bold scale-90 self-start">
                    {log.actor.toUpperCase()}
                  </span>
                  
                  <div className="flex-grow text-left">
                    <p className="text-slate-800">
                      <strong>[{log.category}]</strong> {log.action}: {log.details}
                    </p>
                    <span className="text-[9.5px] text-slate-400 font-mono">{new Date(log.timestamp).toLocaleString()} • ID: {log.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* TAB E: AI FRAUD & RISK CENTER */}
      {activeTab === 'fraud' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-left space-y-6 fade-in">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-rose-800 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-700 animate-pulse" />
                Treasury Fraud Analytics & Device Integrity Checks
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Automatically scans live wallet transactions against key velocity patterns, odd hours access, and hardware signature breaches.
              </p>
            </div>
            
            <div className="flex gap-2">
              <span className="bg-rose-50 text-rose-900 border border-rose-250 px-2.5 py-1 text-[10px] font-bold rounded-xl flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-ping inline-block" />
                {dynamicAnomalies.filter(an => !resolvedAnomalyIds.includes(an.id)).length} CRITICAL WARNINGS
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Col: list of flagged suspicious cases */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-rose-800 font-mono flex items-center gap-1.5">
                <AlertOctagon className="w-4 h-4 flex-shrink-0" />
                Identified Compliance Anomaly Logs
              </h4>

              <div className="space-y-3">
                {dynamicAnomalies.filter(an => !resolvedAnomalyIds.includes(an.id)).map((anom) => (
                  <div key={anom.id} className="p-4 border border-rose-150 bg-rose-50/20 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-rose-50/40 transition">
                    <div className="space-y-1.5 text-left flex-grow">
                      <div className="flex flex-wrap gap-2 items-center">
                        <span className="px-2 py-0.5 bg-rose-100 border border-rose-200 text-rose-900 text-[9.5px] font-black rounded-lg uppercase tracking-wide">
                          {anom.type.toUpperCase()} ATTACK VECTOR
                        </span>
                        
                        <span className="px-2 py-0.5 bg-slate-900 text-white text-[9px] font-mono rounded tracking-widest uppercase">
                          SEV: {anom.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-slate-900">{anom.employeeName} (ID: {anom.employeeId})</p>
                      <p className="text-xs text-slate-600 leading-relaxed font-semibold">{anom.details}</p>
                    </div>

                    <div className="flex gap-2 flex-shrink-0 self-start sm:self-center">
                      <button
                        onClick={() => handleResolveAnomaly(anom.id)}
                        className="px-3 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-[10px] font-black uppercase rounded-lg shadow-sm transition-all cursor-pointer"
                      >
                        Mark Safe
                      </button>
                      
                      {/* Only active role context can freeze */}
                      <button
                        onClick={() => handleToggleFreezeEmployee(anom.employeeId, anom.employeeName)}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-wide shadow-sm transition cursor-pointer ${
                          frozenEmployeeIds.includes(anom.employeeId)
                            ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                            : 'bg-rose-900 text-white hover:bg-rose-950'
                        }`}
                      >
                        {frozenEmployeeIds.includes(anom.employeeId) ? (
                          <span className="flex items-center gap-1"><Unlock className="w-3.5 h-3.5" /> Re-Activate</span>
                        ) : (
                          <span className="flex items-center gap-1"><Lock className="w-3.5 h-3.5" /> Suspend Wallet</span>
                        )}
                      </button>
                    </div>
                  </div>
                ))}

                {dynamicAnomalies.filter(an => !resolvedAnomalyIds.includes(an.id)).length === 0 && (
                  <div className="py-12 border border-dashed border-slate-200 rounded-3xl text-center text-slate-450 space-y-2 bg-slate-50">
                    <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto" />
                    <p className="text-xs font-bold text-slate-800">Clear Ledger: 100% Secure</p>
                    <p className="text-[10px] max-w-sm mx-auto">All recent checkout cycles matched cryptographic signatures and hardware keys successfully.</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Col: Device MAC address matching and compliance criteria */}
            <div className="space-y-6">
              
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left">
                <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-[#0F4C81] font-mono border-b border-slate-200 pb-2 mb-3">
                  Verification Shield Protocols (Security Baseline)
                </h4>
                
                <div className="space-y-4 text-xs leading-relaxed">
                  
                  <div className="border border-slate-200 bg-white p-3.5 rounded-xl space-y-1">
                    <span className="font-bold text-[#0F4C81] block">1. Device MAC Filtering Lock</span>
                    <p className="text-[11px] text-slate-500">
                      Voucher debit matches hardware MAC credentials recorded on host registration tables. No unauthorized checkout stations permitted.
                    </p>
                  </div>

                  <div className="border border-slate-200 bg-white p-3.5 rounded-xl space-y-1">
                    <span className="font-bold text-emerald-800 block">2. Chained Hash Sequence verification</span>
                    <p className="text-[11px] text-slate-500">
                      Each voucher contains an block offset index containing a cryptography blockhash of previous spends, defending against cloning.
                    </p>
                  </div>

                  <div className="border border-slate-200 bg-white p-3.5 rounded-xl space-y-1">
                    <span className="font-bold text-purple-800 block">3. Velocity Cap Policy</span>
                    <p className="text-[11px] text-slate-500">
                      Automatic flag on staff transacting successive meal deductions spanning separate terminals within 15 mins.
                    </p>
                  </div>

                </div>
              </div>

              {/* Suspended Wallet directory list */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left">
                <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-slate-705 font-mono border-b border-slate-200 pb-2 mb-3">
                  Frozen Dining Wallets Directory ({frozenEmployeeIds.length})
                </h4>

                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {frozenEmployeeIds.map(id => {
                    const matchedEmp = initialEmployees.find(e => e.id === id);
                    if (!matchedEmp) return null;
                    return (
                      <div key={id} className="p-2.5 bg-white border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                        <div>
                          <strong className="text-slate-800 block">{matchedEmp.name}</strong>
                          <span className="text-[10px] text-slate-400 font-mono">ID: {matchedEmp.id}</span>
                        </div>
                        <button
                          onClick={() => handleToggleFreezeEmployee(matchedEmp.id, matchedEmp.name)}
                          className="px-2 py-1 border border-slate-200 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 text-[10px] font-bold rounded-lg transition h-fit cursor-pointer"
                        >
                          Unlock
                        </button>
                      </div>
                    );
                  })}

                  {frozenEmployeeIds.length === 0 && (
                    <p className="text-slate-400 text-center py-6 font-semibold text-[10px]">No active wallet freeze orders issued.</p>
                  )}
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

      {/* TAB F: EXPORT CENTER */}
      {activeTab === 'export' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-left space-y-6 fade-in">
          
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <Download className="w-5 h-5 text-blue-800" />
              National Finance Report Download Center
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Acquire certified government financial reports and raw accounting ledger databases formatted for PDF or Excel Excel sheets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Option 1: PDF Roster Statement */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition text-left space-y-4 flex flex-col justify-between">
              <div>
                <div className="p-2.5 bg-slate-900 text-white rounded-xl w-fit mb-3">
                  <FileText className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-extrabold text-slate-900">
                  Certified Dining Subsidy Statement (PDF Format)
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Generates an administrative document including treasury seal stamps, consolidated monthly spends, transaction hash counts, and compliance signatures. Excellent for official cabinet audit reviews.
                </p>
              </div>

              <button
                onClick={() => triggerExport("Subsidy Expenditures Review Block 2026", "PDF")}
                className="w-full flex items-center justify-center gap-1 py-2.5 bg-[#0F4C81] hover:bg-slate-900 text-white font-bold text-xs rounded-xl transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Official PDF Report
              </button>
            </div>

            {/* Option 2: Excel Ledger Spreadsheet */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-md transition text-left space-y-4 flex flex-col justify-between">
              <div>
                <div className="p-2.5 bg-emerald-600 text-white rounded-xl w-fit mb-3">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-extrabold text-slate-900">
                  Raw Transaction Ledger Table (Excel/CSV format)
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Downloads high-density records for all transactions since commencement. Contains staff names, ID codes, meal types, transacted amounts, terminal identification, and SHA-256 block hash records.
                </p>
              </div>

              <button
                onClick={() => triggerExport("Complete Subsidy Transaction Ledger 2026", "EXCEL")}
                className="w-full flex items-center justify-center gap-1 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Excel CSV Spreadsheet
              </button>
            </div>

          </div>

          <div className="p-5 border border-slate-150 rounded-2xl bg-slate-50 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-705 font-mono">
              FCSC Administrative Clearance Verification
            </h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              Export activities are recorded inside secure system audit trails immediately. Under Federal Regulation 2026-FCSC, all downloaded dossiers containing staff metadata are restricted to official ministry audits and must remain confidential.
            </p>
          </div>

        </div>
      )}

      {/* 4. MOCK PRINT / EXPORT DOWNLOAD DIALOG PREVIEW CONTAINER */}
      {exportPreview && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-in">
            
            {/* Modal header with federal standard branding */}
            <div className="p-5 bg-slate-900 text-white flex justify-between items-center text-left">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-[#0F4C81] bg-white px-2 py-0.5 rounded font-black uppercase">
                  FDRE SECURED FILE TRANSFER
                </span>
                <h3 className="text-md font-extrabold text-white mt-1">Exporting: {exportPreview.title}</h3>
              </div>
              <button
                onClick={() => setExportPreview(null)}
                className="text-slate-400 hover:text-white transition p-1.5 hover:bg-slate-850 rounded-xl cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Print area / scroll preview */}
            <div className="p-6 bg-slate-50 max-h-[380px] overflow-y-auto text-left font-mono text-[10.5px] leading-relaxed whitespace-pre-wrap select-text border-b border-slate-200">
              <div className="p-4 bg-white border border-slate-150 rounded-xl shadow-inner font-mono text-slate-750">
                {exportPreview.data}
              </div>
            </div>

            {/* Modal action tray */}
            <div className="p-4 bg-white flex justify-end gap-3">
              <button
                onClick={() => setExportPreview(null)}
                className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
              >
                Cancel
              </button>
              
              <button
                onClick={() => {
                  // Simulate physical browser download trigger
                  const blob = new Blob([exportPreview.data], { type: 'text/plain;charset=utf-8' });
                  const fileUrl = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = fileUrl;
                  a.download = `${exportPreview.title.toLowerCase().replace(/ /g, "_")}.${exportPreview.format === 'PDF' ? 'txt' : 'csv'}`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  setExportPreview(null);
                  showNotice(`Downloaded Statement file successfully directly.`, "success");
                }}
                className="px-5 py-2.5 bg-[#0F4C81] hover:bg-slate-900 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow transition cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Certified File</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
