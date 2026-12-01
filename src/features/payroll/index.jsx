import { Routes, Route, Navigate } from 'react-router-dom';
import { PayrollProvider } from './context/PayrollContext';
import PayrollLayout from './components/PayrollLayout';

// Pages
import PayrollHome from './pages/PayrollHome';

// Employee Management
import EmployeeDirectoryPage from './employee/EmployeeDirectoryPage';
import EmployeeOnboardingPage from './employee/EmployeeOnboardingPage';
import EmployeeProfilesPage from './employee/EmployeeProfilesPage';
import DepartmentManagementPage from './employee/DepartmentManagementPage';
import DesignationManagementPage from './employee/DesignationManagementPage';
import EmployeeDocumentsPage from './employee/EmployeeDocumentsPage';

// Payroll Processing
import SalaryProcessingPage from './payroll/SalaryProcessingPage';
import AutomatedPayrollPage from './payroll/AutomatedPayrollPage';
import SalaryStructurePage from './payroll/SalaryStructurePage';
import PayslipManagementPage from './payroll/PayslipManagementPage';
import BonusManagementPage from './payroll/BonusManagementPage';
import DeductionManagementPage from './payroll/DeductionManagementPage';
import FinalSettlementPage from './payroll/FinalSettlementPage';

// Attendance & Leave
import AttendanceManagementPage from './attendance/AttendanceManagementPage';
import ShiftManagementPage from './attendance/ShiftManagementPage';
import HolidayManagementPage from './attendance/HolidayManagementPage';
import LeaveManagementPage from './leave/LeaveManagementPage';

// Tax & Compliance
import TaxManagementPage from './compliance/TaxManagementPage';
import TdsPage from './compliance/TdsPage';
import PfPage from './compliance/PfPage';
import EsiPage from './compliance/EsiPage';
import StatutoryCompliancePage from './compliance/StatutoryCompliancePage';

// Reimbursements & Benefits
import ReimbursementPage from './reimbursement/ReimbursementPage';
import EmployeeBenefitsPage from './reimbursement/EmployeeBenefitsPage';

// Reports & Analytics
import PayrollReportsPage from './analytics/PayrollReportsPage';
import AnalyticsPage from './analytics/AnalyticsPage';

// Admin Command & Employee Self-Service
import AdminDashboardPage from './dashboard/AdminDashboardPage';
import EmployeePortalPage from './employee-portal/EmployeePortalPage';

export default function PayrollRoot() {
  return (
    <PayrollProvider>
      <Routes>
        <Route element={<PayrollLayout />}>
          {/* Main Division Landing */}
          <Route index element={<PayrollHome />} />

          {/* Employee Management Module */}
          <Route path="employee-management" element={<EmployeeDirectoryPage />} />
          <Route path="employee-directory" element={<EmployeeDirectoryPage />} />
          <Route path="employee-onboarding" element={<EmployeeOnboardingPage />} />
          <Route path="employee-profiles" element={<EmployeeProfilesPage />} />
          <Route path="department-management" element={<DepartmentManagementPage />} />
          <Route path="designation-management" element={<DesignationManagementPage />} />
          <Route path="employee-documents" element={<EmployeeDocumentsPage />} />

          {/* Payroll Processing Module */}
          <Route path="salary-processing" element={<SalaryProcessingPage />} />
          <Route path="automated-payroll" element={<AutomatedPayrollPage />} />
          <Route path="salary-structure" element={<SalaryStructurePage />} />
          <Route path="payslip-management" element={<PayslipManagementPage />} />
          <Route path="bonus-management" element={<BonusManagementPage />} />
          <Route path="deduction-management" element={<DeductionManagementPage />} />
          <Route path="final-settlement" element={<FinalSettlementPage />} />

          {/* Attendance & Leave Management */}
          <Route path="attendance-management" element={<AttendanceManagementPage />} />
          <Route path="shift-management" element={<ShiftManagementPage />} />
          <Route path="holiday-management" element={<HolidayManagementPage />} />
          <Route path="leave-management" element={<LeaveManagementPage />} />

          {/* Tax & Statutory Compliance */}
          <Route path="tax-management" element={<TaxManagementPage />} />
          <Route path="tds" element={<TdsPage />} />
          <Route path="pf" element={<PfPage />} />
          <Route path="esi" element={<EsiPage />} />
          <Route path="statutory-compliance" element={<StatutoryCompliancePage />} />

          {/* Reimbursement & Employee Benefits */}
          <Route path="reimbursement" element={<ReimbursementPage />} />
          <Route path="employee-benefits" element={<EmployeeBenefitsPage />} />

          {/* Reports & Analytics */}
          <Route path="payroll-reports" element={<PayrollReportsPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />

          {/* Admin Dashboard */}
          <Route path="admin-dashboard" element={<AdminDashboardPage />} />

          {/* Employee Self-Service Portal */}
          <Route path="employee-portal" element={<EmployeePortalPage />} />

          {/* Catch-all fallback inside payroll */}
          <Route path="*" element={<Navigate to="/payroll" replace />} />
        </Route>
      </Routes>
    </PayrollProvider>
  );
}
