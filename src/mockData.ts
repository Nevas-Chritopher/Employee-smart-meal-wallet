import { Employee, MealTransaction, Terminal, CouponRequest, SystemNotification } from "./types";

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: "EMP-10204",
    name: "Abebe Kebede (አበበ ከበደ)",
    position: "Senior Policy Analyst",
    department: "Directorate of Public Strategy",
    email: "abebe.k@mols.gov.et",
    baseAllowance: 4500,
    currentBalance: 3250,
    dailyLimit: 300,
    remainingDailyLimit: 300,
    status: "ACTIVE",
    qrCodeToken: "TOKEN_SEC_ABEBE_8842",
    role: "EMPLOYEE",
    password: "password123"
  },
  {
    id: "EMP-10205",
    name: "Selamawit Bekele (ሰላማዊት በቀለ)",
    position: "HR Operations Associate",
    department: "Human Resource Administration",
    email: "selam.h@mols.gov.et",
    baseAllowance: 4500,
    currentBalance: 4100,
    dailyLimit: 300,
    remainingDailyLimit: 180, // had breakfast
    status: "ACTIVE",
    qrCodeToken: "TOKEN_SEC_SELAM_2943",
    role: "HR_OFFICER",
    password: "password123"
  },
  {
    id: "EMP-10206",
    name: "Chala Tolosa (ጫላቶሎሳ)",
    position: "Director of Legal Affairs",
    department: "Legal and Compliance Directorate",
    email: "chala.b@mols.gov.et",
    baseAllowance: 6000,
    currentBalance: 5800,
    dailyLimit: 350,
    remainingDailyLimit: 350,
    status: "ACTIVE",
    qrCodeToken: "TOKEN_SEC_CHALA_9918",
    role: "HR_MANAGER",
    password: "password123"
  },
  {
    id: "EMP-10207",
    name: "Fatuma Mohammed (ፋጡማ መሐመድ)",
    position: "Senior IT Security Architect",
    department: "Information Technology Directorate",
    email: "fatuma.a@mols.gov.et",
    baseAllowance: 6000,
    currentBalance: 4420,
    dailyLimit: 350,
    remainingDailyLimit: 350,
    status: "ACTIVE",
    qrCodeToken: "TOKEN_SEC_FATUMA_1102",
    role: "SUPER_ADMIN",
    password: "password123"
  },
  {
    id: "EMP-10208",
    name: "Samuel Tekle (ሳሙኤል ተክሌ)",
    position: "Senior Accountant",
    department: "Finance and Treasury Division",
    email: "samuel.y@mols.gov.et",
    baseAllowance: 4500,
    currentBalance: 120, // Low balance
    dailyLimit: 250,
    remainingDailyLimit: 250,
    status: "ACTIVE",
    qrCodeToken: "TOKEN_SEC_SAMUEL_7749",
    role: "FINANCE_OFFICER",
    password: "password123"
  },
  {
    id: "EMP-10209",
    name: "Almaz Demissie (አልማዝ ደሚሴ)",
    position: "Office Assistant",
    department: "Logistics and Procurement",
    email: "almaz.d@mols.gov.et",
    baseAllowance: 3500,
    currentBalance: 2100,
    dailyLimit: 250,
    remainingDailyLimit: 250,
    status: "FROZEN", // Under review
    qrCodeToken: "TOKEN_SEC_ALMAZ_8830",
    role: "CASHIER",
    password: "password123"
  },
  {
    id: "EMP-10210",
    name: "Sofia Kebede (ሶፊያ ከበደ)",
    position: "Cafeteria Executive Chef",
    department: "HQ Dining Logistics",
    email: "sofia.k@hq-catering.com",
    baseAllowance: 4500,
    currentBalance: 4000,
    dailyLimit: 300,
    remainingDailyLimit: 300,
    status: "ACTIVE",
    qrCodeToken: "TOKEN_SEC_SOFIA_8812",
    role: "CAFETERIA_MANAGER",
    password: "password123"
  },
  {
    id: "EMP-10211",
    name: "Solomon Girma (ሰሎሞን ግርማ)",
    position: "Lead Federal Auditor",
    department: "Independent Audit Council",
    email: "solomon.girma@mols.gov.et",
    baseAllowance: 5000,
    currentBalance: 4200,
    dailyLimit: 300,
    remainingDailyLimit: 300,
    status: "ACTIVE",
    qrCodeToken: "TOKEN_SEC_SOLOMON_2234",
    role: "AUDITOR",
    password: "password123"
  }
];

