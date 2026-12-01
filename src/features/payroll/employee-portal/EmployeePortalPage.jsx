import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  FileText,
  CalendarCheck,
  CalendarDays,
  Receipt,
  Download,
  Eye,
  CreditCard,
  Clock,
  Sparkles,
  ShieldCheck,
  Bell,
  HelpCircle,
  TrendingUp,
  ArrowRight,
  Send,
  CheckCircle2,
  AlertCircle,
  Building2,
  ChevronRight
} from 'lucide-react';
import ButtonArrow from '../../../components/ButtonArrow';
import { usePayroll } from '../context/PayrollContext';

export default function EmployeePortalPage() {
  const {
    currentEmployee,
    employees,
    setCurrentEmpId,
    setActivePayslipEmp,
    setActivePayslipMonth,
    leaveRequests,
    reimbursements,
    addLeaveRequest,
    isClockedIn,
    myClockIn,
    myClockOut,
    togglePunch,
    showToast
  } = usePayroll();

  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'payslips', 'attendance', 'leaves', 'expenses', 'tax'
  
  // Quick Leave Modal Form
  const [leaveModal, setLeaveModal] = useState(false);
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [leaveDays, setLeaveDays] = useState(1);
  const [leaveReason, setLeaveReason] = useState('Personal errand');

  const myLeaves = leaveRequests.filter(r => r.empId === currentEmployee.id);
  const myClaims = reimbursements.filter(r => r.empId === currentEmployee.id);
  const s = currentEmployee.salary || {};

  const handleApplyQuickLeave = (e) => {
    e.preventDefault();
    addLeaveRequest({
      type: leaveType,
      from: '2026-11-20',
      to: '2026-11-20',
      days: Number(leaveDays),
      reason: leaveReason,
    });
    setLeaveModal(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-ink">
      
      {/* Mobile-Banking Style Top App Bar */}
      <div className="glass glass-strong rounded-3xl p-5 mb-6 border border-brand/20 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand to-emerald-500 text-white font-black text-lg grid place-items-center shadow-lg shadow-brand/25">
            {currentEmployee.avatar || currentEmployee.name.slice(0, 2)}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-black text-ink">Welcome, {currentEmployee.name.split(' ')[0]} 👋</h1>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-extrabold text-[10px]">
                {currentEmployee.status}
              </span>
            </div>
            <p className="text-xs text-mute font-medium mt-0.5">
              {currentEmployee.designation} · {currentEmployee.department}
            </p>
          </div>
        </div>

        {/* Switch Logged-in Employee for Demo */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-mute font-bold">Simulate As:</span>
          <select
            value={currentEmployee.id}
            onChange={e => {
              setCurrentEmpId(e.target.value);
              showToast(`Switched active employee view to ${employees.find(x => x.id === e.target.value)?.name}.`);
            }}
            className="bg-card px-3 py-1.5 rounded-xl border border-line text-xs font-bold text-brand dark:text-mint outline-none"
          >
            {employees.map(e => (
              <option key={e.id} value={e.id}>
                {e.name} ({e.id})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* App Navigation Tabs */}
      <div className="flex items-center gap-1.5 border-b border-line pb-3 mb-6 overflow-x-auto hide-sb text-xs font-bold">
        {[
          ['dashboard', 'My Space'],
          ['payslips', 'My Payslips'],
          ['attendance', 'My Attendance'],
          ['leaves', 'Leave Desk'],
          ['expenses', 'Reimbursements'],
          ['tax', 'Tax & Form 16'],
        ].map(([tab, label]) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-2xl transition-all whitespace-nowrap ${
              activeTab === tab
                ? 'bg-gradient-to-r from-brand to-emerald-600 text-white shadow-md shadow-brand/20'
                : 'glass text-mute hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* TAB 1: MAIN DASHBOARD */}
      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          
          {/* Consumer Banking Style Salary Card */}
          <div className="relative overflow-hidden rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-deep via-night to-emerald-950 text-white shadow-2xl border border-brand/30">
            <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
                <span className="text-xs uppercase font-extrabold tracking-widest text-mint">
                  Current Month Remuneration · November 2026
                </span>
                <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 size={13} /> Payday: 30th November
                </span>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                <div>
                  <span className="text-xs text-white/70 block">Estimated Net In-Hand Salary</span>
                  <div className="text-3xl sm:text-4xl font-black tracking-tight mt-1">
                    ₹{(s.netSalary || 0).toLocaleString('en-IN')}
                  </div>
                  <span className="text-xs text-white/70 mt-1 block">
                    Gross Monthly: ₹{(s.gross || 0).toLocaleString('en-IN')} · Deductions: -₹{(s.totalDeductions || 0).toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      setActivePayslipMonth('October 2026');
                      setActivePayslipEmp(currentEmployee);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-white text-night font-extrabold text-xs shadow-lg hover:scale-105 transition-all flex items-center gap-1.5"
                  >
                    <Download size={14} />
                    <span>Latest Payslip (PDF)</span>
                  </button>
                  <button
                    onClick={togglePunch}
                    className={`px-4 py-2.5 rounded-xl font-bold text-xs shadow-lg transition-all flex items-center gap-1.5 ${
                      isClockedIn ? 'bg-rose-500/30 text-rose-200 border border-rose-500/50' : 'bg-emerald-500 text-white'
                    }`}
                  >
                    <Clock size={14} />
                    <span>{isClockedIn ? 'Clock Out' : 'Clock In'}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl glass border border-line flex flex-col justify-between">
              <div>
                <span className="text-[11px] text-mute font-bold block">Available Leaves</span>
                <span className="text-2xl font-black text-ink mt-1 block">
                  {(currentEmployee.leaves?.cl || 6) + (currentEmployee.leaves?.sl || 7) + (currentEmployee.leaves?.el || 12)}
                </span>
              </div>
              <button
                onClick={() => setLeaveModal(true)}
                className="site-button mt-3 text-xs font-bold text-brand dark:text-mint hover:underline flex items-center gap-1"
              >
                <span>Apply Now</span>
                <ButtonArrow />
              </button>
            </div>

            <div className="p-4 rounded-2xl glass border border-line flex flex-col justify-between">
              <div>
                <span className="text-[11px] text-mute font-bold block">Today's Check-in</span>
                <span className="text-2xl font-black text-emerald-500 mt-1 block font-mono">
                  {myClockIn}
                </span>
              </div>
              <span className="text-[10.5px] text-mute mt-3 block">Punctual Arrival</span>
            </div>

            <div className="p-4 rounded-2xl glass border border-line flex flex-col justify-between">
              <div>
                <span className="text-[11px] text-mute font-bold block">Pending Requests</span>
                <span className="text-2xl font-black text-amber-500 mt-1 block">
                  {myLeaves.filter(r => r.status === 'Pending').length + myClaims.filter(c => c.status === 'Pending').length}
                </span>
              </div>
              <span className="text-[10.5px] text-mute mt-3 block">Manager Review</span>
            </div>

            <div className="p-4 rounded-2xl glass border border-line flex flex-col justify-between">
              <div>
                <span className="text-[11px] text-mute font-bold block">Annual Fixed CTC</span>
                <span className="text-xl font-black text-ink mt-1 block">
                  ₹{((currentEmployee.ctc || 0) / 100000).toFixed(1)}L
                </span>
              </div>
              <span className="text-[10.5px] text-mute mt-3 block">FY 2026-27 Band</span>
            </div>
          </div>

          {/* Company Announcements & Recent Activity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl glass border border-line shadow-xl space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-line text-xs font-bold text-ink">
                <Bell size={16} className="text-brand" />
                <span>Company Bulletin & Announcements</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-2xl glass border border-line">
                  <div className="flex items-center justify-between font-bold text-ink mb-1">
                    <span>Diwali Holiday & Schedule Notice</span>
                    <span className="text-[10px] text-mute">HR Notice</span>
                  </div>
                  <p className="text-mute text-[11px] leading-relaxed">
                    Creditfly offices will remain closed on Monday, 9th November 2026 for Diwali. Salary processing will complete on Friday, 6th Nov.
                  </p>
                </div>

                <div className="p-3 rounded-2xl glass border border-line">
                  <div className="flex items-center justify-between font-bold text-ink mb-1">
                    <span>Tax Declaration Window Open</span>
                    <span className="text-[10px] text-mute">Finance</span>
                  </div>
                  <p className="text-mute text-[11px] leading-relaxed">
                    Submit your investment proofs under Form 12BB before 15th January 2027 to avoid excess TDS deductions.
                  </p>
                </div>
              </div>
            </div>

            {/* My Active Requests */}
            <div className="p-6 rounded-3xl glass border border-line shadow-xl space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-line text-xs font-bold text-ink">
                <span>Recent Requests & Activity</span>
                <span className="text-brand dark:text-mint">Live Status</span>
              </div>

              <div className="space-y-2.5 text-xs">
                {myLeaves.length === 0 && myClaims.length === 0 ? (
                  <p className="text-mute py-4 text-center">No active requests logged.</p>
                ) : (
                  <>
                    {myLeaves.slice(0, 2).map(r => (
                      <div key={r.id} className="p-3 rounded-2xl glass border border-line flex items-center justify-between">
                        <div>
                          <span className="font-bold text-ink block">{r.type}</span>
                          <span className="text-[10.5px] text-mute">{r.from} to {r.to} ({r.days}d)</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 font-bold text-[10px]">
                          {r.status}
                        </span>
                      </div>
                    ))}
                    {myClaims.slice(0, 2).map(c => (
                      <div key={c.id} className="p-3 rounded-2xl glass border border-line flex items-center justify-between">
                        <div>
                          <span className="font-bold text-ink block">{c.category}</span>
                          <span className="text-[10.5px] text-mute">Claim: ₹{c.amount}</span>
                        </div>
                        <span className="px-2 py-0.5 rounded-full bg-brand/10 text-brand dark:text-mint font-bold text-[10px]">
                          {c.status}
                        </span>
                      </div>
                    ))}
                  </>
                )}
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: MY PAYSLIPS */}
      {activeTab === 'payslips' && (
        <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
          <div className="p-4 border-b border-line flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-ink">Salary Payslip Archives</h3>
            <span className="text-xs text-mute font-bold">Past 6 Months Available</span>
          </div>

          <div className="divide-y divide-line/60 text-xs">
            {['October 2026', 'September 2026', 'August 2026', 'July 2026', 'June 2026', 'May 2026'].map(m => (
              <div key={m} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-brand/5 transition-colors">
                <div>
                  <span className="font-extrabold text-sm text-ink block">{m}</span>
                  <span className="text-[11px] text-mute">
                    Gross: ₹{(s.gross || 0).toLocaleString('en-IN')} · Deductions: -₹{(s.totalDeductions || 0).toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-base font-black text-emerald-600 dark:text-emerald-400">
                    ₹{(s.netSalary || 0).toLocaleString('en-IN')}
                  </span>
                  <button
                    onClick={() => {
                      setActivePayslipMonth(m);
                      setActivePayslipEmp(currentEmployee);
                    }}
                    className="px-3.5 py-1.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md hover:bg-brand transition-colors flex items-center gap-1.5"
                  >
                    <Eye size={13} />
                    <span>View Payslip</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: MY ATTENDANCE */}
      {activeTab === 'attendance' && (
        <div className="glass glass-strong rounded-3xl p-6 border border-line shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <h3 className="font-extrabold text-base text-ink">Duty Schedule & Biometric Records</h3>
            <span className="chip !bg-emerald-500/10 !text-emerald-500">96.4% Punctuality</span>
          </div>
          <p className="text-xs text-mute leading-relaxed">
            Shift Assigned: <b>{currentEmployee.shift || 'General Shift (9:30 AM - 6:30 PM)'}</b> · Punch In Today: <b>{myClockIn}</b> · Punch Out: <b>{myClockOut || '--:--'}</b>
          </p>
          <div className="pt-2">
            <Link
              to="/payroll/attendance-management"
              className="site-button px-4 py-2 rounded-xl bg-brand text-white font-bold text-xs shadow-md inline-flex items-center gap-1.5"
            >
              <span>View Full Attendance Heatmap</span>
              <ButtonArrow />
            </Link>
          </div>
        </div>
      )}

      {/* TAB 4: LEAVE DESK */}
      {activeTab === 'leaves' && (
        <div className="glass glass-strong rounded-3xl p-6 border border-line shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <h3 className="font-extrabold text-base text-ink">My Leave Balances & History</h3>
            <button
              onClick={() => setLeaveModal(true)}
              className="px-3 py-1.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md"
            >
              Apply for Leave
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 text-center text-xs">
            <div className="p-3 rounded-2xl glass border border-line">
              <span className="text-mute block font-bold">Casual Leave</span>
              <span className="text-2xl font-black text-ink mt-1 block">{currentEmployee.leaves?.cl ?? 6}</span>
            </div>
            <div className="p-3 rounded-2xl glass border border-line">
              <span className="text-mute block font-bold">Sick Leave</span>
              <span className="text-2xl font-black text-ink mt-1 block">{currentEmployee.leaves?.sl ?? 7}</span>
            </div>
            <div className="p-3 rounded-2xl glass border border-line">
              <span className="text-mute block font-bold">Earned Leave</span>
              <span className="text-2xl font-black text-emerald-500 mt-1 block">{currentEmployee.leaves?.el ?? 12}</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: REIMBURSEMENTS */}
      {activeTab === 'expenses' && (
        <div className="glass glass-strong rounded-3xl p-6 border border-line shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <h3 className="font-extrabold text-base text-ink">Reimbursements & Claims</h3>
            <Link
              to="/payroll/reimbursement"
              className="px-3 py-1.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md"
            >
              Submit New Claim
            </Link>
          </div>
          <p className="text-xs text-mute">
            Track business travel, broadband, mobile, and client entertainment expenses. Approved claims are automatically reimbursed in your monthly payslip.
          </p>
        </div>
      )}

      {/* TAB 6: TAX & FORM 16 */}
      {activeTab === 'tax' && (
        <div className="glass glass-strong rounded-3xl p-6 border border-line shadow-xl space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <h3 className="font-extrabold text-base text-ink">Annual Tax Certificates & Declarations</h3>
            <span className="chip !bg-emerald-500/10 !text-emerald-500">TRACES Verified</span>
          </div>
          <div className="p-4 rounded-2xl glass border border-line text-xs space-y-2">
            <div className="flex justify-between items-center">
              <div>
                <span className="font-bold text-ink block">Form 16 (FY 2024-25 / AY 2025-26)</span>
                <span className="text-[11px] text-mute">Part A & Part B signed by Creditfly Technologies</span>
              </div>
              <button
                onClick={() => showToast('Downloading Form 16 certificate...')}
                className="px-3 py-1.5 rounded-xl bg-brand text-white font-bold text-xs"
              >
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* QUICK LEAVE MODAL */}
      {leaveModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-night/70 backdrop-blur-md">
          <form
            onSubmit={handleApplyQuickLeave}
            className="w-full max-w-md glass glass-strong rounded-3xl p-6 border border-brand/30 shadow-2xl text-ink space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 className="font-black text-base">Quick Leave Application</h3>
              <button
                type="button"
                onClick={() => setLeaveModal(false)}
                className="w-7 h-7 rounded-full glass grid place-items-center hover:text-rose-500"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Leave Type</label>
                <select
                  value={leaveType}
                  onChange={e => setLeaveType(e.target.value)}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-bold text-ink outline-none"
                >
                  <option value="Casual Leave">Casual Leave (CL)</option>
                  <option value="Sick Leave">Sick Leave (SL)</option>
                  <option value="Earned Leave">Earned Leave (EL)</option>
                </select>
              </div>

              <div>
                <label className="font-bold block mb-1">Days</label>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={leaveDays}
                  onChange={e => setLeaveDays(e.target.value)}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-bold text-ink outline-none"
                  required
                />
              </div>

              <div>
                <label className="font-bold block mb-1">Reason</label>
                <textarea
                  rows="2"
                  value={leaveReason}
                  onChange={e => setLeaveReason(e.target.value)}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-medium text-ink outline-none resize-none"
                  required
                />
              </div>
            </div>

            <div className="pt-3 border-t border-line flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setLeaveModal(false)}
                className="px-4 py-2 rounded-xl glass text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-brand text-white text-xs font-bold shadow-md hover:bg-brand transition-colors"
              >
                Submit Application
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
