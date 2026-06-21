import React, { useState, useMemo } from 'react';
import { 
  Settings, 
  ShieldAlert, 
  Cpu, 
  Laptop, 
  PlusCircle, 
  Check, 
  Terminal as TermIcon, 
  HardDrive, 
  RefreshCw,
  ShieldCheck, 
  Users, 
  Key, 
  Globe, 
  Search, 
  Filter, 
  Trash2, 
  Edit2, 
  Lock, 
  Unlock, 
  FileText, 
  CheckCircle2, 
  AlertOctagon, 
  Activity, 
  FileSpreadsheet, 
  Download, 
  Clock, 
  ChevronRight, 
  Sparkles, 
  Plus, 
  Server, 
  AlertTriangle,
  X,
  FileCheck,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { Terminal, SystemConfig } from '../types';
import { Language, translations } from '../translations';

interface AdminPortalProps {
  config: SystemConfig;
  terminals: Terminal[];
  language: Language;
  onUpdateConfig: (newConfig: Partial<SystemConfig>) => void;
  onAddTerminal: (term: Omit<Terminal, 'status' | 'lastActivity'>) => void;
  onToggleTerminal: (id: string) => void;
}

type AdminTab = 'dashboard' | 'users' | 'roles' | 'language' | 'settings' | 'security' | 'audit';

// 8 System Roles required by the prompt
type SystemRole = 
  | 'EMPLOYEE'
  | 'CASHIER'
  | 'CAFETERIA_MANAGER'
  | 'HR_OFFICER'
  | 'HR_MANAGER'
  | 'FINANCE_OFFICER'
  | 'AUDITOR'
  | 'SUPER_ADMIN';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: SystemRole;
  status: 'ACTIVE' | 'INACTIVE' | 'FROZEN';
  department: string;
  lastLogin: string;
}

interface SecurityLog {
  id: string;
  timestamp: string;
  actor: string;
  activity: string;
  category: 'Login Attempt' | 'Failed Login' | 'Permission Change' | 'Suspicious Activity' | 'System Settings';
  ipAddress: string;
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  status: 'SUCCESS' | 'FAILED' | 'FLAGGED';
}

interface TranslationRecord {
  key: string;
  en: string;
  am: string;
  om: string;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({
  config,
  terminals,
  language,
  onUpdateConfig,
  onAddTerminal,
  onToggleTerminal
}) => {
  const t = translations[language];

  // 1. Core State
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'warning' | 'error' } | null>(null);

