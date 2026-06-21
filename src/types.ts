export type EmployeeStatus = 'ACTIVE' | 'INACTIVE' | 'FROZEN';

export type SystemRole = 
  | 'EMPLOYEE'
  | 'CASHIER'
  | 'CAFETERIA_MANAGER'
  | 'HR_OFFICER'
  | 'HR_MANAGER'
  | 'FINANCE_OFFICER'
  | 'AUDITOR'
  | 'SUPER_ADMIN';

export type MealType = 'Breakfast' | 'Lunch' | 'Dinner';

export interface Employee {
  id: string;
  name: string;
  position: string;
  department: string;
  email: string;
  baseAllowance: number;
  currentBalance: number;
  dailyLimit: number;
  remainingDailyLimit: number;
  status: EmployeeStatus;
  qrCodeToken?: string;
  role?: SystemRole;
  password?: string;
}

export interface MealTransaction {
  id: string;
  employeeId: string;
  employeeName: string;
  amount: number;
  timestamp: string; // ISO string
  mealType: MealType;
  status: 'VERIFIED' | 'REVOKED' | 'FAILED';
  terminalId: string;
  blockHash: string; // Chained cryptographic verification string
}

export interface Terminal {
  id: string;
  name: string;
  hardwareMac: string;
  status: 'ONLINE' | 'OFFLINE';
  lastActivity: string;
}

export interface SystemConfig {
  annualInstitutionBudget: number;
  totalSpentInstitutional: number;
  limitPerMeal: number;
  dailyMaxMeals: number;
}

export interface CouponRequest {
  id: string;
  employeeId: string;
  employeeName: string;
  mealType: MealType;
  reason: string;
  timestamp: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
}

export interface SystemNotification {
  id: string;
  type: 'success' | 'warning' | 'info' | 'error';
  message: Record<'en' | 'am' | 'om', string>;
  timestamp: string;
}
