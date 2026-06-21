import React from 'react';
import { Employee, MealTransaction, CouponRequest, MealType } from '../types';
import { Language } from '../translations';
import { EmployeeSelfService } from './EmployeeSelfService';

interface EmployeePortalProps {
  currentEmployee: Employee;
  transactions: MealTransaction[];
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onVerifyAndDebit: (employeeId: string, mealType: MealType, price: number) => { success: boolean; errorMsg?: string };
  onCouponRequest: (req: Omit<CouponRequest, 'id' | 'timestamp' | 'status'>) => void;
  couponRequests: CouponRequest[];
}

export const EmployeePortal: React.FC<EmployeePortalProps> = ({
  currentEmployee,
  transactions,
  language,
  onLanguageChange,
  onVerifyAndDebit,
  onCouponRequest,
  couponRequests
}) => {
  return (
    <div className="fade-in">
      <EmployeeSelfService 
        currentEmployee={currentEmployee}
        transactions={transactions}
        language={language}
        onLanguageChange={onLanguageChange}
        onVerifyAndDebit={onVerifyAndDebit}
      />
    </div>
  );
};