export const INITIAL_TRANSACTIONS: MealTransaction[] = [
  {
    id: "TX-99081",
    employeeId: "EMP-10205",
    employeeName: "Selamawit Bekele (ሰላማዊት በቀለ)",
    amount: 120,
    timestamp: "2026-06-20T08:15:22Z",
    mealType: "Breakfast",
    status: "VERIFIED",
    terminalId: "TERM-MAIN-01",
    blockHash: "0000a12b99ef77bc418aedeeef98a287c88b9dded77facb91018c1ff8217351c"
  },
  {
    id: "TX-99080",
    employeeId: "EMP-10204",
    employeeName: "Abebe Kebede (አበበ ከበደ)",
    amount: 120,
    timestamp: "2026-06-20T08:08:44Z",
    mealType: "Breakfast",
    status: "VERIFIED",
    terminalId: "TERM-MAIN-01",
    blockHash: "0000d23f81ebbe998fdeffeaef77a00192bc8a9bdf7e29aa018cfefea983a042"
  },
  {
    id: "TX-99079",
    employeeId: "EMP-10206",
    employeeName: "Chala Tolosa (ጫላቶሎሳ)",
    amount: 180,
    timestamp: "2026-06-19T13:42:11Z",
    mealType: "Lunch",
    status: "VERIFIED",
    terminalId: "TERM-MAIN-02",
    blockHash: "0000cfcf982ea2a1b9ded99cff888dca89bc213ee7facb556c1f1ecf928aee9f"
  },
  {
    id: "TX-99078",
    employeeId: "EMP-10207",
    employeeName: "Fatuma Mohammed (ፋጡማ መሐመድ)",
    amount: 180,
    timestamp: "2026-06-19T13:12:05Z",
    mealType: "Lunch",
    status: "VERIFIED",
    terminalId: "TERM-MAIN-01",
    blockHash: "0000aee90dffd77bc41a99bcdeee10188bcbdcb88edeb92bc1819cefeeec87a2"
  },
  {
    id: "TX-99077",
    employeeId: "EMP-10208",
    employeeName: "Samuel Tekle (ሳሙኤል ተክሌ)",
    amount: 150,
    timestamp: "2026-06-19T20:05:32Z",
    mealType: "Dinner",
    status: "VERIFIED",
    terminalId: "TERM-EAST-04",
    blockHash: "000098bcacde77facab919deffeca990a2182bcfbaeedcc891f1ecafeec128fd"
  },
  {
    id: "TX-99076",
    employeeId: "EMP-10209",
    employeeName: "Almaz Demissie (አልማዝ ደሚሴ)",
    amount: 180,
    timestamp: "2026-06-19T12:55:00Z",
    mealType: "Lunch",
    status: "FAILED", // Simulation of failed transaction because card was frozen later
    terminalId: "TERM-MAIN-01",
    blockHash: "0000ERROR_BLOCKED"
  }
];

export const INITIAL_TERMINALS: Terminal[] = [
  {
    id: "TERM-MAIN-01",
    name: "HQ Cafeteria South Terminal",
    hardwareMac: "00:1A:2B:3C:4D:5E",
    status: "ONLINE",
    lastActivity: "2026-06-20T08:15:22Z"
  },
  {
    id: "TERM-MAIN-02",
    name: "HQ Cafeteria North Terminal",
    hardwareMac: "00:1A:2B:3C:4D:5F",
    status: "ONLINE",
    lastActivity: "2026-06-19T13:42:11Z"
  },
  {
    id: "TERM-EAST-04",
    name: "Annex East Wing Lounge Station",
    hardwareMac: "00:1A:2B:3C:4D:6E",
    status: "ONLINE",
    lastActivity: "2026-06-19T20:05:32Z"
  },
  {
    id: "TERM-WEST-02",
    name: "Federal Ministry Gate Terminal",
    hardwareMac: "00:1A:2B:3C:4D:7F",
    status: "OFFLINE",
    lastActivity: "2026-06-18T18:30:11Z"
  }
];

export const INITIAL_COUPON_REQUESTS: CouponRequest[] = [
  {
    id: "REQ-4011",
    employeeId: "EMP-10209",
    employeeName: "Almaz Demissie (አልማዝ ደሚሴ)",
    mealType: "Lunch",
    reason: "Registered wallet is frozen pending HR file compliance verification.",
    timestamp: "2026-06-20T09:12:00Z",
    status: "PENDING"
  },
  {
    id: "REQ-4010",
    employeeId: "EMP-10204",
    employeeName: "Abebe Kebede (አበበ ከበደ)",
    mealType: "Dinner",
    reason: "System onboarding verification is waiting for hard copy stamp.",
    timestamp: "2026-06-19T16:22:00Z",
    status: "APPROVED"
  }
];

export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  {
    id: "NOTIF-01",
    type: "info",
    message: {
      en: "The monthly dining allowance subsidy of 4,500 ETB has been credited to all eligible accounts.",
      am: "የወር የምግብ ድጎማ 4,500 ብር ለሁሉም ብቁ ሰራተኞች አካውንት ገብቷል።",
      om: "Deeggarsi nyaata ji'aa 4,500 ETB herrega hojjettoota hayyamameef hundaaf fe'ameera."
    },
    timestamp: "2026-06-20T01:00:00Z"
  },
  {
    id: "NOTIF-02",
    type: "success",
    message: {
      en: "AI Auditing engine calibrated successfully. Audit logs matching national ledger standard.",
      am: "የ AI ኦዲት ኢንጂን በተሳካ ሁኔታ ተስተካክሏል። ኦዲተሩ የሀገሪቱን የሒሳብ መመዘኛ ያሟላል።",
      om: "Inshiniin odiitii AI milkaa'inaan to'atameera. Gabaasni odiitii qorannoo nagaa biyyaalessaa guuta."
    },
    timestamp: "2026-06-20T02:00:00Z"
  }
];
