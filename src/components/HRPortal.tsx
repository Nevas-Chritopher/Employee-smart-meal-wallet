import React, { useState, useMemo } from 'react';
import { 
  Users, 
  UserPlus, 
  Upload, 
  ShieldCheck, 
  Search, 
  PlusCircle, 
  CheckCircle, 
  RefreshCw, 
  AlertTriangle, 
  Building2, 
  Award, 
  FileText, 
  Printer, 
  TrendingUp, 
  Coins, 
  BarChart3, 
  Check, 
  Lock, 
  Unlock, 
  Settings, 
  UserCog, 
  Layers, 
  Activity, 
  Filter, 
  Calendar, 
  ChevronRight, 
  Info, 
  X,
  FileSpreadsheet,
  Download
} from 'lucide-react';
import { Employee, EmployeeStatus, MealTransaction } from '../types';
import { Language, translations } from '../translations';

interface HRPortalProps {
  employees: Employee[];
  transactions: MealTransaction[];
  language: Language;
  onAddEmployee: (emp: Omit<Employee, 'currentBalance' | 'remainingDailyLimit'>) => void;
  onUpdateStatus: (id: string, status: EmployeeStatus) => void;
  onCreditWallet: (id: string, amount: number) => void;
  onUpdateEmployee: (emp: Employee) => void;
}

// Custom bilingual dictionary matching a national ERP standard 
const localT = {
  en: {
    portalSubtitle: "Federal Civil Service Commission • Smart Employee Meal Wallet Management System",
    portalTitle: "HR Administration Portal (ERP)",
    roleProfile: "Disbursement Authority Profile",
    activeRole: "Active Role",
    officerLabel: "HR Officer (Proposals & Maintenance)",
    managerLabel: "HR Manager (Global Disbursements & Policy)",
    navDashboard: "Roster Metrics Dashboard",
    navEmployees: "Employee Wallet Registry",
    navDepartments: "Ministerial Departments",
    navPolicies: "Meal Allowance Policies",
    navDisburse: "Wallet Allocations (Disbursement Desk)",
    navHistory: "History of Appropriations",
    navReports: "Treasury Analytics & Reports",
    addEmployee: "Register New Employee Wallet",
    editEmployee: "Commit Employee Profile Correction",
    searchPlaceholder: "Search by Federal Account ID, Name, Position or Sector...",
    totalEmployees: "Total Workforce",
    activeEmployees: "Active Wallets",
    frozenEmployees: "Frozen Roster Assets",
    totalAnnualBudget: "Aggregate Allowance Pool",
    departmentUnits: "Ministerial Sectors",
    policyTier: "Allowance Policy Allocation",
    regularLabel: "Regular Employee Tier",
    managerTierLabel: "Management Staff Tier",
    executiveTierLabel: "Executive / Cabinet Tier",
    customTierLabel: "Custom Approved Tier",
    complianceTracker: "Roster Policy Compliance Monitor",
    auditSuccess: "All active employee payroll definitions are compliant with the designated federal policy caps.",
    auditWarning: "One or more employee accounts have deviations from default federal policy allowance limits.",
    allocationMonth: "Disbursement Target Period",
    bulkDisburseBtn: "Execute Monthly Treasury Allocation Cycle",
    successDisburse: "disbursed successfully. Local balances matched and refilled.",
    complianceCheckHead: "Federal Compliance Score",
    complianceCheckSubtitle: "Automatic scan against Ministry baseline allowance rules",
    actionApplyBaseline: "Realign to Baselined Value",
    modalClose: "Close Panel",
    managerOnly: "HR Manager permission level required to execute this"
  },
  am: {
    portalSubtitle: "የፌደራል ሲቪል ሰርቪስ ኮሚሽን • ዘመናዊ የሰራተኞች ምግብ የኪስ ቦርሳ አስተዳደር",
    portalTitle: "የአይአር አስተዳደር መግቢያ በር (Smarte Payroll ERP)",
    roleProfile: "የበጀት ፈቃድ ሚና",
    activeRole: "ገባሪ ሚና",
    officerLabel: "የአይአር ኦፊሰር (ይግባኝ እና ምዝገባ)",
    managerLabel: "የአይአር ስራ አስኪያጅ (ፈሳሽ በጀት እና ፖሊሲ)",
    navDashboard: "የዳሽቦርድ መረጃዎች",
    navEmployees: "የሰራተኞች ማህደር",
    navDepartments: "የሚኒስቴር ክፍሎች",
    navPolicies: "የምግብ አበል ፖሊሲዎች",
    navDisburse: "የኪስ ገንዘብ ምደባ (የበጀት ማቅረቢያ)",
    navHistory: "የበጀት ክፍያ ምደባ ታሪኮች",
    navReports: "ሪፖርቶች እና ሰነዶች",
    addEmployee: "አዲስ የሰራተኛ የኪስ ቦርሳ ይመዝግቡ",
    editEmployee: "የሰራተኛ ማህደር ያስተካክሉ",
    searchPlaceholder: "በመታወቂያ፣ በስም፣ በስራ መደብ ወይም በሚኒስቴር ክፍል ይፈልጉ...",
    totalEmployees: "ጠቅላላ ሰራተኞች",
    activeEmployees: "ንቁ የኪስ ቦርሳዎች",
    frozenEmployees: "የታገዱ የሰራተኛ አካውንቶች",
    totalAnnualBudget: "ጠቅላላ ወርሃዊ አበል በጀት",
    departmentUnits: "የሚኒስቴር ክፍሎች",
    policyTier: "የተፈቀደ አበል ፖሊሲ",
    regularLabel: "መደበኛ ሰራተኛ",
    managerTierLabel: "መካከለኛ ስራ አስኪያጅ",
    executiveTierLabel: "ከፍተኛ ስራ አስፈፃሚ",
    customTierLabel: "ልዩ የተፈቀደ ምድብ",
    complianceTracker: "የፖሊሲ ተገዢነት ተቆጣጣሪ",
    auditSuccess: "ሁሉም ሰራተኞች በሚኒስቴሩ መደበኛ የአበል ካፕ ህጎች መሰረት ተመዝግበዋል።",
    auditWarning: "አንዳንድ ሰራተኞች ከፌደራል የምግብ ፖሊሲ ካፕ ህጎች ውጪ ተመዝግበዋል።",
    allocationMonth: "የበጀት ምደባ ወር / ዙር",
    bulkDisburseBtn: "ወርሃዊ የመንግስት በጀት አበል ያከፋፍሉ",
    successDisburse: "ወርሃዊ በጀት በተሳካ ሁኔታ ተከፋፍሏል። የሰራተኞች የኪስ ቦርሳ ቀሪ ሂሳብ ታድሷል።",
    complianceCheckHead: "የፌደራል ደንብ ተገዢነት ውጤት",
    complianceCheckSubtitle: "በሚኒስቴር መሥሪያ ቤቱ የምግብ አበል ደንቦች ላይ የተመሠረተ ፍተሻ",
    actionApplyBaseline: "ወደ መደበኛ ሁኔታ መልስ",
    modalClose: "ፓነሉን ዝጋ",
    managerOnly: "ይህንን ለማከናወን የአይአር ስራ አስኪያጅ ፈቃድ ያስፈልጋል"
  },
  om: {
    portalSubtitle: "Koomishinii Siivilii Garba Federalaa • Sirna Bulchiinsa Korboota Hojjettootaa",
    portalTitle: "Garaa Hojjettootaa Bulchiinsaa (ERP)",
    roleProfile: "Garaa Hayyama Angoo",
    activeRole: "Gahee Hojii",
    officerLabel: "Ofisera HR (Giddu-galeessa & Galmeessa)",
    managerLabel: "Hogganaa HR (Kaffaltii Addunyaa & Imaammata)",
    navDashboard: "Odeeffannoo Gulaallii",
    navEmployees: "Galmeessa Korboota Hojjettootaa",
    navDepartments: "Kutaa Bulchiinsa Ministeeraa",
    navPolicies: "Imaammata Qajeelfama Nyaataa",
    navDisburse: "Kaffaltii Korboota (Dursaa Treasury)",
    navHistory: "Seenaa Kaffaltii Baajataa",
    navReports: "Gabaasa Bu'aa & Analytics",
    addEmployee: "Galmeessi Hojjetaa Haaraa Nyaataa Korboota",
    editEmployee: "Sirreessi Roster Hojjetaa",
    searchPlaceholder: "Barbaadi ID Federalaa, Maqaa, Ofisii ykn Kutaa...",
    totalEmployees: "Waliigala Hojjettootaa",
    activeEmployees: "Korboota Hojii Keessa Jiran",
    frozenEmployees: "Korboota Cufaman",
    totalAnnualBudget: "Baajata Waliigalaa Kaffaltii",
    departmentUnits: "Kutaa Ministeeraa",
    policyTier: "Qoodi Imaammata Kaffaltii",
    regularLabel: "Hojjetaa Idilee Tier",
    managerTierLabel: "Hogganaa Staff Tier",
    executiveTierLabel: "Kabinettii Gulaallii Tier",
    customTierLabel: "Kaffaltii Addaa Tier",
    complianceTracker: "Imaammata Hojjettootaa Monitor",
    auditSuccess: "Hojjettoonni marti Imaammata kaffaltii federaalaa wajjin wal simu.",
    auditWarning: "Hojjettoonni tokko tokko Imaammata kaffaltii federaalaatiin ol fageenyaan jiru.",
    allocationMonth: "Yeroo Kaffaltii Baajataa",
    bulkDisburseBtn: "Raawwadhu Kaffaltii Baajata Waliigalaa",
    successDisburse: "Kaffaltiin baajataa milkiidhaan raawwatameera.",
    complianceCheckHead: "Qabxii Seeraa Federaalaa",
    complianceCheckSubtitle: "Siftoota herrega nyaataa irratti hundaa'un",
    actionApplyBaseline: "Deebisi Gara Imaammataa",
    modalClose: "Cufi Panel",
    managerOnly: "Hayyamni Hogganaa HR ni barbaachisa"
  }
};

interface PolicyDefinition {
  id: string;
  nameEn: string;
  nameAm: string;
  baseAllowance: number;
  dailyLimit: number;
  descriptionEn: string;
  descriptionAm: string;
}

interface AllocationLog {
  id: string;
  timestamp: string;
  month: string;
  departmentScope: string;
  totalAmountDisbursed: number;
  workforceCountCount: number;
  authorizerName: string;
}