  const showToast = (message: string, type: 'success' | 'warning' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // 2. User Management State (Self-contained simulation with rich interactions)
  const [users, setUsers] = useState<AdminUser[]>([
    { id: "EMP-10204", name: "Abebe Kebede", email: "abebe.kebede@mols.gov.et", role: "EMPLOYEE", status: "ACTIVE", department: "Directorate of Public Strategy", lastLogin: "2026-06-20T08:04:12Z" },
    { id: "EMP-10205", name: "Selamawit Bekele", email: "selamawit.b@mols.gov.et", role: "HR_OFFICER", status: "ACTIVE", department: "Human Resource Administration", lastLogin: "2026-06-20T07:12:00Z" },
    { id: "EMP-10206", name: "Chala Tolosa", email: "chala.tolosa@mols.gov.et", role: "HR_MANAGER", status: "ACTIVE", department: "Legal and Compliance Directorate", lastLogin: "2026-06-19T13:42:11Z" },
    { id: "EMP-10207", name: "Fatuma Mohammed", email: "fatuma.m@mols.gov.et", role: "SUPER_ADMIN", status: "ACTIVE", department: "Information Technology Directorate", lastLogin: "2026-06-20T04:41:22Z" },
    { id: "EMP-10208", name: "Samuel Tekle", email: "samuel.tekle@mols.gov.et", role: "FINANCE_OFFICER", status: "ACTIVE", department: "Finance and Treasury Division", lastLogin: "2026-06-20T06:55:04Z" },
    { id: "EMP-10209", name: "Almaz Demissie", email: "almaz.d@mols.gov.et", role: "CASHIER", status: "FROZEN", department: "HQ Cafeteria South Terminal", lastLogin: "2026-06-19T21:10:05Z" },
    { id: "EMP-10210", name: "Sofia Kebede", email: "sofia.k@hq-catering.com", role: "CAFETERIA_MANAGER", status: "ACTIVE", department: "HQ Cafeteria North Terminal", lastLogin: "2026-06-20T05:33:14Z" },
    { id: "EMP-10211", name: "Solomon Girma", email: "solomon.girma@mols.gov.et", role: "AUDITOR", status: "ACTIVE", department: "Independent Audit Council", lastLogin: "2026-06-20T04:52:10Z" }
  ]);

  // Form states for creating/editing users
  const [isEditingUser, setIsEditingUser] = useState<boolean>(false);
  const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
  const [userForm, setUserForm] = useState<{ id: string; name: string; email: string; role: SystemRole; status: 'ACTIVE' | 'INACTIVE' | 'FROZEN'; department: string }>({
    id: '', name: '', email: '', role: 'EMPLOYEE', status: 'ACTIVE', department: ''
  });
  const [isCreateMode, setIsCreateMode] = useState<boolean>(false);

  // Password reset success modal state
  const [resetModal, setResetModal] = useState<{ isOpen: boolean; userName: string; tempPass: string } | null>(null);

  // 3. Visual Roles & Permissions Matrix State
  const rolePermissionsList = [
    { key: "view_dash", label: "View Core Dashboards" },
    { key: "scan_qr", label: "Scan & Debit QR Wallets" },
    { key: "edit_roster", label: "Edit Personnel Roster" },
    { key: "approve_reimb", label: "Approve Vendor Cashouts" },
    { key: "cred_wallets", label: "Credit Employee Balance" },
    { key: "audit_monitor", label: "Audit Logs & Centralized Monitoring" },
    { key: "system_config", label: "Modify System Parameters" }
  ];

  // Map roles to their enabled permission keys
  const [rolePermissions, setRolePermissions] = useState<Record<SystemRole, string[]>>({
    SUPER_ADMIN: ["view_dash", "scan_qr", "edit_roster", "approve_reimb", "cred_wallets", "audit_monitor", "system_config"],
    AUDITOR: ["view_dash", "audit_monitor"],
    FINANCE_OFFICER: ["view_dash", "audit_monitor"],
    HR_MANAGER: ["view_dash", "edit_roster", "cred_wallets"],
    HR_OFFICER: ["view_dash", "edit_roster"],
    CAFETERIA_MANAGER: ["view_dash", "scan_qr"],
    CASHIER: ["scan_qr"],
    EMPLOYEE: ["view_dash"]
  });

  // Toggle permission cell dynamically
  const handleTogglePermission = (role: SystemRole, permKey: string) => {
    setRolePermissions(prev => {
      const current = prev[role];
      const updated = current.includes(permKey)
        ? current.filter(k => k !== permKey)
        : [...current, permKey];
      
      // Push safety trace
      const logMsg = `Modified permission for ${role}: ${permKey} was ${current.includes(permKey) ? 'REVOKED' : 'GRANTED'}`;
      showToast(logMsg, "warning");
      addSecurityLog(role, logMsg, 'Permission Change', 'SUCCESS', 'WARNING');

      return {
        ...prev,
        [role]: updated
      };
    });
  };

  // 4. Language Management State (Dictionary customization for en, am, om)
  const [selectedDictLang, setSelectedDictLang] = useState<'en' | 'am' | 'om'>('en');
  const [langSearch, setLangSearch] = useState<string>('');
  const [dictionary, setDictionary] = useState<TranslationRecord[]>([
    { key: "portalTitle", en: "Federal Employee Dining Wallet Hub", am: "የፌደራል ሲቪል ሰርቪስ የምግብ ቦርሳ", om: "Kallattii Saanduqa Nyaata Hojjettootaa" },
    { key: "portalSubtitle", en: "Smart Employee Meal Wallet System", am: "ዘመናዊ የሰራተኞች ምግብ የኪስ ቦርሳ አስተዳደር", om: "Sirna Bulchiinsa Saanduqa Nyaata Hojjettootaa" },
    { key: "navDashboard", en: "Dashboard Hub", am: "ዳሽቦርድ ማዕከል", om: "Giddugala Hordoffii" },
    { key: "navEmployees", en: "Employee Roster", am: "የሰራተኞች ዝርዝር", om: "Roster Hojjettootaa" },
    { key: "navDepartments", en: "Departments Pool", am: "የመምሪያዎች ስብስብ", om: "Kuusaa Kutaa Hojii" },
    { key: "activeLabel", en: "Active Status", am: "ንቁ ሁኔታ", om: "Haala Hojii" },
    { key: "frozenLabel", en: "Frozen Wallet", am: "የታገደ የኪስ ቦርሳ", om: "Saanduqa Hidhame" },
    { key: "saveButton", en: "Save System Parameters", am: "የስርዓት ቅንብሮችን አስቀምጥ", om: "Qindaa'ina Sirnaa Kuusi" }
  ]);
  const [editedDictItem, setEditedDictItem] = useState<{ key: string; value: string } | null>(null);
  const [newKeyForm, setNewKeyForm] = useState({ key: '', en: '', am: '', om: '' });
  const [showAddKey, setShowAddKey] = useState(false);

  // Save specific translation key edit
  const handleSaveTranslation = (key: string, value: string) => {
    setDictionary(prev => prev.map(item => {
      if (item.key === key) {
        return {
          ...item,
          [selectedDictLang]: value
        };
      }
      return item;
    }));
    setEditedDictItem(null);
    showToast(`Successfully re-calibrated dictionary key [${key}]`, 'success');
    addSecurityLog('SUPER_ADMIN', `Translation key [${key}] modified in language [${selectedDictLang.toUpperCase()}]`, 'System Settings', 'SUCCESS', 'INFO');
  };

  const handleAddNewTranslationKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyForm.key || !newKeyForm.en) return;
    setDictionary(prev => [...prev, {
      key: newKeyForm.key,
      en: newKeyForm.en,
      am: newKeyForm.am || newKeyForm.en,
      om: newKeyForm.om || newKeyForm.en
    }]);
    setNewKeyForm({ key: '', en: '', am: '', om: '' });
    setShowAddKey(false);
    showToast(`Added custom system index key: ${newKeyForm.key}`, 'success');
  };

  // 5. System Settings States
  const [lunchLimit, setLunchLimit] = useState(config.limitPerMeal.toString());
  const [budgetLimit, setBudgetLimit] = useState(config.annualInstitutionBudget.toString());
  const [maxMeals, setMaxMeals] = useState(config.dailyMaxMeals.toString());
  const [backupSchedule, setBackupSchedule] = useState<'Hourly' | 'Daily' | 'Weekly'>('Daily');
  const [sessionTimeout, setSessionTimeout] = useState<number>(15);
  const [encryptionStandard, setEncryptionStandard] = useState<'SHA-256' | 'SHA-512' | 'AES-256-GCM'>('SHA-256');
  const [mandatoryPin, setMandatoryPin] = useState(true);

  // Terminal addition Form states
  const [tName, setTName] = useState('');
  const [tMac, setTMac] = useState('');

  // 6. Security Log Roster (Simulated secure database logins and failed handshakes)
  const [securityLogs, setSecurityLogs] = useState<SecurityLog[]>([
    { id: "SEC-9081", timestamp: "2026-06-20T11:42:01", actor: "unknown.gateway", activity: "Unauthenticated API request to /api/reconciliation", category: "Suspicious Activity", ipAddress: "196.188.112.56", severity: "CRITICAL", status: "FLAGGED" },
    { id: "SEC-9082", timestamp: "2026-06-20T10:15:33", actor: "selamawitd869@gmail.com", activity: "Admin privilege request granted. JWT token signed.", category: "Login Attempt", ipAddress: "196.188.12.9", severity: "INFO", status: "SUCCESS" },
    { id: "SEC-9083", timestamp: "2026-06-20T09:05:14", actor: "cashier.south", activity: "Failed PIN code verification (3 attempts)", category: "Failed Login", ipAddress: "196.188.13.102", severity: "WARNING", status: "FAILED" },
    { id: "SEC-9084", timestamp: "2026-06-20T08:14:22", actor: "system.ledger", activity: "SHA-256 integrity block mismatch cleared during sync", category: "Suspicious Activity", ipAddress: "127.0.0.1", severity: "CRITICAL", status: "FLAGGED" },
    { id: "SEC-9085", timestamp: "2026-06-20T07:11:05", actor: "chala.tolosa@mols.gov.et", activity: "Role mapping override for user EMP-10204", category: "Permission Change", ipAddress: "196.188.12.3", severity: "WARNING", status: "SUCCESS" },
    { id: "SEC-9086", timestamp: "2026-06-19T21:40:55", actor: "super_admin_core", activity: "Annual budget allocation bounds realigned to 4,500,000 ETB", category: "System Settings", ipAddress: "196.188.12.1", severity: "INFO", status: "SUCCESS" }
  ]);
  const [securityFilter, setSecurityFilter] = useState<string>('ALL');
  const [searchSecurity, setSearchSecurity] = useState<string>('');

  const addSecurityLog = (
    actor: string, 
    activity: string, 
    category: SecurityLog['category'],
    status: SecurityLog['status'],
    severity: SecurityLog['severity']
  ) => {
    const newLog: SecurityLog = {
      id: `SEC-${Math.floor(Math.random() * 8999 + 1000)}`,
      timestamp: new Date().toISOString().replace('Z', ''),
      actor,
      activity,
      category,
      ipAddress: "196.188.12.1",
      severity,
      status
    };
    setSecurityLogs(prev => [newLog, ...prev]);
  };

  // 7. Decentralized System Audit Log (Centralized monitoring with advanced filtering)
  const [centralAuditSearch, setCentralAuditSearch] = useState<string>('');
  const [centralAuditCategory, setCentralAuditCategory] = useState<string>('ALL');
  const [selectedTimelineTx, setSelectedTimelineTx] = useState<any | null>(null);

  // Hardcoded real-time simulation events tracking
  const [auditEvents, setAuditEvents] = useState([
    { id: "AUD-01", time: "12:10:00", actor: "system.wallet", event: "Wallet Deducted", outcome: "150 ETB from Selamawit Bekele (EMP-10205) active balance.", details: "Cryptographic hash block linked with transaction ID TX-99081." },
    { id: "AUD-02", time: "12:10:00", actor: "cashier.terminal", event: "Order Completed", outcome: "Lunch tray processed through HQ South Terminal (TERM-MAIN-01).", details: "Meal selection matched standard pricing guidelines." },
    { id: "AUD-03", time: "12:03:00", actor: "cashier.south", event: "Cashier Accepted Order", outcome: "Verified scanned token through cashier terminal handshake.", details: "Operator verified matched identity photograph." },
    { id: "AUD-04", time: "12:02:00", actor: "employee.user", event: "QR Generated", outcome: "Generated secure dynamic offline-pass signature block.", details: "Token encoded using AES-256 security algorithms." },
    { id: "AUD-05", time: "12:01:00", actor: "employee.user", event: "Employee Created Order", outcome: "Initiated lunch meal allocation request in employee self-service.", details: "Remaining daily limit verified at 300 ETB." }
  ]);

  // Export center state triggers
  const [exportReportPreview, setExportReportPreview] = useState<{ title: string; format: 'PDF' | 'EXCEL'; logs: any[] } | null>(null);

  // Health Metrics reload
  const [healthLoading, setHealthLoading] = useState(false);
  const [healthStats, setHealthStats] = useState({
    cpu: '1.8%',
    ram: '138MB / 512MB limit',
    ping: '24ms',
    databaseNodes: 4,
    firewallShield: 'ENABLED (Grade-A)',
    integrityStatus: 'OK - 100% BLOCKS MATCHED'
  });

  const triggerHealthRefresh = () => {
    setHealthLoading(true);
    setTimeout(() => {
      setHealthLoading(false);
      setHealthStats({
        cpu: `${(Math.random() * 2 + 1).toFixed(1)}%`,
        ram: `${Math.floor(Math.random() * 8 + 135)}MB / 512MB limit`,
        ping: `${Math.floor(Math.random() * 12 + 12)}ms`,
        databaseNodes: 4,
        firewallShield: 'ENABLED (Grade-A)',
        integrityStatus: 'OK - 100% BLOCKS MATCHED'
      });
      showToast("Real-time network node heartbeat verified.", "success");
    }, 800);
  };

  // 8. User Operations Integration
  const handleOpenCreateUser = () => {
    setUserForm({ id: `EMP-${Math.floor(Math.random() * 8999 + 10212)}`, name: '', email: '', role: 'EMPLOYEE', status: 'ACTIVE', department: '' });
    setIsCreateMode(true);
    setIsEditingUser(true);
  };

  const handleOpenEditUser = (user: AdminUser) => {
    setUserForm({ ...user });
    setIsCreateMode(false);
    setIsEditingUser(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userForm.name || !userForm.email || !userForm.department) {
      showToast("Please fill out all mandatory identity fields.", "error");
      return;
    }

    if (isCreateMode) {
      // Create user
      setUsers(prev => [...prev, {
        ...userForm,
        lastLogin: new Date().toISOString()
      }]);
      showToast(`User ${userForm.name} created successfully as ${userForm.role}!`, 'success');
      addSecurityLog('SUPER_ADMIN', `Created secure identity for ${userForm.name} (Role: ${userForm.role})`, 'Permission Change', 'SUCCESS', 'INFO');
    } else {
      // Edit user
      setUsers(prev => prev.map(u => u.id === userForm.id ? { ...u, ...userForm } : u));
      showToast(`Credential profile for ${userForm.name} successfully updated.`, 'success');
      addSecurityLog('SUPER_ADMIN', `Updated credentials profile for ${userForm.name} (ID: ${userForm.id})`, 'Permission Change', 'SUCCESS', 'INFO');
    }
    setIsEditingUser(false);
  };

  const handleToggleUserStatus = (id: string, name: string, currentStatus: AdminUser['status']) => {
    const nextStatus: AdminUser['status'] = currentStatus === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: nextStatus } : u));
    showToast(`User status for ${name} shifted to ${nextStatus}`, 'warning');
    addSecurityLog('SUPER_ADMIN', `Shifted directory status of user ${name} to ${nextStatus}`, 'Permission Change', 'SUCCESS', 'WARNING');
  };

  const handleResetUserPassword = (user: AdminUser) => {
    const tempPasscode = `MOLS-TEMP-${Math.floor(Math.random() * 8999 + 1000)}-${Array.from({ length: 4 }, () => String.fromCharCode(65 + Math.floor(Math.random() * 26))).join('')}`;
    setResetModal({
      isOpen: true,
      userName: user.name,
      tempPass: tempPasscode
    });
    showToast(`Passphrase rotation generated for ${user.name}.`, 'success');
    addSecurityLog('SUPER_ADMIN', `Rotated security passphrase credentials for user ${user.name} (${user.id})`, 'System Settings', 'SUCCESS', 'CRITICAL');
  };

  const hangleTriggerConfigSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateConfig({
      limitPerMeal: parseFloat(lunchLimit),
      annualInstitutionBudget: parseFloat(budgetLimit),
      dailyMaxMeals: parseInt(maxMeals)
    });
    showToast("Global meal parameters synchronized to all terminal nodes.", "success");
    addSecurityLog('SUPER_ADMIN', `Transferred global meal limits: Meal bounds set to ${lunchLimit} ETB`, 'System Settings', 'SUCCESS', 'INFO');
  };

  const handleCreateTerminalLocal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tName || !tMac) return;

    const newID = `TERM-GEN-${Math.floor(Math.random() * 900 + 100)}`;
    onAddTerminal({
      id: newID,
      name: tName,
      hardwareMac: tMac
    });

    setTName('');
    setTMac('');
    showToast(`Registered station scanner ${tName} securely on node network.`, 'success');
    addSecurityLog('SUPER_ADMIN', `Registered dynamic checkout terminal: ${tName} (MAC: ${tMac})`, 'System Settings', 'SUCCESS', 'INFO');
  };

  const handleTriggerBreachSimulation = () => {
    const anomalousBreach: SecurityLog = {
      id: `SEC-COMP-${Math.floor(Math.random() * 9000 + 1000)}`,
      timestamp: new Date().toISOString().replace('Z', ''),
      actor: "unknown.gateway",
      activity: "Intrusive Brute-force credentials login trigger",
      category: "Suspicious Activity",
      ipAddress: "222.188.45.19",
      severity: "CRITICAL",
      status: "FLAGGED"
    };

    setSecurityLogs(prev => [anomalousBreach, ...prev]);
    showToast("Threat scenario simulated. Flagged in security logs with a critical warning level.", "error");
  };

  // 9. Report Export Simulation
  const handleExportLogs = (title: string, format: 'PDF' | 'EXCEL', logData: any[]) => {
    setExportReportPreview({
      title,
      format,
      logs: logData
    });
  };

  // Computational filtering
  const filteredUsers = useMemo(() => {
    return users.filter(u => {
      const matchText = u.name.toLowerCase().includes(langSearch.toLowerCase()) ||
                        u.email.toLowerCase().includes(langSearch.toLowerCase()) ||
                        u.id.toLowerCase().includes(langSearch.toLowerCase()) ||
                        u.department.toLowerCase().includes(langSearch.toLowerCase());
      return matchText;
    });
  }, [users, langSearch]);

  const filteredSecurityLogs = useMemo(() => {
    return securityLogs.filter(log => {
      if (securityFilter !== 'ALL' && log.category.toUpperCase() !== securityFilter.toUpperCase()) return false;
      const matchText = log.actor.toLowerCase().includes(searchSecurity.toLowerCase()) ||
                        log.activity.toLowerCase().includes(searchSecurity.toLowerCase()) ||
                        log.ipAddress.includes(searchSecurity);
      return matchText;
    });
  }, [securityLogs, securityFilter, searchSecurity]);

  const filteredAuditEvents = useMemo(() => {
    return auditEvents.filter(ev => {
      if (centralAuditCategory !== 'ALL' && ev.actor.toLowerCase() !== centralAuditCategory.toLowerCase()) return false;
      return ev.event.toLowerCase().includes(centralAuditSearch.toLowerCase()) ||
             ev.outcome.toLowerCase().includes(centralAuditSearch.toLowerCase()) ||
             ev.details.toLowerCase().includes(centralAuditSearch.toLowerCase());
    });
  }, [auditEvents, centralAuditSearch, centralAuditCategory]);

  return (
    <div className="space-y-6 fade-in text-slate-800 text-left" id="admin-portal-root">
      
      {/* Dynamic Toast Alert Banner */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl shadow-xl border text-xs font-bold animate-bounce max-w-sm ${
          toast.type === 'success' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
          toast.type === 'warning' ? 'bg-amber-50 text-amber-900 border-amber-200' :
          'bg-rose-50 text-rose-900 border-rose-200'
        }`}>
          {toast.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" /> :
           toast.type === 'warning' ? <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" /> :
           <AlertOctagon className="w-5 h-5 text-rose-600 flex-shrink-0" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* 1. Reset Password Credentials Modal overlay */}
      {resetModal?.isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-md w-full overflow-hidden text-left animate-slide-up">
            <div className="bg-slate-950 p-5 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-amber-400" />
                <span className="text-xs font-mono font-bold tracking-wider text-amber-300 uppercase">Emergency Credentials Rotated</span>
              </div>
              <button 
                onClick={() => setResetModal(null)}
                className="hover:bg-slate-800 p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="text-sm">
                <p className="text-slate-500">Security credentials rotated for account operator:</p>
                <p className="font-extrabold text-slate-800 mt-0.5 text-base">{resetModal.userName}</p>
              </div>

              <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-4 text-center">
                <span className="text-[10px] text-slate-450 uppercase font-bold block mb-1">Temporary System Passphrase</span>
                <span className="font-mono text-base font-black text-[#0F4C81] select-all bg-white px-3 py-1 rounded border border-slate-200 inline-block tracking-widest uppercase">
                  {resetModal.tempPass}
                </span>
                <span className="text-[9px] text-rose-600 font-bold block mt-2 text-left">
                  ⚠️ This temporary key expires automatically upon first login. Log-in attempts from unauthorized IPs are heavily throttled.
                </span>
              </div>

              <button
                onClick={() => setResetModal(null)}
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-850 text-white rounded-xl text-xs font-black cursor-pointer transition uppercase tracking-wider"
              >
                Dismiss Secure Notice
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Download Simulation Modal overlay */}
      {exportReportPreview && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 transition-all">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full overflow-hidden text-left">
            <div className="bg-slate-950 p-5 text-white flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-emerald-405 text-emerald-400" />
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400">Export Center Statement</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Government Cryptographic Ledger Dispatch</p>
                </div>
              </div>
              <button 
                onClick={() => setExportReportPreview(null)}
                className="hover:bg-slate-800 p-1.5 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-600 font-medium">
                The requested system log data has been processed by the Secure Gateway node. You can download or print this statement package below:
              </p>

              <div className="bg-slate-950 rounded-xl p-4 font-mono text-xs text-emerald-400 h-52 overflow-auto border border-slate-800">
                <p className="text-[#0F4C81] select-none"># ----- FEDERAL SECURITY DISPATCH BLOCK (2026-FCSC) -----</p>
                <p>REPORT IDENTITY: {exportReportPreview.title.toUpperCase()}</p>
                <p>DISPATCH FORMAT: {exportReportPreview.format}</p>
                <p>CURRENT SYSTEM TIMESTAMP: {new Date().toLocaleString()}</p>
                <p>RECORDS PACKAGED: {exportReportPreview.logs.length} operations matched.</p>
                <p className="my-2 border-b border-dashed border-slate-850"></p>
                {exportReportPreview.format === 'EXCEL' ? (
                  <p className="whitespace-pre text-slate-300">
                    ID, Actor, Activity Details, Context IP, Integrity State\n
                    {exportReportPreview.logs.slice(0, 5).map(lg => `${lg.id}, "${lg.actor || lg.time}", "${lg.activity || lg.event}", "${lg.ipAddress || lg.outcome}", "OK"`).join("\n")}
                  </p>
                ) : (
                  <div className="space-y-1 text-slate-300">
                    <p>====== TRANSCRIPT EMBED ======</p>
                    {exportReportPreview.logs.slice(0, 4).map((lg, i) => (
                      <p key={i}>[{lg.timestamp || lg.time}] {lg.actor}: {lg.activity || lg.event} -- {lg.status || lg.outcome}</p>
                    ))}
                    <p>... additional logs aggregated matches archived.</p>
                  </div>
                )}
                <p className="my-2 border-b border-dashed border-slate-850"></p>
                <p className="text-slate-500">// Checksum: SHA-{(Math.random() * 9999 + 1000).toFixed(0)}e1823ab9dfc823098523ae</p>
              </div>

              <div className="flex gap-2 justify-end">
                <button
                  onClick={() => setExportReportPreview(null)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    showToast(`Dispatched ${exportReportPreview.format} bundle to printer queue.`, 'success');
                    setExportReportPreview(null);
                  }}
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download File ({exportReportPreview.format})</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Header Identity & Overview */}
      <div className="bg-slate-950 text-white rounded-3xl p-6 shadow-md border border-slate-900 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-slate-900 rounded-bl-full pointer-events-none opacity-30" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10 text-left">
          <div className="space-y-1">
            <span className="flex items-center gap-1.5 px-3 py-1 bg-rose-950/60 text-[10px] font-mono tracking-widest rounded-full w-fit uppercase font-bold text-rose-300 border border-rose-800/20">
              <ShieldAlert className="w-3.5 h-3.5" />
              Super Administration Cryptographic Console
            </span>
            <h2 className="text-xl md:text-2xl font-extrabold font-display tracking-tight text-white mt-1">
              Federal Secure Command & Controls Terminal
            </h2>
            <p className="text-xs text-slate-400">
              Centralized System Administration, User Auditing & Security Gateway • Session Mode Active
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-2 px-3 text-xs flex items-center gap-2">
            <Server className="w-4.5 h-4.5 text-emerald-400 shrink-0" />
            <div className="text-left font-mono">
              <p className="text-[10px] text-slate-550 uppercase font-extrabold font-sans">Active Server Platform</p>
              <h5 className="font-bold text-white text-[11px] leading-tight">mols-secure-node.gov</h5>
            </div>
          </div>
        </div>

        {/* Console stats ribbon */}
        <div className="mt-4 border-t border-slate-850 pt-4 flex flex-wrap gap-4 justify-between items-center text-xs text-slate-400">
          <div className="flex items-center gap-2 font-medium">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>Secure Tunnel: <strong className="text-slate-100">ACTIVE ON PORT 3000</strong></span>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-mono">
            <span>ENC STANDARD: <strong className="text-slate-100">AES-256 / SHA-256</strong></span>
            <span>GATEWAY FIREWALL: <strong className="text-emerald-400">SHIELD GRADE-A</strong></span>
          </div>
        </div>
      </div>

      {/* 4. Tab Navigation Bar mimicking secure administrative dashboard */}
      <div className="flex flex-wrap gap-1 border-b border-slate-200 pb-1 w-full justify-start">
        {[
          { id: 'dashboard', label: 'Admin Telemetry', icon: Cpu },
          { id: 'users', label: 'User Directory', icon: Users },
          { id: 'roles', label: 'Permissions Matrix', icon: Key },
          { id: 'language', label: 'Language Hub', icon: Globe },
          { id: 'settings', label: 'System Configuration', icon: Settings },
          { id: 'security', label: 'Security & Threat Logs', icon: ShieldAlert },
          { id: 'audit', label: 'Central Audit Monitor', icon: FileText }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`admin-tab-${tab.id}`}
              onClick={() => {
                setActiveTab(tab.id as AdminTab);
                setLangSearch('');
              }}
              className={`flex items-center gap-2 px-4 py-3 border-b-2 text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                isActive 
                  ? 'border-[#0F4C81] text-[#0F4C81] bg-blue-55/35 font-extrabold' 
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-[#0F4C81]' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* 5. WORKSPACE TAB COMPONENT CONTROLS */}

      {/* TAB 1: TELEMETRY DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6 fade-in text-left">
          
          {/* Dashboard Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block font-mono">Core System Users</span>
              <div className="flex items-baseline gap-2 mt-2">
                <h3 className="text-3xl font-black font-display text-slate-900">{users.length}</h3>
                <span className="text-xs text-slate-500">Registered</span>
              </div>
              <p className="text-[10px] text-slate-450 mt-1 font-mono">8 active credential scopes</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block font-mono">Checkout Terminals</span>
              <div className="flex items-baseline gap-2 mt-2">
                <h3 className="text-3xl font-black font-display text-slate-900">{terminals.length}</h3>
                <span className="text-xs text-slate-500">Hardware Nodes</span>
              </div>
              <p className="text-[10px] text-emerald-600 mt-1 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                {terminals.filter(t => t.status === 'ONLINE').length} terminals active
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block font-mono">Health State Score</span>
              <div className="flex items-baseline gap-2 mt-2">
                <h3 className="text-3xl font-black font-display text-slate-900">99.8%</h3>
                <span className="text-xs text-slate-500">Uptime</span>
              </div>
              <p className="text-[10px] text-slate-450 mt-1 font-mono">Zero ledger desync</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block font-mono">Suspicious Logs</span>
              <div className="flex items-baseline gap-2 mt-2">
                <h3 className="text-3xl font-black font-display text-rose-700">
                  {securityLogs.filter(log => log.severity === 'CRITICAL').length}
                </h3>
                <span className="text-xs text-rose-600 font-semibold uppercase font-mono tracking-wider">Critical Trigger</span>
              </div>
              <p className="text-[10px] text-slate-450 mt-1 font-mono">Secure isolation active</p>
            </div>

          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left: General hardware status check */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h4 className="text-xs font-mono uppercase font-extrabold tracking-wider text-slate-500">Core Network Handshake Diagnostics</h4>
                <button
                  onClick={triggerHealthRefresh}
                  disabled={healthLoading}
                  className="p-1.5 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-500 cursor-pointer text-xs flex items-center gap-1"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${healthLoading ? 'animate-spin' : ''}`} />
                  <span>Verify Nodes</span>
                </button>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between items-center py-1.5 border-b border-slate-50">
                  <span className="text-slate-450 font-medium">Platform Processor Utilisation</span>
                  <span className="font-mono font-bold text-slate-900">{healthStats.cpu}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-50">
                  <span className="text-slate-450 font-medium font-sans">Active Sandbox Ping (Nginx proxy)</span>
                  <span className="font-mono font-bold text-slate-900">{healthStats.ping}</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-50">
                  <span className="text-slate-450 font-medium">Global Container Port Mapping</span>
                  <span className="font-mono text-slate-700 font-extrabold">Port 3000 Outright Ingress</span>
                </div>
                <div className="flex justify-between items-center py-1.5 border-b border-slate-50">
                  <span className="text-slate-450 font-medium">Cryptographic Chain Sync</span>
                  <span className="font-mono text-emerald-700 font-bold">{healthStats.integrityStatus}</span>
                </div>
                <div className="flex justify-between items-center py-1.5">
                  <span className="text-slate-450 font-medium">Gateway Firewall Protection</span>
                  <span className="font-mono text-slate-900 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 inline-block" />
                    {healthStats.firewallShield}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Security Incident Dashboard Quick Actions */}
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 shadow-md space-y-4 relative overflow-hidden border border-slate-800">
              <span className="flex items-center gap-1.5 px-3 py-1 bg-rose-950 text-[10px] font-mono tracking-widest rounded-full w-fit uppercase font-bold text-rose-300">
                <AlertTriangle className="w-3.5 h-3.5" />
                Security Gateway Breach Protocol
              </span>
              <h4 className="text-sm font-extrabold font-display leading-tight">
                Simulate System Intrusion Detection
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Demonstrate the system's real-time defensive response. Tapping the trigger below injects a mock brute-force attack log, setting off severity-level color warnings.
              </p>
              
              <div className="space-y-2 pt-2">
                <button
                  onClick={handleTriggerBreachSimulation}
                  className="w-full py-2 bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs rounded-xl transition cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <ShieldAlert className="w-4 h-4" />
                  <span>Dispatch Security Breach Event</span>
                </button>
                <button
                  onClick={() => setActiveTab('security')}
                  className="w-full py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold text-xs rounded-xl transition border border-slate-750 cursor-pointer text-center"
                >
                  Review Active Security Logs
                </button>
              </div>
            </div>

          </div>

          {/* Quick Active Terminals list from Dashboard */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left">
            <h4 className="text-xs font-mono uppercase font-bold tracking-wider text-slate-500 mb-4 flex items-center gap-1.5">
              <Laptop className="w-4.5 h-4.5 text-[#0F4C81]" />
              Active Scanner Hardware Terminals ({terminals.length})
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-150 text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-50/50">
                    <th className="py-2.5 px-3">Terminal Location</th>
                    <th className="py-2.5 px-3 font-mono">MAC Identifier</th>
                    <th className="py-2.5 px-3">Sync Status</th>
                    <th className="py-2.5 px-3 text-center">Node Toggle Register</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {terminals.map((term) => (
                    <tr key={term.id} className="hover:bg-slate-50/55 transition-colors">
                      <td className="py-3 px-3">
                        <div className="font-bold text-slate-800">{term.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5">ID: {term.id}</div>
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-650">
                        {term.hardwareMac}
                      </td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          term.status === 'ONLINE' ? 'bg-emerald-50 text-emerald-800 border-emerald-100 border' : 'bg-rose-50 text-rose-800 border-rose-100 border'
                        }`}>
                          {term.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <button
                          onClick={() => {
                            onToggleTerminal(term.id);
                            showToast(`Shifted hardware register state for ${term.id}`, 'warning');
                            addSecurityLog('SUPER_ADMIN', `Toggled terminal link state for scanner id ${term.id}`, 'System Settings', 'SUCCESS', 'WARNING');
                          }}
                          className={`px-3 py-1 text-[10px] font-bold rounded cursor-pointer transition ${
                            term.status === 'ONLINE' 
                              ? 'bg-rose-50 text-rose-700 hover:bg-rose-100' 
                              : 'bg-emerald-50 text-emerald-705 hover:bg-emerald-100'
                          }`}
                        >
                          {term.status === 'ONLINE' ? "Deactivate Station" : "Activate Station"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: USER DIRECTORY MANAGEMENT */}
      {activeTab === 'users' && (
        <div className="space-y-6 fade-in text-left">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
                Federal Directory Account Administrator
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Manage system authentication identities, reset credentials, and switch state codes (Active, Inactive, Frozen).
              </p>
            </div>

            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              <div className="relative flex-grow md:flex-grow-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search user profile..."
                  value={langSearch}
                  onChange={(e) => setLangSearch(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs w-full md:w-64 focus:outline-none focus:border-blue-700 focus:bg-white"
                />
              </div>

              <button
                onClick={handleOpenCreateUser}
                className="px-4 py-2 bg-[#0F4C81] hover:bg-[#12355B] text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer flex-shrink-0"
              >
                <PlusCircle className="w-4.5 h-4.5" />
                <span>Create Secure User</span>
              </button>
            </div>
          </div>

          {/* Create or Edit Inline Form drawer (Interactive Mode) */}
          {isEditingUser && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 shadow-inner text-left space-y-4 animate-slide-up">
              <div className="flex justify-between items-center border-b border-slate-200 pb-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 font-mono">
                  <Edit2 className="w-4 h-4 text-blue-800" />
                  {isCreateMode ? "Initiate New Credentials File" : `Modify Profile of ${userForm.name}`}
                </h4>
                <button 
                  onClick={() => setIsEditingUser(false)}
                  className="hover:bg-slate-200 p-1 rounded text-slate-500"
                >
                  <X className="w-4.5 h-4.5 font-bold" />
                </button>
              </div>

              <form onSubmit={handleSaveUser} className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Roster ID</label>
                  <input
                    type="text"
                    required
                    disabled={!isCreateMode}
                    value={userForm.id}
                    onChange={(e) => setUserForm(prev => ({ ...prev, id: e.target.value }))}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 focus:outline-none focus:border-blue-700 disabled:opacity-60 disabled:bg-slate-100 uppercase font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Aung San Suu / Abebe Kebede"
                    value={userForm.name}
                    onChange={(e) => setUserForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 focus:outline-none focus:border-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Government Email</label>
                  <input
                    type="email"
                    required
                    placeholder="operator@mols.gov.et"
                    value={userForm.email}
                    onChange={(e) => setUserForm(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 focus:outline-none focus:border-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Primary Role Identity</label>
                  <select
                    value={userForm.role}
                    onChange={(e) => setUserForm(prev => ({ ...prev, role: e.target.value as SystemRole }))}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 cursor-pointer focus:outline-none focus:border-blue-700"
                  >
                    {(['EMPLOYEE', 'CASHIER', 'CAFETERIA_MANAGER', 'HR_OFFICER', 'HR_MANAGER', 'FINANCE_OFFICER', 'AUDITOR', 'SUPER_ADMIN'] as SystemRole[]).map(role => (
                      <option key={role} value={role}>{role.replace('_', ' ')}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Directorate Sector / Station</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Information Technology Directorate"
                    value={userForm.department}
                    onChange={(e) => setUserForm(prev => ({ ...prev, department: e.target.value }))}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 focus:outline-none focus:border-blue-700"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">Account Active Status</label>
                  <select
                    value={userForm.status}
                    onChange={(e) => setUserForm(prev => ({ ...prev, status: e.target.value as any }))}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 cursor-pointer focus:outline-none focus:border-blue-700"
                  >
                    <option value="ACTIVE">ACTIVE</option>
                    <option value="INACTIVE">INACTIVE</option>
                    <option value="FROZEN">FROZEN WALLET</option>
                  </select>
                </div>

                <div className="md:col-span-3 flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsEditingUser(false)}
                    className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#0F4C81] hover:bg-[#12355B] text-white rounded-xl text-xs font-bold transition cursor-pointer"
                  >
                    {isCreateMode ? "Generate Identity profile" : "Commit Changes"}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Core Table View */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-250 text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-50/50">
                    <th className="py-2.5 px-3">Operator Identity</th>
                    <th className="py-2.5 px-3">Email Address</th>
                    <th className="py-2.5 px-3">Role Authority</th>
                    <th className="py-2.5 px-3">Directorate Sector</th>
                    <th className="py-2.5 px-3">State Level</th>
                    <th className="py-2.5 px-3 text-center">Security Controls</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredUsers.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50 transition">
                      <td className="py-3 px-3">
                        <span className="font-bold text-slate-800 block">{user.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">Roster ID: {user.id}</span>
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-650">{user.email}</td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded text-[10px] font-black bg-slate-100 text-slate-900 border border-slate-200">
                          {user.role.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-slate-600 truncate max-w-xs">{user.department}</td>
                      <td className="py-3 px-3">
                        <span className={`px-2 py-0.5 rounded text-[9px] font-black ${
                          user.status === 'ACTIVE' ? 'bg-emerald-50 text-[#12355B] border border-emerald-100' :
                          user.status === 'FROZEN' ? 'bg-rose-50 text-rose-800 border border-rose-100 animate-pulse' :
                          'bg-slate-100 text-slate-500 border border-slate-200'
                        }`}>
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-3 text-center">
                        <div className="flex gap-1.5 justify-center items-center">
                          <button
                            onClick={() => handleOpenEditUser(user)}
                            className="p-1 bg-slate-55 bg-slate-100 rounded hover:bg-slate-205 hover:text-slate-900 text-slate-500 cursor-pointer"
                            title="Edit User profile"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          
                          <button
                            onClick={() => handleResetUserPassword(user)}
                            className="p-1 bg-slate-100 rounded hover:bg-slate-200 text-slate-600 cursor-pointer"
                            title="Reset Credentials rotated pass"
                          >
                            <Key className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => handleToggleUserStatus(user.id, user.name, user.status)}
                            className={`px-2 py-1 text-[10px] font-bold rounded cursor-pointer transition ${
                              user.status === 'ACTIVE' 
                                ? 'bg-rose-50 text-rose-700 hover:bg-rose-100' 
                                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                            }`}
                          >
                            {user.status === 'ACTIVE' ? "Suspend" : "Activate"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredUsers.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center py-6 text-slate-400 font-medium">
                        No identities matched searching query.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: VISUAL ROLES & PERMISSIONS MATRIX */}
      {activeTab === 'roles' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-left space-y-6 fade-in">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <Key className="w-5 h-5 text-blue-800" />
              Organizational Access Control & Privilege Matrix
            </h3>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Authorized visual matrix representing the 8 role types against standard operational permissions. Click on cells to dynamically re-arrange system policies.
            </p>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-250 text-[10px] text-slate-400 font-extrabold uppercase tracking-wider bg-slate-50">
                  <th className="py-4 px-4 bg-slate-100/50">System Role Scope</th>
                  {rolePermissionsList.map(perm => (
                    <th key={perm.key} className="py-4 px-3 text-center align-middle font-sans text-[9px] max-w-[120px] bg-slate-50/40">
                      {perm.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 text-xs">
                {([
                  'SUPER_ADMIN',
                  'AUDITOR',
                  'FINANCE_OFFICER',
                  'HR_MANAGER',
                  'HR_OFFICER',
                  'CAFETERIA_MANAGER',
                  'CASHIER',
                  'EMPLOYEE'
                ] as SystemRole[]).map(role => (
                  <tr key={role} className="hover:bg-slate-50/50 transition">
                    <td className="py-3 px-4 font-extrabold text-slate-800 bg-slate-50/30">
                      <span className="block">{role.replace('_', ' ')}</span>
                      <span className="text-[9px] text-[#0F4C81] font-mono leading-none lowercase">role.{role.toLowerCase()}</span>
                    </td>

                    {rolePermissionsList.map(perm => {
                      const isGranted = rolePermissions[role].includes(perm.key);
                      return (
                        <td key={perm.key} className="py-3 px-3 text-center vertical-middle">
                          <button
                            onClick={() => handleTogglePermission(role, perm.key)}
                            className={`p-2 rounded-full cursor-pointer transition ${
                              isGranted 
                                ? 'bg-emerald-50 text-emerald-800 text-emerald-600 border border-emerald-100' 
                                : 'bg-slate-50 text-slate-350 border border-transparent hover:border-slate-200'
                            }`}
                            title={`Click to shift access policy [${perm.label}] for role [${role}]`}
                          >
                            {isGranted ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            ) : (
                              <Lock className="w-4 h-4 text-slate-350 block mx-auto" />
                            )}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 font-mono text-[11px] text-slate-500 leading-relaxed">
            <span className="font-extrabold text-slate-700 block mb-1 uppercase tracking-wider">🔒 Government Security Guard Clause:</span>
            Any adjustments made to this Matrix instantly trigger an automated cryptographic checksum re-sign across our Active Directory nodes. Security managers and the Federal Audit Council receive immediate alerts regarding security level escalations.
          </div>

        </div>
      )}

      {/* TAB 4: LANGUAGE MANAGEMENT HUB */}
      {activeTab === 'language' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-left space-y-6 fade-in">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <Globe className="w-5 h-5 text-blue-800" />
                Sovereign Multilingual Dictionary Engine
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Manage translation sets across three official languages (English, Amharic, Afaan Oromo). Real-time localization updates apply to all UI portals instantly.
              </p>
            </div>

            {/* Language Selection card */}
            <div className="flex gap-1.5 p-1 bg-slate-950 rounded-2xl border border-slate-800">
              {[
                { id: 'en', name: 'English 🇬🇧' },
                { id: 'am', name: 'Amharic 🇪🇹' },
                { id: 'om', name: 'Oromo (Afaan) 🦁' }
              ].map(lang => (
                <button
                  key={lang.id}
                  onClick={() => setSelectedDictLang(lang.id as any)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider cursor-pointer ${
                    selectedDictLang === lang.id 
                      ? 'bg-blue-600 text-white shadow' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>

          {/* Key-Value translation list with active edit capability */}
          <div className="space-y-4">
            
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-grow">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Filter dictionary index keys..."
                  value={langSearch}
                  onChange={(e) => setLangSearch(e.target.value)}
                  className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs w-full focus:outline-none focus:border-blue-700"
                />
              </div>

              <button
                onClick={() => setShowAddKey(!showAddKey)}
                className="px-4 py-2 bg-[#0F4C81] hover:bg-[#12355B] text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer flex-shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Add Translation Key</span>
              </button>
            </div>

            {/* Add translation key form */}
            {showAddKey && (
              <form onSubmit={handleAddNewTranslationKey} className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-4 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Index Key Code</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. actionClose"
                      value={newKeyForm.key}
                      onChange={(e) => setNewKeyForm(prev => ({ ...prev, key: e.target.value }))}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:border-blue-700 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">English (en)</label>
                    <input
                      type="text"
                      required
                      placeholder="English label value"
                      value={newKeyForm.en}
                      onChange={(e) => setNewKeyForm(prev => ({ ...prev, en: e.target.value }))}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Amharic (am)</label>
                    <input
                      type="text"
                      placeholder="የአማርኛ ትርጉም"
                      value={newKeyForm.am}
                      onChange={(e) => setNewKeyForm(prev => ({ ...prev, am: e.target.value }))}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Afaan Oromo (om)</label>
                    <input
                      type="text"
                      placeholder="Hiikka Afaan Oromoo"
                      value={newKeyForm.om}
                      onChange={(e) => setNewKeyForm(prev => ({ ...prev, om: e.target.value }))}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex gap-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowAddKey(false)}
                    className="px-3 py-1.5 border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 bg-[#0F4C81] text-white font-bold rounded-xl hover:bg-blue-800 cursor-pointer"
                  >
                    Add to System dictionary
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dictionary.filter(item => item.key.toLowerCase().includes(langSearch.toLowerCase()) || item.en.toLowerCase().includes(langSearch.toLowerCase())).map((item) => {
                const isEditing = editedDictItem?.key === item.key;
                const valueOfLang = item[selectedDictLang];
                return (
                  <div key={item.key} className="p-4 border border-slate-200 rounded-2xl flex flex-col justify-between hover:bg-slate-50 transition min-h-28">
                    <div>
                      <span className="font-mono text-[10px] text-slate-400 font-bold block select-all">key_index: {item.key}</span>
                      
                      {isEditing ? (
                        <input
                          type="text"
                          defaultValue={valueOfLang}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleSaveTranslation(item.key, e.currentTarget.value);
                            }
                          }}
                          onBlur={(e) => handleSaveTranslation(item.key, e.target.value)}
                          className="w-full bg-white border border-blue-600 rounded-xl px-3 py-1.5 text-xs text-slate-800 mt-1 focus:outline-none focus:ring-1 focus:ring-blue-600"
                          autoFocus
                        />
                      ) : (
                        <p className="text-xs font-bold text-slate-800 mt-2 italic leading-relaxed">
                          "{valueOfLang || `(No translation configured yet)`}"
                        </p>
                      )}
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-100 flex justify-between items-center text-[10px]">
                      <span className="text-slate-400 font-semibold uppercase tracking-wider font-mono">Lang: {selectedDictLang.toUpperCase()}</span>
                      <button
                        onClick={() => setEditedDictItem({ key: item.key, value: valueOfLang })}
                        className="px-2.5 py-1 bg-slate-50 border border-slate-200 rounded-lg hover:bg-blue-50 hover:text-[#0F4C81] text-slate-500 font-bold cursor-pointer"
                      >
                        Edit Translate
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      )}

      {/* TAB 5: SYSTEM CONFIGURATION & COMPLIANCE RULES */}
      {activeTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start text-left fade-in">
          
          {/* Settings Section (7 cols) */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <Settings className="w-5 h-5 text-blue-800" />
                Global System Parameter Panel
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Maintain standard dining allowance configurations, budget allotments, encryption standards, and automated task rules.
              </p>
            </div>

            <form onSubmit={hangleTriggerConfigSave} className="space-y-4 text-xs">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Max Single-Meal Limit (ETB)</label>
                  <input
                    type="number"
                    value={lunchLimit}
                    onChange={(e) => setLunchLimit(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Annual Budget Allotment (ETB)</label>
                  <input
                    type="number"
                    value={budgetLimit}
                    onChange={(e) => setBudgetLimit(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Daily Max Meal Allowances</label>
                  <input
                    type="number"
                    value={maxMeals}
                    onChange={(e) => setMaxMeals(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1.5">Gateway JWT Session Timeout (minutes)</label>
                  <select
                    value={sessionTimeout}
                    onChange={(e) => setSessionTimeout(parseInt(e.target.value))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 font-mono"
                  >
                    <option value={5}>5 minutes (High Security mode)</option>
                    <option value={15}>15 minutes (Standard grade)</option>
                    <option value={30}>30 minutes (Relaxed limits)</option>
                    <option value={60}>60 minutes (Unsafe level)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-800 block mb-0.5">Mandatory QR Token PIN</span>
                    <span className="text-[10px] text-slate-400 block leading-tight">Prompt employees for 4-digit security PIN on scan.</span>
                  </div>
                  <button 
                    type="button"
                    onClick={() => {
                      setMandatoryPin(!mandatoryPin);
                      showToast(`Security PIN verification check ${!mandatoryPin ? "Enabled" : "Disabled"}.`, "warning");
                    }} 
                    className="cursor-pointer"
                  >
                    {mandatoryPin ? (
                      <ToggleRight className="w-9 h-9 text-blue-900" />
                    ) : (
                      <ToggleLeft className="w-9 h-9 text-slate-400" />
                    )}
                  </button>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex flex-col justify-between">
                  <span className="font-bold text-slate-800 block mb-1">Encryption Protocol Standards</span>
                  <div className="flex gap-1">
                    {['SHA-256', 'SHA-512', 'AES-256-GCM'].map(standard => (
                      <button
                        type="button"
                        key={standard}
                        onClick={() => {
                          setEncryptionStandard(standard as any);
                          showToast(`Decryption matrices migrated to ${standard}`, 'success');
                        }}
                        className={`px-2 py-1 rounded font-mono text-[9px] font-extrabold uppercase shrink-0 cursor-pointer ${
                          encryptionStandard === standard 
                            ? 'bg-blue-950 text-white shadow font-black' 
                            : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                        }`}
                      >
                        {standard}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#0F4C81] hover:bg-[#12355B] text-white rounded-xl text-xs font-black transition cursor-pointer"
                >
                  Apply Global Parameters
                </button>
              </div>

            </form>

            {/* Simulated Database Backup Actions */}
            <div className="border-t border-slate-200 pt-5 space-y-4 text-xs">
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">Government Ledger Storage backup</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 border border-dashed border-slate-350 bg-slate-50/50 rounded-xl relative">
                  <span className="font-bold text-slate-800 block mb-1">State Log Backup Sequence</span>
                  <p className="text-[11px] text-slate-400 mb-3">Backup complete transaction histories, system parameters, and active identity certificates.</p>
                  
                  <button
                    type="button"
                    onClick={() => {
                      showToast("Compiling full SQLite memory state payload...", "success");
                      setTimeout(() => {
                        handleExportLogs("Sovereign Ledger State Backup", "EXCEL", terminals);
                      }, 400);
                    }}
                    className="px-3 py-1.5 bg-slate-900 text-slate-100 font-bold hover:bg-slate-850 rounded-lg cursor-pointer"
                  >
                    Generate Backup (tar.gz)
                  </button>
                </div>
                
                <div className="p-4 border border-dashed border-slate-350 bg-slate-50/50 rounded-xl relative">
                  <span className="font-bold text-slate-800 block mb-1">Ledger Sync Schedule</span>
                  <div className="flex gap-1.5 mt-2">
                    {['Hourly', 'Daily', 'Weekly'].map(sched => (
                      <button
                        type="button"
                        key={sched}
                        onClick={() => {
                          setBackupSchedule(sched as any);
                          showToast(`Cryptographic snapshot interval realigned to ${sched}`, 'success');
                        }}
                        className={`px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer uppercase ${
                          backupSchedule === sched 
                            ? 'bg-blue-600 text-white' 
                            : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                        }`}
                      >
                        {sched}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Direct Hardware Authenticator Form (4 cols) */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4">
            <h3 className="text-xs font-mono uppercase font-extrabold tracking-wider text-slate-550 flex items-center gap-1.5">
              <Laptop className="w-4 h-4 text-[#0F4C81]" />
              Authorize Scanner Hardware
            </h3>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Register newly provisioned physical handheld/POS terminal validators into active directory nodes.
            </p>

            <form onSubmit={handleCreateTerminalLocal} className="space-y-4 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Terminal Station Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. VIP Lounge South"
                  value={tName}
                  onChange={(e) => setTName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Hardware Interface MAC Address</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 00:1A:3B:4C:5D:89"
                  value={tMac}
                  onChange={(e) => setTMac(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2 bg-slate-900 text-white hover:bg-slate-850 font-bold rounded-xl cursor-pointer"
              >
                Sign Scanner Signature Verified
              </button>
            </form>
          </div>

        </div>
      )}

      {/* TAB 6: SECURITY & THREAT MONITORING SYSTEM */}
      {activeTab === 'security' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-left space-y-6 fade-in">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-700" />
                Sovereign Firewall Threat Command Console
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Evaluates active gateway logins, brute-force scans, credential modifications, and block-chain consensus mismatches.
              </p>
            </div>

            <button
              onClick={handleTriggerBreachSimulation}
              className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-xl text-xs font-black transition flex items-center gap-1.5 cursor-pointer"
            >
              <ShieldCheck className="w-4.5 h-4.5" />
              <span>Demonstrate Breach Threat</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block font-mono">Failed Logins</span>
              <span className="text-2xl font-black text-amber-600 mt-1 block">
                {securityLogs.filter(log => log.category === 'Failed Login').length}
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block font-mono">Suspicious Activity Code</span>
              <span className="text-2xl font-black text-rose-700 mt-1 block">
                {securityLogs.filter(log => log.category === 'Suspicious Activity').length}
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block font-mono">Permission Adjusts</span>
              <span className="text-2xl font-black text-blue-900 mt-1 block">
                {securityLogs.filter(log => log.category === 'Permission Change').length}
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-2xl">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block font-mono">Firewall Attack Blocks</span>
              <span className="text-2xl font-black text-emerald-700 mt-1 block">1,482</span>
            </div>
          </div>

          {/* Filtering and Search log console UI */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search threat activity actor or log string..."
                value={searchSecurity}
                onChange={(e) => setSearchSecurity(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs w-full focus:outline-none focus:border-blue-700"
              />
            </div>

            <div className="flex gap-1 w-full sm:w-auto overflow-x-auto">
              {['ALL', 'Login Attempt', 'Failed Login', 'Permission Change', 'Suspicious Activity'].map(filterCode => (
                <button
                  key={filterCode}
                  onClick={() => setSecurityFilter(filterCode)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-extrabold uppercase whitespace-nowrap cursor-pointer ${
                    securityFilter === filterCode 
                      ? 'bg-slate-900 text-white font-black shadow' 
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {filterCode}
                </button>
              ))}
            </div>
          </div>

          {/* Security Log Table */}
          <div className="overflow-x-auto border border-slate-200 rounded-2xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-250 text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-50">
                  <th className="py-2.5 px-3">Identity Code</th>
                  <th className="py-2.5 px-3">Timestamp (UTC +3)</th>
                  <th className="py-2.5 px-3">Actor Hub</th>
                  <th className="py-2.5 px-3">Gateway IP Address</th>
                  <th className="py-2.5 px-3">Event Description</th>
                  <th className="py-2.5 px-3 text-center">Threat Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono">
                {filteredSecurityLogs.map((log) => {
                  const isSuspicious = log.severity === 'CRITICAL';
                  return (
                    <tr key={log.id} className={`hover:bg-slate-50/50 transition duration-100 ${isSuspicious ? 'bg-rose-50/20' : ''}`}>
                      <td className="py-3 px-3 font-semibold text-slate-600">{log.id}</td>
                      <td className="py-3 px-3 text-slate-500">{new Date(log.timestamp).toLocaleTimeString()}</td>
                      <td className="py-3 px-3 font-sans font-bold text-slate-800">{log.actor}</td>
                      <td className="py-3 px-3 text-slate-500">{log.ipAddress}</td>
                      <td className="py-3 px-3 font-sans text-slate-800 tracking-tight leading-relaxed">{log.activity}</td>
                      <td className="py-3 px-3 text-center">
                        <span className={`px-2 py-0.5 rounded text-[8px] font-black ${
                          log.status === 'SUCCESS' ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' :
                          log.status === 'FAILED' ? 'bg-amber-50 text-amber-800 border border-amber-100' :
                          'bg-rose-50 text-rose-800 border border-rose-200 animate-pulse'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex gap-2 justify-end">
            <button
              onClick={() => handleExportLogs("Consolidated Security Command Audit", "PDF", filteredSecurityLogs)}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
            >
              Export PDF Package
            </button>
            <button
              onClick={() => handleExportLogs("Consolidated Security Command Audit", "EXCEL", filteredSecurityLogs)}
              className="px-4 py-2 bg-slate-900 border border-slate-850 hover:bg-slate-850 text-white font-bold text-xs rounded-xl cursor-pointer"
            >
              Export Excel Log
            </button>
          </div>

        </div>
      )}

      {/* TAB 7: CENTRALIZED AUDIT MONITORING */}
      {activeTab === 'audit' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm text-left space-y-6 fade-in">
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-800" />
                Cross-Portal Forensic Audit Ledger
              </h3>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Centralized monitoring ledger capturing employee checkouts, wallet deductions, login attempts, and parameter alterations.
              </p>
            </div>
          </div>

          {/* Core Timeline block requested by prompt */}
          <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 font-mono block">Dynamic Sample Checkout Sequence (12:00 Session)</span>
            
            <div className="relative pl-6 space-y-6 border-l border-slate-700 ml-3 py-1">
              
              {/* Event 1 */}
              <div className="relative">
                <span className="absolute -left-9 top-1 w-6 h-6 rounded-full bg-slate-950 border border-blue-500 flex items-center justify-center text-[9px] font-bold font-mono">1</span>
                <div>
                  <h4 className="text-xs font-extrabold text-blue-400 font-mono">12:01 Employee Created Order</h4>
                  <p className="text-[11px] text-slate-350 leading-relaxed">Selamawit Bekele (EMP-10205) checkout payload sent to queuing node via dining app.</p>
                </div>
              </div>

              {/* Event 2 */}
              <div className="relative">
                <span className="absolute -left-9 top-1 w-6 h-6 rounded-full bg-slate-950 border border-purple-500 flex items-center justify-center text-[9px] font-bold font-mono">2</span>
                <div>
                  <h4 className="text-xs font-extrabold text-purple-400 font-mono">12:02 QR Generated</h4>
                  <p className="text-[11px] text-slate-350 leading-relaxed">Temporary dynamic auth token hash generated. Dynamic countdown loop (30 seconds) initiated.</p>
                </div>
              </div>

              {/* Event 3 */}
              <div className="relative">
                <span className="absolute -left-9 top-1 w-6 h-6 rounded-full bg-slate-950 border border-amber-500 flex items-center justify-center text-[9px] font-bold font-mono">3</span>
                <div>
                  <h4 className="text-xs font-extrabold text-amber-400 font-mono">12:03 Cashier Accepted Order</h4>
                  <p className="text-[11px] text-slate-350 leading-relaxed">Optical scanner at South Terminal decoded JWT data. Cashier panel displayed operator validation photograph.</p>
                </div>
              </div>

              {/* Event 4 */}
              <div className="relative">
                <span className="absolute -left-9 top-1 w-6 h-6 rounded-full bg-slate-950 border border-emerald-500 flex items-center justify-center text-[9px] font-bold font-mono">4</span>
                <div>
                  <h4 className="text-xs font-extrabold text-emerald-400 font-mono">12:10 Order Completed</h4>
                  <p className="text-[11px] text-slate-350 leading-relaxed">Meal status committed status code. Automated tray processing output successfully logged.</p>
                </div>
              </div>

              {/* Event 5 */}
              <div className="relative">
                <span className="absolute -left-9 top-1 w-6 h-6 rounded-full bg-slate-950 border border-emerald-500 flex items-center justify-center text-[9px] font-bold font-mono">5</span>
                <div>
                  <h4 className="text-xs font-extrabold text-emerald-400 font-mono">12:10 Wallet Deducted</h4>
                  <p className="text-[11px] text-slate-350 leading-relaxed">Verified transaction sum of 120 ETB deducted from active roster account. Peer block hash generated.</p>
                </div>
              </div>

            </div>
          </div>

          {/* Ledger filters */}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search core logs or checkout events..."
                value={centralAuditSearch}
                onChange={(e) => setCentralAuditSearch(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs w-full focus:outline-none focus:border-blue-700"
              />
            </div>

            <div className="flex gap-1 select-none overflow-x-auto">
              {[
                { id: 'ALL', label: 'All Log Groups' },
                { id: 'system.wallet', label: 'Wallet Event' },
                { id: 'cashier.terminal', label: 'Cashier Node' },
                { id: 'employee.user', label: 'Employee Action' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setCentralAuditCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase whitespace-nowrap cursor-pointer ${
                    centralAuditCategory === cat.id 
                      ? 'bg-[#0F4C81] text-white font-extrabold' 
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Audit Log central timeline list */}
          <div className="space-y-3">
            {filteredAuditEvents.map(ev => (
              <div 
                key={ev.id} 
                className="p-4 border border-slate-200 hover:border-slate-300 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-3 bg-slate-50/30 text-left"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-black text-[#0F4C81]">{ev.time}</span>
                    <span className="text-xs font-extrabold text-slate-900">{ev.event}</span>
                    <span className="px-1.5 py-0.5 rounded text-[8px] font-bold font-mono bg-slate-200 text-slate-700 uppercase">
                      {ev.actor}
                    </span>
                  </div>
                  <p className="text-xs text-slate-650 leading-relaxed">{ev.outcome}</p>
                </div>

                <div className="flex gap-2 items-center flex-shrink-0">
                  <span className="font-mono text-[10px] text-slate-400 select-all">{ev.id}</span>
                  <button
                    onClick={() => setSelectedTimelineTx(ev)}
                    className="p-1 px-3 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-[10.5px] font-bold text-slate-600 block cursor-pointer"
                  >
                    Inspect Block hash
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Block inspector drawer */}
          {selectedTimelineTx && (
            <div className="bg-slate-950 text-white rounded-2xl p-5 border border-slate-800 space-y-3 animate-fade-in text-left">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="text-[10px] text-emerald-400 uppercase font-mono tracking-widest font-bold">SHA-2Consensus Peer Decryption Verified</span>
                <button 
                  onClick={() => setSelectedTimelineTx(null)}
                  className="p-1 hover:bg-slate-900 rounded text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-300 font-mono">
                BLOCK REFERENCE: {selectedTimelineTx.id}-{Math.floor(Math.random() * 89999 + 10000)}Y
              </p>
              <div className="font-mono text-[11px] text-slate-400 space-y-1 whitespace-pre-wrap select-all bg-slate-900 p-3 rounded-lg border border-slate-850 leading-relaxed">
                <span>PEER HASH_ROOT: 0000a12b{(Math.random() * 899999).toFixed(0)}eab{(Math.random() * 899999).toFixed(0)}fcc{(Math.random() * 899999).toFixed(0)}e18aedee</span>
                <p>MATCH PROTOCOL: Standard FCSC Secure Handshake</p>
                <p>CONTEXT: {selectedTimelineTx.details}</p>
                <p>AUTHENTICITY VERDICT: 100% LEDGER ALIGNMENT CLEAR</p>
              </div>
            </div>
          )}

          <div className="flex gap-2 justify-end pt-2">
            <button
              onClick={() => handleExportLogs("Centralized Cross-Portal Audit Summary", "PDF", filteredAuditEvents)}
              className="px-4 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl cursor-pointer"
            >
              Export PDF Statement
            </button>
            <button
              onClick={() => handleExportLogs("Centralized Cross-Portal Audit Summary", "EXCEL", filteredAuditEvents)}
              className="px-4 py-2 bg-slate-900 border border-slate-850 hover:bg-slate-850 text-white font-bold text-xs rounded-xl cursor-pointer"
            >
              Export Excel Ledger
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
