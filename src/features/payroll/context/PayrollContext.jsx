import { createContext, useContext, useState, useMemo } from 'react';
import {
  EMPLOYEES,
  LEAVE_REQUESTS,
  REIMBURSEMENTS,
  DEPARTMENTS,
  ROLES,
  MONTHLY_PAYROLL_RUNS,
  ATTENDANCE_TODAY
} from '../data/payrollData';

const PayrollContext = createContext(null);

export function PayrollProvider({ children }) {
  // Role switcher state (Super Admin, HR Admin, Payroll Manager, Dept Manager, Employee)
  const [currentRole, setCurrentRole] = useState('super_admin');
  
  // Current employee context for Employee Self-Service portal
  const [currentEmpId, setCurrentEmpId] = useState('CF-EMP-1001');

  // Interactive collections
  const [employees, setEmployees] = useState(EMPLOYEES);
  const [leaveRequests, setLeaveRequests] = useState(LEAVE_REQUESTS);
  const [reimbursements, setReimbursements] = useState(REIMBURSEMENTS);
  const [departments, setDepartments] = useState(DEPARTMENTS);
  const [payrollRuns, setPayrollRuns] = useState(MONTHLY_PAYROLL_RUNS);

  // Today's attendance state
  const [attendance, setAttendance] = useState(ATTENDANCE_TODAY);
  const [myClockIn, setMyClockIn] = useState('09:15 AM');
  const [myClockOut, setMyClockOut] = useState(null);
  const [isClockedIn, setIsClockedIn] = useState(true);

  // Selected Payslip for Modal Preview
  const [activePayslipEmp, setActivePayslipEmp] = useState(null);
  const [activePayslipMonth, setActivePayslipMonth] = useState('October 2026');

  // Toast notifications
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const currentEmployee = useMemo(() => {
    return employees.find(e => e.id === currentEmpId) || employees[0];
  }, [employees, currentEmpId]);

  // Employee actions
  const addEmployee = (newEmp) => {
    setEmployees(prev => [newEmp, ...prev]);
    showToast(`Employee ${newEmp.name} (${newEmp.id}) added successfully!`);
  };

  const updateEmployee = (id, updatedFields) => {
    setEmployees(prev => prev.map(e => e.id === id ? { ...e, ...updatedFields } : e));
    showToast(`Employee profile updated successfully.`);
  };

  // Leave actions
  const addLeaveRequest = (req) => {
    const newReq = {
      id: `LR-2026-${Math.floor(100 + Math.random() * 900)}`,
      empId: currentEmployee.id,
      name: currentEmployee.name,
      dept: currentEmployee.department,
      status: 'Pending',
      appliedOn: new Date().toISOString().split('T')[0],
      ...req
    };
    setLeaveRequests(prev => [newReq, ...prev]);
    showToast(`Leave application submitted for ${req.days} day(s). Awaiting manager approval.`);
  };

  const updateLeaveStatus = (id, status) => {
    setLeaveRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r));
    showToast(`Leave request ${id} marked as ${status}.`);
  };

  // Reimbursement actions
  const addReimbursement = (claim) => {
    const newClaim = {
      id: `EXP-${Math.floor(500 + Math.random() * 500)}`,
      empId: currentEmployee.id,
      name: currentEmployee.name,
      dept: currentEmployee.department,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      ...claim
    };
    setReimbursements(prev => [newClaim, ...prev]);
    showToast(`Expense claim for ₹${claim.amount} submitted successfully.`);
  };

  const updateReimbursementStatus = (id, status) => {
    setReimbursements(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    showToast(`Claim ${id} updated to ${status}.`);
  };

  // Clock in / out action
  const togglePunch = () => {
    if (isClockedIn) {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      setMyClockOut(timeStr);
      setIsClockedIn(false);
      showToast(`Punched out at ${timeStr}. Have a great evening!`, 'info');
    } else {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      setMyClockIn(timeStr);
      setMyClockOut(null);
      setIsClockedIn(true);
      showToast(`Clocked in at ${timeStr}. Have a productive day!`);
    }
  };

  const value = {
    currentRole,
    setCurrentRole,
    roles: ROLES,
    currentEmployee,
    currentEmpId,
    setCurrentEmpId,
    employees,
    addEmployee,
    updateEmployee,
    departments,
    leaveRequests,
    addLeaveRequest,
    updateLeaveStatus,
    reimbursements,
    addReimbursement,
    updateReimbursementStatus,
    payrollRuns,
    setPayrollRuns,
    attendance,
    isClockedIn,
    myClockIn,
    myClockOut,
    togglePunch,
    activePayslipEmp,
    setActivePayslipEmp,
    activePayslipMonth,
    setActivePayslipMonth,
    toast,
    showToast,
  };

  return (
    <PayrollContext.Provider value={value}>
      {children}
      {toast && (
        <div className="fixed bottom-20 right-5 z-[120] flex items-center gap-3 px-4 py-3 rounded-2xl bg-night text-white border border-brand/40 shadow-2xl animate-bounce">
          <span className={`w-2.5 h-2.5 rounded-full ${toast.type === 'info' ? 'bg-brand' : 'bg-emerald-400'}`} />
          <span className="text-sm font-semibold">{toast.message}</span>
        </div>
      )}
    </PayrollContext.Provider>
  );
}

export function usePayroll() {
  const ctx = useContext(PayrollContext);
  if (!ctx) throw new Error('usePayroll must be used within PayrollProvider');
  return ctx;
}