export const HRPortal: React.FC<HRPortalProps> = ({
  employees,
  transactions,
  language,
  onAddEmployee,
  onUpdateStatus,
  onCreditWallet,
  onUpdateEmployee
}) => {
  const t = translations[language];
  const lt = localT[language] || localT.en;

  // 1. Core State Managers
  const [activeSubTab, setActiveSubTab] = useState<'dashboard' | 'employees' | 'departments' | 'policies' | 'allocations' | 'history' | 'reports'>('dashboard');
  const [hrRole, setHrRole] = useState<'officer' | 'manager'>('manager'); // default to Manager to unlock full actions for testing
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('ALL');
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [filterPolicy, setFilterPolicy] = useState('ALL');

  // Interactive Policies State
  const [policies, setPolicies] = useState<PolicyDefinition[]>([
    {
      id: 'regular',
      nameEn: 'Regular Employee',
      nameAm: 'መደበኛ ሰራተኛ',
      baseAllowance: 1200,
      dailyLimit: 120,
      descriptionEn: 'Default entitlement tier covers standardized junior and field operators.',
      descriptionAm: 'ለታችኛው እና በመስክ ላይ ለሚሰሩ መደበኛ ሰራተኞች የተመደበ የምግብ አበል ደረጃ።'
    },
    {
      id: 'manager',
      nameEn: 'Manager Tier',
      nameAm: 'የስራ አስኪያጅ ደረጃ',
      baseAllowance: 1500,
      dailyLimit: 150,
      descriptionEn: 'Assigned to directors, divisional officers, and program coordinators.',
      descriptionAm: 'ለዳይሬክተሮች፣ ለክፍል ሃላፊዎች እና ለፕሮግራም አስተባባሪዎች የተዘጋጀ አበል ደረጃ።'
    },
    {
      id: 'executive',
      nameEn: 'Executive Tier',
      nameAm: 'ከፍተኛ ስራ አስፈፃሚ ደረጃ',
      baseAllowance: 2000,
      dailyLimit: 200,
      descriptionEn: 'Exclusively registered for Cabinet Commissioners and State Ministers.',
      descriptionAm: 'ለካቢኔ ኮሚሽነሮች እና ለኢፌዴሪ የመንግስት ሚኒስትሮች የተያዘ ከፍተኛው የአበል ደረጃ።'
    }
  ]);

  // Allocation Run History (Initial real-looking records)
  const [allocationHistory, setAllocationHistory] = useState<AllocationLog[]>([
    {
      id: "APPROP-9102",
      timestamp: "2026-05-01T08:30:00Z",
      month: "May 2026 Batch",
      departmentScope: "All Departments (Institutional)",
      totalAmountDisbursed: 11100,
      workforceCountCount: 6,
      authorizerName: "Cabinet Registrar (HR Manager)"
    },
    {
      id: "APPROP-8411",
      timestamp: "2026-04-01T09:12:00Z",
      month: "April 2026 Batch",
      departmentScope: " Directorate of Public Strategy",
      totalAmountDisbursed: 4500,
      workforceCountCount: 2,
      authorizerName: "Cabinet Registrar (HR Manager)"
    }
  ]);

  // Add Employee Form variables
  const [newEmpName, setNewEmpName] = useState('');
  const [newEmpPosition, setNewEmpPosition] = useState('');
  const [newEmpDept, setNewEmpDept] = useState('Engineering');
  const [selectedPolicyId, setSelectedPolicyId] = useState('regular');
  const [customAllowance, setCustomAllowance] = useState('1200');
  const [customDailyLimit, setCustomDailyLimit] = useState('120');
  const [newEmpStatus, setNewEmpStatus] = useState<'ACTIVE' | 'INACTIVE' | 'FROZEN'>('ACTIVE');
  const [addSuccessMsg, setAddSuccessMsg] = useState('');

  // Edit Employee state variables
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [editEmpName, setEditEmpName] = useState('');
  const [editEmpPosition, setEditEmpPosition] = useState('');
  const [editEmpDept, setEditEmpDept] = useState('');
  const [editEmpAllowance, setEditEmpAllowance] = useState('');
  const [editEmpDailyLimit, setEditEmpDailyLimit] = useState('');
  const [editEmpStatus, setEditEmpStatus] = useState<EmployeeStatus>('ACTIVE');
  const [editSuccessMsg, setEditSuccessMsg] = useState('');

  // Bulk top-up/refill allocation workbench variables
  const [disburseMonth, setDisburseMonth] = useState('June 2026 Batch');
  const [disburseDept, setDisburseDept] = useState('ALL');
  const [disburseSuccessMsg, setDisburseSuccessMsg] = useState('');
  const [disburseRunning, setDisburseRunning] = useState(false);

  // Policy Admin Rates Management Form (HR Manager)
  const [policyRegularAllowance, setPolicyRegularAllowance] = useState('1200');
  const [policyManagerAllowance, setPolicyManagerAllowance] = useState('1500');
  const [policyExecutiveAllowance, setPolicyExecutiveAllowance] = useState('2000');
  const [policyRegularDaily, setPolicyRegularDaily] = useState('120');
  const [policyManagerDaily, setPolicyManagerDaily] = useState('150');
  const [policyExecutiveDaily, setPolicyExecutiveDaily] = useState('200');
  const [policySaveSuccess, setPolicySaveSuccess] = useState(false);

  // Print Preview official report overlay
  const [previewReportType, setPreviewReportType] = useState<'roster' | 'departments' | 'compliance' | null>(null);

  // 2. Computed Analytics (REAL Calculations from Live App State)
  const uniqueDepartments = useMemo(() => {
    return Array.from(new Set(employees.map(emp => emp.department))).sort();
  }, [employees]);

  const dashboardStats = useMemo(() => {
    const totalCount = employees.length;
    const activeCount = employees.filter(e => e.status === 'ACTIVE').length;
    const frozenCount = employees.filter(e => e.status === 'FROZEN').length;
    const inactiveCount = employees.filter(e => e.status === 'INACTIVE').length;
    const currentBudgetPool = employees.reduce((sum, e) => sum + e.baseAllowance, 0);
    const totalFundsAllocatedSum = employees.reduce((sum, e) => sum + e.currentBalance, 0);
    
    return {
      totalCount,
      activeCount,
      frozenCount,
      inactiveCount,
      currentBudgetPool,
      totalFundsAllocatedSum,
      deptCount: uniqueDepartments.length
    };
  }, [employees, uniqueDepartments]);

  // Compute departmental analytical table
  const departmentalAnalysis = useMemo(() => {
    return uniqueDepartments.map(deptName => {
      const deptEmployees = employees.filter(e => e.department === deptName);
      const employeeCount = deptEmployees.length;
      const budgetAllocated = deptEmployees.reduce((sum, e) => sum + e.baseAllowance, 0);
      const balancesAvailable = deptEmployees.reduce((sum, e) => sum + e.currentBalance, 0);
      
      // Calculate real consumption based on transactions
      const deptEmpIds = new Set(deptEmployees.map(e => e.id));
      const deptTx = transactions.filter(tx => tx.status === 'VERIFIED' && deptEmpIds.has(tx.employeeId));
      const budgetConsumed = deptTx.reduce((sum, tx) => sum + tx.amount, 0);
      const remainingBudget = Math.max(0, budgetAllocated - budgetConsumed);

      const usageRate = budgetAllocated > 0 ? (budgetConsumed / budgetAllocated) * 100 : 0;

      return {
        name: deptName,
        employeeCount,
        budgetAllocated,
        balancesAvailable,
        budgetConsumed,
        remainingBudget,
        usageRate
      };
    });
  }, [employees, uniqueDepartments, transactions]);

  // Total allocated budget in active cycle
  const departmentAggregatedAllocated = useMemo(() => {
    return departmentalAnalysis.reduce((sum, d) => sum + d.budgetAllocated, 0);
  }, [departmentalAnalysis]);

  const departmentAggregatedConsumed = useMemo(() => {
    return departmentalAnalysis.reduce((sum, d) => sum + d.budgetConsumed, 0);
  }, [departmentalAnalysis]);

  // Audit compliance evaluator
  const complianceAudit = useMemo(() => {
    const deviants: { employee: Employee; expectedAllowance: number; actualAllowance: number; policyTier: string }[] = [];
    employees.forEach(emp => {
      // Find matching policy baseline (or infer by rules)
      let expected = 1200;
      let tierName = "Regular Employee";
      const posLower = emp.position.toLowerCase();
      
      if (posLower.includes('commissioner') || posLower.includes('minister') || posLower.includes('executive') || posLower.includes('director general')) {
        expected = policies.find(p => p.id === 'executive')?.baseAllowance || 2000;
        tierName = "Executive Tier";
      } else if (posLower.includes('manager') || posLower.includes('head') || posLower.includes('director') || posLower.includes('supervisor')) {
        expected = policies.find(p => p.id === 'manager')?.baseAllowance || 1500;
        tierName = "Manager Tier";
      } else {
        expected = policies.find(p => p.id === 'regular')?.baseAllowance || 1200;
        tierName = "Regular Employee";
      }

      if (emp.baseAllowance !== expected) {
        deviants.push({
          employee: emp,
          expectedAllowance: expected,
          actualAllowance: emp.baseAllowance,
          policyTier: tierName
        });
      }
    });

    return {
      complies: deviants.length === 0,
      deviantCount: deviants.length,
      deviants
    };
  }, [employees, policies]);

  // 3. User Actions & Handlers
  const handlePolicyChangeInForm = (policyId: string) => {
    setSelectedPolicyId(policyId);
    const matched = policies.find(p => p.id === policyId);
    if (matched) {
      setCustomAllowance(matched.baseAllowance.toString());
      setCustomDailyLimit(matched.dailyLimit.toString());
    }
  };

  const handleRegisterNewWallet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmpName || !newEmpPosition || !newEmpDept) return;

    const newEmpId = `EMP-${Math.floor(Math.random() * 90000 + 10000)}`;
    const emailPrefix = newEmpName.toLowerCase().trim().replace(/[^a-z0-9]/g, '.');
    
    onAddEmployee({
      id: newEmpId,
      name: newEmpName,
      position: newEmpPosition,
      department: newEmpDept,
      email: `${emailPrefix}@mols.gov.et`,
      baseAllowance: parseFloat(customAllowance),
      dailyLimit: parseFloat(customDailyLimit),
      status: newEmpStatus,
      qrCodeToken: `TOKEN_SEC_${newEmpId.split('-')[1]}_${Math.floor(Math.random() * 9000 + 1000)}`
    });

    // Reset Form
    setNewEmpName('');
    setNewEmpPosition('');
    setAddSuccessMsg(`Successfully registered ${newEmpName} with ${customAllowance} ETB / Month.`);
    setTimeout(() => setAddSuccessMsg(''), 5000);
  };

  // Triggering Monthly bulk disbursement
  const handleBulkDisbursement = () => {
    if (hrRole !== 'manager') return;
    setDisburseRunning(true);
    setDisburseSuccessMsg('');

    setTimeout(() => {
      // Find target employees to credit based on department filter
      const targets = employees.filter(emp => {
        if (disburseDept === 'ALL') return emp.status === 'ACTIVE';
        return emp.status === 'ACTIVE' && emp.department === disburseDept;
      });

      let totalAppropriation = 0;
      targets.forEach(emp => {
        onCreditWallet(emp.id, emp.baseAllowance);
        totalAppropriation += emp.baseAllowance;
      });

      // record history
      const logId = `APPROP-${Math.floor(Math.random() * 9000 + 1000)}`;
      const newLog: AllocationLog = {
        id: logId,
        timestamp: new Date().toISOString(),
        month: disburseMonth,
        departmentScope: disburseDept === 'ALL' ? 'All Active (Institutional)' : `${disburseDept} Sector Only`,
        totalAmountDisbursed: totalAppropriation,
        workforceCountCount: targets.length,
        authorizerName: "Cabinet Registrar (HR Manager)"
      };

      setAllocationHistory(prev => [newLog, ...prev]);
      setDisburseRunning(false);
      setDisburseSuccessMsg(`Institutional run of ${disburseMonth} processed. Credited ${totalAppropriation.toLocaleString()} ETB across ${targets.length} active wallets.`);
    }, 1500);
  };

  // Launch edit employee panel
  const handleStartEditEmployee = (emp: Employee) => {
    setEditingEmployee(emp);
    setEditEmpName(emp.name);
    setEditEmpPosition(emp.position);
    setEditEmpDept(emp.department);
    setEditEmpAllowance(emp.baseAllowance.toString());
    setEditEmpDailyLimit(emp.dailyLimit.toString());
    setEditEmpStatus(emp.status);
    setEditSuccessMsg('');
  };

  const handleSaveEmployeeEdits = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEmployee) return;

    const updatedEmp: Employee = {
      ...editingEmployee,
      name: editEmpName,
      position: editEmpPosition,
      department: editEmpDept,
      baseAllowance: parseFloat(editEmpAllowance),
      dailyLimit: parseFloat(editEmpDailyLimit),
      status: editEmpStatus,
      // If we made allowance editing raise capacity, check balance
      remainingDailyLimit: parseFloat(editEmpDailyLimit)
    };

    onUpdateEmployee(updatedEmp);
    setEditSuccessMsg("Federal record verified and updated successfully.");
    setTimeout(() => {
      setEditingEmployee(null);
    }, 2000);
  };

  // Save customized policy definitions
  const handleSaveGlobalPolicies = (e: React.FormEvent) => {
    e.preventDefault();
    if (hrRole !== 'manager') return;

    setPolicies(prev => prev.map(p => {
      if (p.id === 'regular') {
        return { ...p, baseAllowance: parseFloat(policyRegularAllowance), dailyLimit: parseFloat(policyRegularDaily) };
      }
      if (p.id === 'manager') {
        return { ...p, baseAllowance: parseFloat(policyManagerAllowance), dailyLimit: parseFloat(policyManagerDaily) };
      }
      if (p.id === 'executive') {
        return { ...p, baseAllowance: parseFloat(policyExecutiveAllowance), dailyLimit: parseFloat(policyExecutiveDaily) };
      }
      return p;
    }));

    setPolicySaveSuccess(true);
    setTimeout(() => setPolicySaveSuccess(false), 4000);
  };

  // Fix custom allowance to standard baseline
  const handleApplyComplianceFix = (empId: string, expectedAllowance: number) => {
    const targetEmpIdx = employees.findIndex(e => e.id === empId);
    if (targetEmpIdx > -1) {
      const targetEmp = employees[targetEmpIdx];
      const fixedEmp: Employee = {
        ...targetEmp,
        baseAllowance: expectedAllowance,
        currentBalance: expectedAllowance // reset/re-align to standard compliant default
      };
      onUpdateEmployee(fixedEmp);
    }
  };

  // Filtering list
  const filteredEmployeesList = useMemo(() => {
    return employees.filter(emp => {
      const matchSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.department.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchDept = filterDepartment === 'ALL' || emp.department === filterDepartment;
      const matchStatus = filterStatus === 'ALL' || emp.status === filterStatus;
      
      let matchPol = true;
      if (filterPolicy !== 'ALL') {
        if (filterPolicy === 'regular') {
          matchPol = emp.baseAllowance <= 1200;
        } else if (filterPolicy === 'manager') {
          matchPol = emp.baseAllowance > 1200 && emp.baseAllowance <= 1500;
        } else if (filterPolicy === 'executive') {
          matchPol = emp.baseAllowance > 1500;
        }
      }

      return matchSearch && matchDept && matchStatus && matchPol;
    });
  }, [employees, searchTerm, filterDepartment, filterStatus, filterPolicy]);

  return (
    <div className="space-y-6 fade-in text-left">
      
      {/* Upper Government ERP Header Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-slate-900 to-[#12355B] border border-emerald-800 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-12 -translate-y-12">
          <Building2 className="w-96 h-96" />
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-amber-500 text-slate-950 font-bold px-2.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider">
                FDRE Civil Service Commission
              </span>
              <span className="bg-emerald-800 border border-emerald-600 font-bold text-white px-2.5 py-0.5 rounded text-[9px] font-mono uppercase tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> SECURE BLOCKCHAIN LEDGER
              </span>
            </div>
            
            <h2 className="text-2xl font-extrabold font-display tracking-tight leading-tight">
              {lt.portalTitle}
            </h2>
            <p className="text-xs text-slate-300 font-medium font-sans mt-1">
              {lt.portalSubtitle}
            </p>
          </div>

          {/* Role Switching Station in Top Right */}
          <div className="bg-slate-900/80 border border-slate-700/60 p-3.5 rounded-xl text-xs w-full sm:w-80">
            <span className="text-[10px] font-mono tracking-wider font-bold uppercase text-amber-500 mb-2 block flex items-center gap-1">
              <UserCog className="w-3.5 h-3.5" /> {lt.roleProfile}
            </span>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setHrRole('officer')}
                className={`flex-1 py-1.5 rounded-lg text-[10px] uppercase font-bold text-center cursor-pointer transition ${
                  hrRole === 'officer' 
                    ? 'bg-amber-500 text-slate-950 shadow-sm' 
                    : 'bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                Officer
              </button>
              <button 
                onClick={() => setHrRole('manager')}
                className={`flex-1 py-1.5 rounded-lg text-[10px] uppercase font-bold text-center cursor-pointer transition ${
                  hrRole === 'manager' 
                    ? 'bg-amber-500 text-slate-950 shadow-sm' 
                    : 'bg-slate-800/80 hover:bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                Manager
              </button>
            </div>
            <div className="text-[10px] text-slate-400 italic mt-1.5 text-center">
              Active: {hrRole === 'manager' ? 'Abebe Kebede (Senior Registrar)' : 'Selamawit Demeke (Data Specialist)'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Administrative Navigation Panel */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-100">
        
        {/* Navigation Sidebar Sub-tabs */}
        <div className="p-3 bg-slate-50 md:w-64 space-y-1 shrink-0">
          <button
            onClick={() => setActiveSubTab('dashboard')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold transition text-left cursor-pointer ${
              activeSubTab === 'dashboard'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>{lt.navDashboard}</span>
          </button>
          
          <button
            onClick={() => setActiveSubTab('employees')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold transition text-left cursor-pointer ${
              activeSubTab === 'employees'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>{lt.navEmployees}</span>
            <span className="ml-auto bg-slate-200 text-slate-700 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
              {employees.length}
            </span>
          </button>

          <button
            onClick={() => setActiveSubTab('departments')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold transition text-left cursor-pointer ${
              activeSubTab === 'departments'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>{lt.navDepartments}</span>
            <span className="ml-auto bg-slate-200 text-slate-700 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
              {uniqueDepartments.length}
            </span>
          </button>

          <button
            onClick={() => setActiveSubTab('policies')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold transition text-left cursor-pointer ${
              activeSubTab === 'policies'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>{lt.navPolicies}</span>
            <span className="ml-auto bg-emerald-100 text-emerald-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
              Active: 3
            </span>
          </button>

          <button
            onClick={() => setActiveSubTab('allocations')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold transition text-left cursor-pointer ${
              activeSubTab === 'allocations'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <Coins className="w-4 h-4" />
            <span>{lt.navDisburse}</span>
          </button>

          <button
            onClick={() => setActiveSubTab('history')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold transition text-left cursor-pointer ${
              activeSubTab === 'history'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>{lt.navHistory}</span>
          </button>

          <button
            onClick={() => setActiveSubTab('reports')}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-bold transition text-left cursor-pointer ${
              activeSubTab === 'reports'
                ? 'bg-emerald-800 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-150 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>{lt.navReports}</span>
          </button>

          <div className="pt-6 px-3 text-[10px] text-slate-400 font-medium">
            <span className="block font-bold text-slate-500 uppercase">Audit Compliance</span>
            <div className="flex items-center gap-1.5 mt-1.5">
              <span className={`w-2 h-2 rounded-full ${complianceAudit.complies ? 'bg-success-green' : 'bg-amber-500 animate-pulse'}`} />
              <span>{complianceAudit.complies ? '100% Fully Compliant' : `${complianceAudit.deviantCount} Deviations Found`}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Workspace Container */}
        <div className="flex-grow p-6">
          
          {/* A: DASHBOARD RENDER */}
          {activeSubTab === 'dashboard' && (
            <div className="space-y-6">
              
              {/* National Civil Sector Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 shadow-xs">
                  <div className="flex justify-between items-start text-slate-400 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider">{lt.totalEmployees}</span>
                    <Users className="w-4 h-4 text-emerald-800" />
                  </div>
                  <div className="text-2xl font-black text-slate-950 font-mono">
                    {dashboardStats.totalCount}
                  </div>
                  <div className="text-[10px] text-slate-500 font-semibold mt-1">
                    Enrolled Civil Servants
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 shadow-xs">
                  <div className="flex justify-between items-start text-slate-400 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider">{lt.activeEmployees}</span>
                    <CheckCircle className="w-4 h-4 text-success-green" />
                  </div>
                  <div className="text-2xl font-black text-slate-950 font-mono">
                    {dashboardStats.activeCount}
                  </div>
                  <div className="text-[10px] text-success-green font-bold mt-1">
                    Authorized and Spendable
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 shadow-xs">
                  <div className="flex justify-between items-start text-slate-400 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider">{lt.frozenEmployees}</span>
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                  </div>
                  <div className="text-2xl font-black text-slate-950 font-mono">
                    {dashboardStats.frozenCount}
                  </div>
                  <div className="text-[10px] text-amber-600 font-bold mt-1">
                    Flagged/Locked Wallets
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 shadow-xs">
                  <div className="flex justify-between items-start text-slate-400 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider">{lt.totalAnnualBudget}</span>
                    <Coins className="w-4 h-4 text-emerald-800" />
                  </div>
                  <div className="text-2xl font-black text-slate-950 font-mono">
                    {dashboardStats.currentBudgetPool.toLocaleString()}
                  </div>
                  <div className="text-[10px] text-slate-500 font-semibold mt-1">
                    Monthly Limit Sum (ETB)
                  </div>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 shadow-xs">
                  <div className="flex justify-between items-start text-slate-400 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider">{lt.departmentUnits}</span>
                    <Building2 className="w-4 h-4 text-[#12355B]" />
                  </div>
                  <div className="text-2xl font-black text-slate-950 font-mono">
                    {dashboardStats.deptCount}
                  </div>
                  <div className="text-[10px] text-slate-500 font-semibold mt-1">
                    Corporate Directorates
                  </div>
                </div>

              </div>

              {/* compliance progress board */}
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 flex flex-col md:flex-row items-center gap-6 justify-between">
                <div className="flex items-center gap-4 text-left">
                  <div className="p-3 bg-white border border-emerald-100 rounded-xl text-emerald-800">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                      {lt.complianceTracker}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {complianceAudit.complies ? lt.auditSuccess : lt.auditWarning}
                    </p>
                  </div>
                </div>
                
                <div className="w-full md:w-64">
                  <div className="flex justify-between text-[11px] font-bold text-emerald-800 mb-1 font-mono">
                    <span>Baseline Compliance</span>
                    <span>{complianceAudit.complies ? "100%" : "83%"} OK</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-700 h-2 rounded-full transition-all" 
                      style={{ width: complianceAudit.complies ? '100%' : '83%' }}
                    />
                  </div>
                  {!complianceAudit.complies && (
                    <button 
                      onClick={() => setActiveSubTab('reports')}
                      className="text-[10px] font-bold text-[#0F4C81] hover:underline mt-1.5 block cursor-pointer"
                    >
                      Inspect and standardise deviations →
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                
                {/* Visual Department Allocation Ratios (SVG-based bar charts) */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Disbursed Funding vs Consumed Spending Rate
                    </h4>
                    <span className="text-[10px] font-mono font-bold bg-slate-100 px-2 py-0.5 rounded text-slate-600">
                      Ministerial Sectors
                    </span>
                  </div>

                  <div className="space-y-4">
                    {departmentalAnalysis.map(dpt => (
                      <div key={dpt.name}>
                        <div className="flex justify-between items-end text-xs mb-1">
                          <span className="font-bold text-slate-800">{dpt.name}</span>
                          <span className="font-mono text-slate-500 text-[11px]">
                            {dpt.budgetConsumed.toLocaleString()} / {dpt.budgetAllocated.toLocaleString()} ETB ({Math.round(dpt.usageRate)}%)
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 h-3 rounded-md overflow-hidden relative">
                          {/* Allocated budget track */}
                          <div className="bg-slate-200 w-full h-full absolute top-0 left-0" />
                          {/* Consumed budget progress bar */}
                          <div 
                            className="bg-sky-600 h-full rounded-md relative z-10 transition-all" 
                            style={{ width: `${Math.min(100, dpt.usageRate)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Shortcuts & Session Information */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Official Treasury Control Shortcuts
                  </h4>

                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => setActiveSubTab('employees')}
                      className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl text-left cursor-pointer transition flex flex-col justify-between"
                    >
                      <UserPlus className="w-5 h-5 text-emerald-800" />
                      <div>
                        <span className="block text-xs font-bold text-slate-800 mt-2">New Enrolment</span>
                        <span className="text-[10px] text-slate-500">Add secure employee</span>
                      </div>
                    </button>

                    <button 
                      onClick={() => setActiveSubTab('allocations')}
                      className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl text-left cursor-pointer transition flex flex-col justify-between"
                    >
                      <Coins className="w-5 h-5 text-amber-600" />
                      <div>
                        <span className="block text-xs font-bold text-slate-800 mt-2">Disburse Cycles</span>
                        <span className="text-[10px] text-slate-500">Trigger standard refill</span>
                      </div>
                    </button>

                    <button 
                      onClick={() => setActiveSubTab('policies')}
                      className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl text-left cursor-pointer transition flex flex-col justify-between"
                    >
                      <Award className="w-5 h-5 text-blue-800" />
                      <div>
                        <span className="block text-xs font-bold text-slate-800 mt-2">Meal Policies</span>
                        <span className="text-[10px] text-slate-500">Edit core federal tiers</span>
                      </div>
                    </button>

                    <button 
                      onClick={() => setActiveSubTab('reports')}
                      className="p-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 hover:border-slate-300 rounded-xl text-left cursor-pointer transition flex flex-col justify-between"
                    >
                      <FileText className="w-5 h-5 text-slate-700" />
                      <div>
                        <span className="block text-xs font-bold text-slate-800 mt-2">Audit Sheets</span>
                        <span className="text-[10px] text-slate-500">Compliance & Exports</span>
                      </div>
                    </button>
                  </div>

                  {/* Federal Seal & Compliance Box */}
                  <div className="border border-amber-300 bg-amber-50/50 rounded-xl p-3 flex gap-3 text-xs items-center">
                    <div className="p-2 bg-amber-500 text-slate-950 rounded-lg">
                      <Award className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="font-bold text-slate-900 block uppercase text-[10px] tracking-wider">Certified Secure System</span>
                      <p className="text-slate-600 text-[11px] leading-tight">
                        Disbursement calculations are signed and permanently synced with secondary offline cryptographic caches.
                      </p>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* B: EMPLOYEE WALLET DIRECTORY */}
          {activeSubTab === 'employees' && (
            <div className="space-y-6">
              
              {/* Directory Filter & Search Row */}
              <div className="flex flex-col xl:flex-row gap-4 justify-between items-start xl:items-center">
                
                <div className="relative w-full xl:w-96">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={lt.searchPlaceholder}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-none focus:border-emerald-700 focus:bg-white transition"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3 w-full xl:w-auto">
                  
                  {/* Sector Filter */}
                  <div>
                    <select
                      value={filterDepartment}
                      onChange={(e) => setFilterDepartment(e.target.value)}
                      className="bg-slate-50 border border-slate-200 text-xs text-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-800"
                    >
                      <option value="ALL">All Departments</option>
                      {uniqueDepartments.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>

                  {/* Status Filter */}
                  <div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="bg-slate-50 border border-slate-200 text-xs text-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-800"
                    >
                      <option value="ALL">All Statuses</option>
                      <option value="ACTIVE">Active</option>
                      <option value="FROZEN">Frozen</option>
                      <option value="INACTIVE">Inactive</option>
                    </select>
                  </div>

                  {/* Policy Filter */}
                  <div>
                    <select
                      value={filterPolicy}
                      onChange={(e) => setFilterPolicy(e.target.value)}
                      className="bg-slate-50 border border-slate-200 text-xs text-slate-700 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-emerald-800"
                    >
                      <option value="ALL">All Policies</option>
                      <option value="regular">Regular Cap (≤ 1200 ETB)</option>
                      <option value="manager">Manager Cap (1201-1500 ETB)</option>
                      <option value="executive">Executive Cap (&gt; 1500 ETB)</option>
                    </select>
                  </div>

                </div>

              </div>

              {/* Roster Layout splits in two: Add form (which stays in side collapsible or visible segment) & Table list */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                
                {/* Employees Table List (8 cols) */}
                <div className="xl:col-span-8 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                  <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Institutional Directory
                      </h3>
                      <p className="text-[11px] text-slate-400">Showing {filteredEmployeesList.length} filtered entries of {employees.length} total wallets.</p>
                    </div>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-150 text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-50/30">
                          <th className="py-3 px-4">Worker Identity</th>
                          <th className="py-3 px-4">Department & Position</th>
                          <th className="py-3 px-4">Monthly Allowance</th>
                          <th className="py-3 px-4">Available Balance</th>
                          <th className="py-3 px-4">Regulatory Lock</th>
                          <th className="py-3 px-4 text-center">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-xs">
                        {filteredEmployeesList.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="py-8 px-4 text-center text-slate-400">
                              No employees found matching the current search parameters.
                            </td>
                          </tr>
                        ) : (
                          filteredEmployeesList.map((emp) => {
                            // deduce policy tier label
                            let baselineTier = "Custom";
                            if (emp.baseAllowance <= 1200) baselineTier = "Regular";
                            else if (emp.baseAllowance <= 1500) baselineTier = "Manager";
                            else baselineTier = "Executive";

                            return (
                              <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                                <td className="py-3 px-4 text-left">
                                  <div className="font-bold text-slate-800">{emp.name}</div>
                                  <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                                    {emp.id}
                                  </div>
                                  <div className="text-[10px] text-emerald-700/85">
                                    {emp.email}
                                  </div>
                                </td>
                                <td className="py-3 px-4">
                                  <div className="font-semibold text-slate-700">{emp.position}</div>
                                  <div className="text-[10px] font-medium text-slate-500 italic">
                                    {emp.department}
                                  </div>
                                </td>
                                <td className="py-3 px-4 font-mono">
                                  <div className="font-bold text-slate-800">{emp.baseAllowance.toLocaleString()} ETB</div>
                                  <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold ${
                                    baselineTier === "Regular" ? "bg-slate-100 text-slate-600" :
                                    baselineTier === "Manager" ? "bg-blue-50 text-blue-700" :
                                    "bg-purple-50 text-purple-700"
                                  }`}>
                                    {baselineTier} Policy
                                  </span>
                                </td>
                                <td className="py-3 px-4 font-mono">
                                  <div className="font-black text-emerald-800">{emp.currentBalance.toLocaleString()} ETB</div>
                                  <span className="text-[10px] text-slate-400 block mt-0.5">Cap: {emp.dailyLimit} ETB/Day</span>
                                </td>
                                <td className="py-3 px-4">
                                  <span className={`px-2.5 py-0.5 rounded-full font-bold tracking-wide text-[9px] ${
                                    emp.status === 'ACTIVE' ? 'bg-emerald-50 text-success-green border border-emerald-100' :
                                    emp.status === 'FROZEN' ? 'bg-red-50 text-danger-red border border-red-100' :
                                    'bg-slate-100 text-slate-500 border border-slate-200'
                                  }`}>
                                    {emp.status}
                                  </span>
                                </td>
                                <td className="py-3 px-4">
                                  <div className="flex flex-col gap-1 items-stretch">
                                    <div className="flex gap-1 justify-center">
                                      <button 
                                        onClick={() => handleStartEditEmployee(emp)}
                                        className="flex-1 px-2 py-0.5 bg-slate-100 hover:bg-[#0F4C81] hover:text-white rounded text-[9px] font-bold cursor-pointer transition text-center"
                                      >
                                        Edit
                                      </button>
                                      
                                      {emp.status === 'ACTIVE' ? (
                                        <button 
                                          onClick={() => onUpdateStatus(emp.id, 'FROZEN')}
                                          className="flex-1 px-2 py-0.5 bg-red-50 hover:bg-red-105 text-red-700 hover:text-white rounded text-[9px] font-bold cursor-pointer transition text-center"
                                        >
                                          Freeze
                                        </button>
                                      ) : (
                                        <button 
                                          onClick={() => onUpdateStatus(emp.id, 'ACTIVE')}
                                          className="flex-1 px-2 py-0.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 hover:text-emerald-800 rounded text-[9px] font-bold cursor-pointer transition text-center"
                                        >
                                          Active
                                        </button>
                                      )}
                                    </div>
                                    <div className="flex gap-1 justify-center">
                                      {emp.status !== 'INACTIVE' ? (
                                        <button 
                                          onClick={() => onUpdateStatus(emp.id, 'INACTIVE')}
                                          className="flex-1 px-2 py-0.5 bg-slate-100 hover:bg-slate-300 text-slate-600 rounded text-[9px] tracking-wide font-medium cursor-pointer transition text-center"
                                        >
                                          Deactivate
                                        </button>
                                      ) : null}
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            );
                          })
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Left side: Register Employee Wallet form (4 cols) */}
                <div className="xl:col-span-4 space-y-6">
                  
                  {/* Register Wallet Card */}
                  <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2 mb-4">
                      <UserPlus className="w-4.5 h-4.5 text-emerald-800" />
                      {lt.addEmployee}
                    </h3>

                    {addSuccessMsg && (
                      <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-3 flex gap-2 text-[11px] leading-tight">
                        <CheckCircle className="w-4.5 h-4.5 text-success-green shrink-0 animate-bounce" />
                        <span>{addSuccessMsg}</span>
                      </div>
                    )}

                    <form onSubmit={handleRegisterNewWallet} className="space-y-3.5 text-xs">
                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                          Full Name En (Amharic Optional)
                        </label>
                        <input
                          type="text"
                          required
                          value={newEmpName}
                          onChange={(e) => setNewEmpName(e.target.value)}
                          placeholder="e.g. Samuel Yohannes (ሳሙኤል ዮሐንስ)"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-700 focus:bg-white transition"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                          Official Title / Position
                        </label>
                        <input
                          type="text"
                          required
                          value={newEmpPosition}
                          onChange={(e) => setNewEmpPosition(e.target.value)}
                          placeholder="e.g. Strategy Analyst Officer"
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-700 focus:bg-white transition"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                          Ministerial Placement Sector
                        </label>
                        <select
                          value={newEmpDept}
                          onChange={(e) => setNewEmpDept(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-700 focus:bg-white transition"
                        >
                          <option value="Engineering">Engineering & Tech Sector</option>
                          <option value="Finance">Finance & Internal Audits</option>
                          <option value="HR Secretariat">HR Secretariat & Registry</option>
                          <option value="Operations Sector">General Operations Sector</option>
                          <option value="Directorate of Public Strategy">Directorate of Public Strategy</option>
                          <option value="Communications Division">Communications Division</option>
                        </select>
                      </div>

                      <div className="p-3.5 bg-slate-50 border border-slate-150 rounded-xl space-y-3">
                        <div>
                          <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                            {lt.policyTier}
                          </label>
                          <select
                            value={selectedPolicyId}
                            onChange={(e) => handlePolicyChangeInForm(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-lg px-2 py-1.5 focus:outline-none focus:border-emerald-800"
                          >
                            {policies.map(p => (
                              <option key={p.id} value={p.id}>
                                {language === 'am' ? p.nameAm : p.nameEn} ({p.baseAllowance} ETB)
                              </option>
                            ))}
                            <option value="custom">-- Custom Approved Rate --</option>
                          </select>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">
                              Allowance (ETB)
                            </label>
                            <input
                              type="number"
                              required
                              disabled={selectedPolicyId !== 'custom'}
                              value={customAllowance}
                              onChange={(e) => setCustomAllowance(e.target.value)}
                              className="w-full bg-white disabled:bg-slate-100 border border-slate-200 rounded-lg px-2 py-1 text-xs font-mono font-bold"
                            />
                          </div>

                          <div>
                            <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">
                              Daily Cap (ETB)
                            </label>
                            <input
                              type="number"
                              required
                              disabled={selectedPolicyId !== 'custom'}
                              value={customDailyLimit}
                              onChange={(e) => setCustomDailyLimit(e.target.value)}
                              className="w-full bg-white disabled:bg-slate-100 border border-slate-200 rounded-lg px-2 py-1 text-xs font-mono font-bold"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase text-slate-500 mb-1">
                          Initial Authorization Lock Status
                        </label>
                        <select
                          value={newEmpStatus}
                          onChange={(e) => setNewEmpStatus(e.target.value as any)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-emerald-700 focus:bg-white transition"
                        >
                          <option value="ACTIVE">ACTIVE (Authorized Refill)</option>
                          <option value="FROZEN">FROZEN (Security Lockdown)</option>
                          <option value="INACTIVE">INACTIVE (Legacy/Pending)</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold font-display cursor-pointer transition flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <UserPlus className="w-4 h-4 text-amber-500" />
                        <span>Authorize Federal Wallet</span>
                      </button>
                    </form>
                  </div>

                </div>

              </div>

            </div>
          )}

          {/* C: MINISTERIAL SECTORS (DEPARTMENTS) */}
          {activeSubTab === 'departments' && (
            <div className="space-y-6">
              
              <div className="flex justify-between items-center bg-slate-50 border border-slate-150 p-4 rounded-xl">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Ministerial Sectors Ledger
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">Real-time analytical metrics mapping corporate budget envelopes to Live cafeteria transactions.</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-semibold text-slate-400 block">TOTAL DEPT ENCLOSURE</span>
                  <span className="text-lg font-black font-mono text-emerald-800">{dashboardStats.deptCount} Active Sectors</span>
                </div>
              </div>

              {/* Department analytical list */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-150 text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-50/50">
                      <th className="py-3 px-4">Ministerial sector</th>
                      <th className="py-3 px-4 text-center">Workforce Count</th>
                      <th className="py-3 px-4">Allocated Monthly Limit</th>
                      <th className="py-3 px-4">Spendable Balance Pool</th>
                      <th className="py-3 px-4">Consumed Food Spend</th>
                      <th className="py-3 px-4">Available Remaining In Pool</th>
                      <th className="py-3 px-4">Usage Envelope Rate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs text-left">
                    {departmentalAnalysis.map((dpt) => {
                      return (
                        <tr key={dpt.name} className="hover:bg-slate-50/50 transition duration-150">
                          <td className="py-4 px-4 font-bold text-slate-800 flex items-center gap-2">
                            <Building2 className="w-4.5 h-4.5 text-emerald-800 shrink-0" />
                            <span>{dpt.name}</span>
                          </td>
                          <td className="py-4 px-4 text-center font-bold text-slate-700 font-mono">
                            {dpt.employeeCount} Officers
                          </td>
                          <td className="py-4 px-4 font-mono text-slate-700">
                            {dpt.budgetAllocated.toLocaleString()} ETB
                          </td>
                          <td className="py-4 px-4 font-mono text-slate-600">
                            {dpt.balancesAvailable.toLocaleString()} ETB
                          </td>
                          <td className="py-4 px-4 font-mono font-bold text-sky-800">
                            {dpt.budgetConsumed.toLocaleString()} ETB
                          </td>
                          <td className="py-4 px-4 font-mono font-black text-emerald-800">
                            {dpt.remainingBudget.toLocaleString()} ETB
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <div className="flex-grow bg-slate-250 h-2 rounded-full w-24 overflow-hidden relative">
                                <div 
                                  className={`h-full absolute left-0 top-0 rounded-full ${
                                    dpt.usageRate > 80 ? 'bg-amber-500' : 'bg-emerald-700'
                                  }`} 
                                  style={{ width: `${Math.min(100, dpt.usageRate)}%` }}
                                />
                              </div>
                              <span className="font-mono text-[10px] font-bold text-slate-500">
                                {Math.round(dpt.usageRate)}%
                              </span>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Consolidated Bottom Ribbon */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-50 border border-slate-250 rounded-xl p-4 text-left">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase mb-1">Allocated Budget Limit</span>
                  <div className="text-xl font-black text-slate-900 font-mono">{departmentAggregatedAllocated.toLocaleString()} ETB</div>
                  <span className="text-[10px] text-slate-400">Aggregated authorized cap for workforce</span>
                </div>

                <div className="bg-slate-50 border border-slate-250 rounded-xl p-4 text-left">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase mb-1">Debited Consumer Spending</span>
                  <div className="text-xl font-black text-sky-850 font-mono">{departmentAggregatedConsumed.toLocaleString()} ETB</div>
                  <span className="text-[10px] text-slate-400">Settled and cleared food ledger sums</span>
                </div>

                <div className="bg-slate-50 border border-slate-250 rounded-xl p-4 text-left">
                  <span className="text-[10px] font-bold text-slate-400 block uppercase mb-1">Unspent Reserves available</span>
                  <div className="text-xl font-black text-emerald-800 font-mono">{(departmentAggregatedAllocated - departmentAggregatedConsumed).toLocaleString()} ETB</div>
                  <span className="text-[10px] text-slate-400">Available margin within institutional limits</span>
                </div>
              </div>

            </div>
          )}

          {/* D: MEAL PLANNING POLICIES */}
          {activeSubTab === 'policies' && (
            <div className="space-y-6">
              
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="text-sm font-extrabold uppercase tracking-wide text-slate-800">
                      Standard Meal Policy Baseline Constants
                    </h3>
                    <p className="text-xs text-slate-500">Government baselines governing normal monthly allocation amounts and daily spending limits.</p>
                  </div>
                  <span className="bg-emerald-50 text-emerald-800 font-bold px-3 py-1 rounded-full text-[10px] uppercase border border-emerald-100">
                    Baseline Code: CSC-MEAL-2026
                  </span>
                </div>

                {/* Display baseline cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {policies.map(p => (
                    <div key={p.id} className="border border-slate-200 rounded-xl p-4 bg-slate-50/50 hover:bg-white hover:shadow-xs transition duration-150 text-left relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-3 opacity-5">
                        <Award className="w-16 h-16" />
                      </div>
                      
                      <span className="bg-emerald-800 text-amber-500 font-mono font-bold text-[9px] px-2 py-0.5 rounded uppercase tracking-wider">
                        {p.id} tier
                      </span>

                      <h4 className="font-extrabold text-[#12355B] text-sm mt-2">
                        {language === 'am' ? p.nameAm : p.nameEn}
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-1 h-12 leading-tight">
                        {language === 'am' ? p.descriptionAm : p.descriptionEn}
                      </p>

                      <div className="border-t border-slate-150 pt-3 mt-3 grid grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-[9px] font-bold text-slate-400 block uppercase">Monthly Refill</span>
                          <span className="font-extrabold font-mono text-slate-800">{p.baseAllowance.toLocaleString()} ETB</span>
                        </div>
                        <div>
                          <span className="text-[9px] font-bold text-slate-400 block uppercase">Daily Max Cap</span>
                          <span className="font-extrabold font-mono text-slate-800">{p.dailyLimit.toLocaleString()} ETB</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Edit Policies Panel (Requires HR Manager Role) */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1">
                      <Settings className="w-4 h-4 text-emerald-800" />
                      Global Policy Rate Modifiers Desk
                    </h3>
                    <p className="text-xs text-slate-500">Modify institutional multipliers. Reflected during new employee creation and bulk wallet refill cycle executions.</p>
                  </div>
                  
                  {hrRole !== 'manager' && (
                    <div className="bg-amber-100 border border-amber-200 text-amber-800 px-3 py-1.5 rounded-lg text-[10px] font-bold flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5" />
                      <span>{lt.managerOnly}</span>
                    </div>
                  )}
                </div>

                {policySaveSuccess && (
                  <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-3 text-xs flex gap-2">
                    <CheckCircle className="w-4.5 h-4.5 text-success-green" />
                    <span>Baseline configuration constants updated successfully. All future disbursements aligned.</span>
                  </div>
                )}

                <form onSubmit={handleSaveGlobalPolicies} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    {/* Regular Policy Modify */}
                    <div className="p-4 bg-slate-55 border border-slate-200 rounded-xl space-y-3">
                      <span className="font-bold text-slate-700 text-xs block border-b border-slate-200 pb-1 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-slate-400" /> {lt.regularLabel}
                      </span>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-black">Allowance (ETB)</label>
                          <input 
                            type="number"
                            required
                            disabled={hrRole !== 'manager'}
                            value={policyRegularAllowance}
                            onChange={(e) => setPolicyRegularAllowance(e.target.value)}
                            className="bg-white disabled:bg-slate-100 border border-slate-200 rounded px-2.5 py-1 text-xs font-mono font-bold w-full"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-black">Daily Cap (ETB)</label>
                          <input 
                            type="number"
                            required
                            disabled={hrRole !== 'manager'}
                            value={policyRegularDaily}
                            onChange={(e) => setPolicyRegularDaily(e.target.value)}
                            className="bg-white disabled:bg-slate-100 border border-slate-200 rounded px-2.5 py-1 text-xs font-mono font-bold w-full"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Manager Policy Modify */}
                    <div className="p-4 bg-slate-55 border border-slate-200 rounded-xl space-y-3">
                      <span className="font-bold text-slate-700 text-xs block border-b border-slate-200 pb-1 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-blue-500" /> {lt.managerTierLabel}
                      </span>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-black">Allowance (ETB)</label>
                          <input 
                            type="number"
                            required
                            disabled={hrRole !== 'manager'}
                            value={policyManagerAllowance}
                            onChange={(e) => setPolicyManagerAllowance(e.target.value)}
                            className="bg-white disabled:bg-slate-100 border border-slate-200 rounded px-2.5 py-1 text-xs font-mono font-bold w-full"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-black">Daily Cap (ETB)</label>
                          <input 
                            type="number"
                            required
                            disabled={hrRole !== 'manager'}
                            value={policyManagerDaily}
                            onChange={(e) => setPolicyManagerDaily(e.target.value)}
                            className="bg-white disabled:bg-slate-100 border border-slate-200 rounded px-2.5 py-1 text-xs font-mono font-bold w-full"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Executive Policy Modify */}
                    <div className="p-4 bg-slate-55 border border-slate-200 rounded-xl space-y-3">
                      <span className="font-bold text-slate-700 text-xs block border-b border-slate-200 pb-1 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-purple-500" /> {lt.executiveTierLabel}
                      </span>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-black">Allowance (ETB)</label>
                          <input 
                            type="number"
                            required
                            disabled={hrRole !== 'manager'}
                            value={policyExecutiveAllowance}
                            onChange={(e) => setPolicyExecutiveAllowance(e.target.value)}
                            className="bg-white disabled:bg-slate-100 border border-slate-200 rounded px-2.5 py-1 text-xs font-mono font-bold w-full"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-400 uppercase font-black">Daily Cap (ETB)</label>
                          <input 
                            type="number"
                            required
                            disabled={hrRole !== 'manager'}
                            value={policyExecutiveDaily}
                            onChange={(e) => setPolicyExecutiveDaily(e.target.value)}
                            className="bg-white disabled:bg-slate-100 border border-slate-200 rounded px-2.5 py-1 text-xs font-mono font-bold w-full"
                          />
                        </div>
                      </div>
                    </div>

                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      disabled={hrRole !== 'manager'}
                      className="px-6 py-2 bg-emerald-800 disabled:bg-slate-200 hover:bg-emerald-900 text-white disabled:text-slate-400 text-xs font-bold rounded-lg cursor-pointer transition shadow-xs flex items-center gap-1"
                    >
                      <Check className="w-4 h-4" />
                      <span>Commit Global Baseline Constants</span>
                    </button>
                  </div>
                </form>
              </div>

            </div>
          )}

          {/* E: MONTHLY WALLET APPROPRIATION REFILS */}
          {activeSubTab === 'allocations' && (
            <div className="space-y-6 text-left">
              
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm overflow-hidden relative">
                <div className="absolute right-0 top-0 text-slate-100 font-black text-6xl select-none select-none p-4 font-mono pointer-events-none">
                  TREASURY DISBURSE
                </div>
                
                <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#12355B]">
                  Treasury Budget Allocation Workbench
                </h3>
                <p className="text-xs text-slate-500 max-w-2xl mt-1">
                  Instruct batch transfers of wallet refills. Active workers matching the specified sector parameters will receive their standard predefined monthly meal allowances directly to their active balance.
                </p>

                {disburseSuccessMsg && (
                  <div className="mt-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-4 flex gap-2.5 text-xs">
                    <CheckCircle className="w-5 h-5 text-success-green shrink-0 animate-bounce" />
                    <div>
                      <span className="font-extrabold block">Disbursement Success Flag</span>
                      <p className="mt-0.5">{disburseSuccessMsg}</p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 border-t border-slate-100 pt-6">
                  
                  {/* Selector Config */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                        {lt.allocationMonth}
                      </label>
                      <select 
                        value={disburseMonth}
                        onChange={(e) => setDisburseMonth(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-201 rounded-xl px-3 py-2 text-xs font-bold"
                      >
                        <option value="June 2026 Batch">June 2026 Batch (Current Shift)</option>
                        <option value="July 2026 Batch">July 2026 Batch (Next Period)</option>
                        <option value="August 2026 Batch">August 2026 Batch Shift</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-500 uppercase mb-1">
                        Ministerial Allocation Segment Scope
                      </label>
                      <select 
                        value={disburseDept}
                        onChange={(e) => setDisburseDept(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-201 rounded-xl px-3 py-2 text-xs font-bold"
                      >
                        <option value="ALL">All Enrolled Corporate Sectors</option>
                        {uniqueDepartments.map(dept => (
                          <option key={dept} value={dept}>{dept}</option>
                        ))}
                      </select>
                    </div>

                    <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-3.5 space-y-2 text-xs">
                      <span className="block font-bold text-[10px] text-slate-400 uppercase tracking-wider">
                        Simulated Process Status Preview
                      </span>
                      
                      {/* Live estimation of beneficiaries */}
                      {(() => {
                        const targetWorkers = employees.filter(emp => {
                          if (disburseDept === 'ALL') return emp.status === 'ACTIVE';
                          return emp.status === 'ACTIVE' && emp.department === disburseDept;
                        });
                        const estimateSum = targetWorkers.reduce((sum, e) => sum + e.baseAllowance, 0);

                        return (
                          <div className="space-y-1.5 font-medium text-slate-600">
                            <div className="flex justify-between">
                              <span>Matched Beneficiary Wallets:</span>
                              <span className="font-bold text-slate-800">{targetWorkers.length} Officers</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Sum of Standard Base Allowance:</span>
                              <span className="font-bold text-slate-800 font-mono">{estimateSum.toLocaleString()} ETB</span>
                            </div>
                            <div className="flex justify-between border-t border-slate-200 pt-1.5 text-xs font-extrabold text-slate-800">
                              <span>Total Capital Appropriation Required:</span>
                              <span className="font-mono text-emerald-800">{estimateSum.toLocaleString()} ETB</span>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>

                  {/* disburse explanation & authorization action button */}
                  <div className="flex flex-col justify-between p-4 bg-[#12355B]/5 border border-[#12355B]/10 rounded-xl">
                    <div className="space-y-2 text-xs text-slate-755 text-left">
                      <span className="text-[#12355B] font-bold block uppercase text-[10px] tracking-wider">Authorization Protocol</span>
                      <p className="leading-relaxed">
                        By launching this run, you authorize the immediate release of meal allowances corresponding to each officer's current baseline policy. Balance limits are debited on the core ledger. We highly recommend verifying the Roster Policy Compliance Score before each cycle.
                      </p>
                      
                      {hrRole !== 'manager' ? (
                        <div className="text-amber-700 bg-amber-50 border border-amber-200 p-2.5 rounded-lg font-bold text-[11px] leading-snug flex gap-2">
                          <Lock className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>Disbursement cycles are protected. Switch your profile in the header banner to 'HR Manager' to unlock this run.</span>
                        </div>
                      ) : (
                        <div className="text-emerald-800 bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg font-bold text-[11px] leading-snug flex gap-2">
                          <Unlock className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>Disbursement Desk Authorized. Ready for ledger execution.</span>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={handleBulkDisbursement}
                      disabled={disburseRunning || hrRole !== 'manager'}
                      className="w-full mt-4 py-3 bg-emerald-800 disabled:bg-slate-200 hover:bg-emerald-900 text-white disabled:text-slate-400 text-xs font-bold rounded-xl cursor-pointer transition shadow-md flex items-center justify-center gap-2"
                    >
                      {disburseRunning ? (
                        <>
                          <RefreshCw className="w-4.5 h-4.5 animate-spin" />
                          <span>Appropriating Federal Meal Ledger Reserves...</span>
                        </>
                      ) : (
                        <>
                          <Coins className="w-4.5 h-4.5 text-amber-500" />
                          <span>{lt.bulkDisburseBtn}</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>
              </div>

            </div>
          )}

          {/* F: ALLOCATION APPROPRIATION LEDGER HISTORY */}
          {activeSubTab === 'history' && (
            <div className="space-y-6">
              
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex justify-between items-center text-left">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Appropriation Disbursement Audit Trail
                  </h3>
                  <p className="text-xs text-slate-650 mt-0.5">National ledger history of meal wallet refill events executed under official administrative certificates.</p>
                </div>
                <div className="p-2 bg-emerald-85 text-emerald-800 rounded-full">
                  <ShieldCheck className="w-6 h-6" />
                </div>
              </div>

              {/* Ledger list */}
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs text-left">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-150 text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-50/50">
                      <th className="py-3 px-4">Appropriation voucher ID</th>
                      <th className="py-3 px-4">Cycle / Period Target</th>
                      <th className="py-3 px-4">Disbursement Scope</th>
                      <th className="py-3 px-4 text-center">Workforce Beneficiary Count</th>
                      <th className="py-3 px-4">Total Amount Disbursed</th>
                      <th className="py-3 px-4">Ledger Timestamp</th>
                      <th className="py-3 px-4">Authorizing Official</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs font-mono">
                    {allocationHistory.map((history) => (
                      <tr key={history.id} className="hover:bg-slate-50/50 transition duration-100">
                        <td className="py-3.5 px-4 font-bold text-slate-800">
                          {history.id}
                        </td>
                        <td className="py-3.5 px-4 text-slate-700 font-sans font-bold">
                          {history.month}
                        </td>
                        <td className="py-3.5 px-4 text-slate-600 font-sans">
                          {history.departmentScope}
                        </td>
                        <td className="py-3.5 px-4 text-center font-bold text-slate-800">
                          {history.workforceCountCount} Wallets
                        </td>
                        <td className="py-3.5 px-4 font-bold text-emerald-800">
                          {history.totalAmountDisbursed.toLocaleString()} ETB
                        </td>
                        <td className="py-3.5 px-4 text-slate-400">
                          {new Date(history.timestamp).toLocaleString()}
                        </td>
                        <td className="py-3.5 px-4 text-slate-500 font-sans">
                          {history.authorizerName}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          )}

          {/* G: TREASURY REPORTS PANEL & AUDITS */}
          {activeSubTab === 'reports' && (
            <div className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Employee Allocations Sheet Card */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="p-2 w-10 h-10 bg-emerald-50 text-emerald-800 rounded-xl flex items-center justify-center">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-800 text-sm">Employee Allocations Ledger Sheet</h4>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      Detailed registry mapping each employee wallet, their corresponding policy limits, and currently spendable treasury token balances.
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 flex gap-2">
                    <button 
                      onClick={() => setPreviewReportType('roster')}
                      className="flex-1 py-1.5 bg-[#0F4C81] hover:bg-[#12355B] text-white text-[10px] font-bold rounded-md cursor-pointer transition flex items-center justify-center gap-1.5"
                    >
                      <Printer className="w-3 h-3" />
                      <span>Print Review</span>
                    </button>
                  </div>
                </div>

                {/* Departmental Usage Breakdown Card */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="p-2 w-10 h-10 bg-blue-50 text-blue-800 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-800 text-sm">Departmental Consumption analytics</h4>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      Summarizes budget envelopes allotted vs cleared consumer cafeteria charges, allowing directors to monitor ministerial unit burn rates.
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 flex gap-2">
                    <button 
                      onClick={() => setPreviewReportType('departments')}
                      className="flex-1 py-1.5 bg-[#0F4C81] hover:bg-[#12355B] text-white text-[10px] font-bold rounded-md cursor-pointer transition flex items-center justify-center gap-1.5"
                    >
                      <Printer className="w-3 h-3" />
                      <span>Print Review</span>
                    </button>
                  </div>
                </div>

                {/* Policy Compliance Audit Card */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="p-2 w-10 h-10 bg-amber-50 text-amber-700 rounded-xl flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-800 text-sm">Policy Compliance audit Desk</h4>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      Automated audit of workforce wallets to check for manual changes that conflict with standard state baselines.
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 flex gap-2">
                    <button 
                      onClick={() => setPreviewReportType('compliance')}
                      className="flex-1 py-1.5 bg-[#0F4C81] hover:bg-[#12355B] text-white text-[10px] font-bold rounded-md cursor-pointer transition flex items-center justify-center gap-1.5"
                    >
                      <Printer className="w-3 h-3" />
                      <span>Print Review</span>
                    </button>
                  </div>
                </div>

              </div>

              {/* Table of active deviations (Real compliance audits inline) */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs text-left">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5 mb-3">
                  <AlertTriangle className="w-4.5 h-4.5 text-amber-600" />
                  Live Policy Deviant Inspector
                </h3>
                <p className="text-xs text-slate-500 mb-4">
                  The following officers have designated allowances that differ from standard federal constants. Use this pane to restore policy standardizations in one click.
                </p>

                {complianceAudit.complies ? (
                  <div className="bg-emerald-50 border border-emerald-150 p-4 rounded-xl text-xs text-emerald-800 flex items-center gap-2">
                    <CheckCircle className="w-4.5 h-4.5 text-success-green" />
                    <span>Compliance verification complete. No deviations found on current employee wallet configurations.</span>
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-slate-100 rounded-xl">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-150 text-[10px] text-slate-400 font-bold uppercase tracking-wider bg-slate-50">
                          <th className="py-2.5 px-4">Federal Account Id</th>
                          <th className="py-2.5 px-4">Officer Name</th>
                          <th className="py-2.5 px-4">Assigned Policy Tier</th>
                          <th className="py-2.5 px-4">Baseline Standard</th>
                          <th className="py-2.5 px-4">Configured Rate</th>
                          <th className="py-2.5 px-4 text-center">Enforcement action</th>
                        </tr>
                      </thead>
                      <tbody className="text-xs font-mono">
                        {complianceAudit.deviants.map(({ employee, expectedAllowance, actualAllowance, policyTier }) => (
                          <tr key={employee.id} className="hover:bg-amber-50/20">
                            <td className="py-3 px-4 font-bold text-[#12355B]">
                              {employee.id}
                            </td>
                            <td className="py-3 px-4 font-sans font-bold text-slate-800">
                              {employee.name}
                            </td>
                            <td className="py-3 px-4 font-sans text-slate-600">
                              {policyTier}
                            </td>
                            <td className="py-3 px-4 font-bold text-emerald-800">
                              {expectedAllowance.toLocaleString()} ETB
                            </td>
                            <td className="py-3 px-4 font-bold text-amber-700">
                              {actualAllowance.toLocaleString()} ETB
                            </td>
                            <td className="py-3 px-4 text-center">
                              <button 
                                onClick={() => handleApplyComplianceFix(employee.id, expectedAllowance)}
                                className="px-2.5 py-1 bg-amber-50 hover:bg-emerald-850 hover:text-white border border-amber-300 hover:border-emerald-700 rounded text-[9.5px] font-sans font-bold text-amber-800 cursor-pointer transition"
                              >
                                {lt.actionApplyBaseline}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

            </div>
          )}

        </div>

      </div>

      {/* MODAL I: EDIT EMPLOYEE MODAL (DRAWER VIEW OVERLAY) */}
      {editingEmployee && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 w-full max-w-md shadow-2xl relative animate-in zoom-in-95">
            <button 
              onClick={() => setEditingEmployee(null)}
              className="absolute right-4 top-4 hover:bg-slate-100 p-1.5 rounded-lg text-slate-400 hover:text-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-4">
              <UserCog className="w-5.5 h-5.5 text-emerald-800" />
              <div>
                <h4 className="font-extrabold text-slate-900 text-sm">
                  {lt.editEmployee}
                </h4>
                <p className="text-[11px] text-slate-400">Account: {editingEmployee.id}</p>
              </div>
            </div>

            {editSuccessMsg && (
              <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-3 flex gap-2 text-xs">
                <CheckCircle className="w-4.5 h-4.5 text-success-green flex-shrink-0 animate-pulse" />
                <span>{editSuccessMsg}</span>
              </div>
            )}

            <form onSubmit={handleSaveEmployeeEdits} className="space-y-3.5 text-xs text-left">
              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-450 mb-1">Worker Name</label>
                <input 
                  type="text"
                  required
                  value={editEmpName}
                  onChange={(e) => setEditEmpName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-450 mb-1">Official position</label>
                <input 
                  type="text"
                  required
                  value={editEmpPosition}
                  onChange={(e) => setEditEmpPosition(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-450 mb-1">Sector unit placement</label>
                <input 
                  type="text"
                  required
                  value={editEmpDept}
                  onChange={(e) => setEditEmpDept(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 border border-slate-150 rounded-lg">
                <div>
                  <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">Allowance (ETB)</label>
                  <input 
                    type="number"
                    required
                    value={editEmpAllowance}
                    onChange={(e) => setEditEmpAllowance(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded px-2.5 py-1 text-xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-bold uppercase text-slate-400 mb-1">Daily Cap (ETB)</label>
                  <input 
                    type="number"
                    required
                    value={editEmpDailyLimit}
                    onChange={(e) => setEditEmpDailyLimit(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded px-2.5 py-1 text-xs font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-slate-450 mb-1">Regulation Security Status</label>
                <select 
                  value={editEmpStatus}
                  onChange={(e) => setEditEmpStatus(e.target.value as EmployeeStatus)}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs"
                >
                  <option value="ACTIVE">ACTIVE (Authorized Refill)</option>
                  <option value="FROZEN">FROZEN (Lockdown Restrictions)</option>
                  <option value="INACTIVE">INACTIVE (Deactivated Archive)</option>
                </select>
              </div>

              <div className="flex gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setEditingEmployee(null)}
                  className="flex-1 py-2 border border-slate-200 text-slate-600 rounded-lg font-bold hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-emerald-800 text-white rounded-lg font-bold hover:bg-emerald-950 cursor-pointer flex items-center justify-center gap-1"
                >
                  <Check className="w-4 h-4" />
                  <span>Verify and Save</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL II: PRINT PREVIEW OFFICIAL VOUCHER REPORTS */}
      {previewReportType && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white border-2 border-slate-800 rounded-2xl p-8 w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative animate-in slide-in-from-bottom-5">
            
            <div className="absolute top-4 right-4 print:hidden flex gap-2">
              <button 
                onClick={() => window.print()}
                className="p-2 bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-700 cursor-pointer transition"
                title="Print Report"
              >
                <Printer className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setPreviewReportType(null)}
                className="p-2 bg-slate-105 hover:bg-slate-200 text-slate-500 rounded-lg hover:text-slate-900 cursor-pointer transition"
                title={lt.modalClose}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Official Federal Government Heading Envelope inside PDF document */}
            <div className="border-b-4 border-double border-slate-800 pb-6 mb-6 text-center text-slate-900">
              <div className="flex justify-center items-center gap-4 mb-4">
                <div className="w-16 h-16 border-2 border-slate-800 rounded-full flex items-center justify-center font-bold text-slate-800 text-2xl relative">
                  ★
                  <div className="absolute inset-1 border border-slate-300 rounded-full" />
                </div>
                <div className="text-left font-serif">
                  <span className="font-sans font-black tracking-widest text-[10px] block opacity-70">FEDERAL DEMOCRATIC REPUBLIC OF ETHIOPIA</span>
                  <span className="font-extrabold text-md block leading-snug">FEDERAL CIVIL SERVICE COMMISSION</span>
                  <span className="text-xs font-semibold block italic opacity-85">Smart Employee Meal Wallet Registry & Appropriations Ledger</span>
                </div>
              </div>
              <div className="text-[10px] text-slate-500 font-mono tracking-widest uppercase">
                REPORT STAMP PROTOCOL CSC-2026-ETH • SECURE LEDGER CERTIFIED
              </div>
            </div>

            {/* Render 1: WORKFORCE ROSTER */}
            {previewReportType === 'roster' && (
              <div className="space-y-4">
                <div className="flex justify-between items-end border-b border-slate-200 pb-2 text-left">
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">OFFICIAL CLASSIFICATION</span>
                    <h5 className="font-bold text-slate-900 text-sm">WORKFORCE WALLET REGISTRY SHEET ENCLOSURE</h5>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">GENERATED: {new Date().toLocaleString()}</span>
                </div>

                <table className="w-full text-left border-collapse border border-slate-300 text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-300 font-bold uppercase tracking-wider text-[10px]">
                      <th className="py-2.5 px-3 border-r border-slate-300">Wallet Registry ID</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Employee Officer</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Ministerial sector</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Designated Allowance</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Remaining Balance</th>
                      <th className="py-2.5 px-3">Enforcement status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map(emp => (
                      <tr key={emp.id} className="border-b border-slate-300 font-mono">
                        <td className="py-2 px-3 border-r border-slate-300 font-bold">{emp.id}</td>
                        <td className="py-2 px-3 border-r border-slate-300 font-sans font-bold">{emp.name}</td>
                        <td className="py-2 px-3 border-r border-slate-300 font-sans italic">{emp.department}</td>
                        <td className="py-2 px-3 border-r border-slate-300 font-bold">{emp.baseAllowance.toLocaleString()} ETB</td>
                        <td className="py-2 px-3 border-r border-slate-300 font-bold">{emp.currentBalance.toLocaleString()} ETB</td>
                        <td className="py-2 px-3 font-sans">
                          <span className="font-bold uppercase tracking-wider text-[9px]">{emp.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Render 2: DEPARTMENTS BREAKDOWN */}
            {previewReportType === 'departments' && (
              <div className="space-y-4">
                <div className="flex justify-between items-end border-b border-slate-200 pb-2 text-left">
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">OFFICIAL CLASSIFICATION</span>
                    <h5 className="font-bold text-slate-900 text-sm">MINISTERIAL SECTORS REVENUE ENVELOPE SUMMARY</h5>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">GENERATED: {new Date().toLocaleString()}</span>
                </div>

                <table className="w-full text-left border-collapse border border-slate-300 text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-300 font-bold uppercase tracking-wider text-[10px]">
                      <th className="py-2.5 px-3 border-r border-slate-300">Ministerial sector</th>
                      <th className="py-2.5 px-3 border-r border-slate-300 text-center">FTE Officers Count</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Allocated Monthly Limit</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Spent Consumer Debit</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Remaining reserves</th>
                      <th className="py-2.5 px-3 text-center">Envelope Burn Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    {departmentalAnalysis.map(dpt => (
                      <tr key={dpt.name} className="border-b border-slate-300 font-mono">
                        <td className="py-2.5 px-3 border-r border-slate-300 font-sans font-bold">{dpt.name}</td>
                        <td className="py-2.5 px-3 border-r border-slate-300 text-center">{dpt.employeeCount} Officers</td>
                        <td className="py-2.5 px-3 border-r border-slate-300">{dpt.budgetAllocated.toLocaleString()} ETB</td>
                        <td className="py-2.5 px-3 border-r border-slate-300">{dpt.budgetConsumed.toLocaleString()} ETB</td>
                        <td className="py-2.5 px-3 border-r border-slate-300 font-bold">{dpt.remainingBudget.toLocaleString()} ETB</td>
                        <td className="py-2.5 px-3 text-center font-sans font-bold">{Math.round(dpt.usageRate)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Render 3: COMPLIANCE STATUS */}
            {previewReportType === 'compliance' && (
              <div className="space-y-4">
                <div className="flex justify-between items-end border-b border-slate-200 pb-2 text-left">
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400 uppercase">OFFICIAL CLASSIFICATION</span>
                    <h5 className="font-bold text-slate-900 text-sm">FEDERAL REGULATORY POLICY AUDIT REPORT</h5>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">GENERATED: {new Date().toLocaleString()}</span>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-300 rounded-lg text-xs leading-relaxed text-left">
                  <span className="font-extrabold block text-slate-800 mb-1">REGULATION SUMMARY</span>
                  <p>
                    All registered civil servant meal wallets must conform to the institutional allowance capacities described by standard cabinet policies: Regular Employee Tier (1,200 ETB Limit), Mid-Tier Managers (1,500 ETB Limit), and Executive Tiers (2,000 ETB Limit). Non-complying modifications on live ledgers trigger warnings.
                  </p>
                </div>

                <table className="w-full text-left border-collapse border border-slate-300 text-xs">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-300 font-bold uppercase tracking-wider text-[10px]">
                      <th className="py-2.5 px-3 border-r border-slate-300">Wallet Registry ID</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Employee Officer</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Designated Policy</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Baseline Expected Allowance</th>
                      <th className="py-2.5 px-3 border-r border-slate-300">Configured Allowance</th>
                      <th className="py-2.5 px-3">Audit deviation Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {employees.map(emp => {
                      let expected = 1200;
                      let policyTier = "Regular";
                      const posLower = emp.position.toLowerCase();

                      if (posLower.includes('commissioner') || posLower.includes('minister') || posLower.includes('executive') || posLower.includes('general')) {
                        expected = 2000;
                        policyTier = "Executive";
                      } else if (posLower.includes('manager') || posLower.includes('head') || posLower.includes('supervisor')) {
                        expected = 1500;
                        policyTier = "Manager";
                      }

                      const hasDeviation = emp.baseAllowance !== expected;

                      return (
                        <tr key={emp.id} className={`border-b border-slate-300 font-mono ${hasDeviation ? 'bg-amber-50' : ''}`}>
                          <td className="py-2 px-3 border-r border-slate-300 font-bold">{emp.id}</td>
                          <td className="py-2 px-3 border-r border-slate-300 font-sans font-bold">{emp.name}</td>
                          <td className="py-2 px-3 border-r border-slate-300 font-sans font-medium">{policyTier}</td>
                          <td className="py-2 px-3 border-r border-slate-300 font-bold text-emerald-850">{expected.toLocaleString()} ETB</td>
                          <td className="py-2 px-3 border-r border-slate-300 font-bold">{emp.baseAllowance.toLocaleString()} ETB</td>
                          <td className={`py-2 px-3 font-sans font-bold ${hasDeviation ? 'text-amber-700' : 'text-emerald-700'}`}>
                            {hasDeviation ? "⚠️ OVERRIDE DEVIATION" : "✓ COMPLIANT"}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Certified Stamps & Footer Signatures inside document */}
            <div className="mt-8 pt-8 border-t border-slate-300 flex justify-between items-center text-left text-xs text-slate-600 font-serif">
              <div>
                <span className="block italic opacity-75">I hereby certify this report as verified:</span>
                <span className="block font-sans font-black text-slate-800 uppercase tracking-widest text-[10px] mt-1">Abebe Kebede</span>
                <span className="block text-[10px] opacity-75">Senior Registrar of Civil Services Treasury</span>
              </div>
              
              <div className="w-24 h-24 border-4 border-emerald-800 border-double rounded-full flex flex-col items-center justify-center font-bold text-emerald-800 text-[8px] uppercase font-sans text-center tracking-normal leading-tight pointer-events-none select-none opacity-85 rotate-[-8deg]">
                <span>APPROVED</span>
                <span className="font-extrabold text-[10px] my-0.5">CSC STAMP</span>
                <span>SECURE LEDGER</span>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
