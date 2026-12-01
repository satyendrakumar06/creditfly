import { useState } from 'react';
import {
  Wallet,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Users,
  Calculator,
  ShieldCheck,
  FileCheck,
  AlertTriangle,
  Download,
  Printer,
  Sparkles,
  Info,
  Lock,
  Layers
} from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';
import { PAYROLL_DISCLAIMER } from '../data/payrollData';

const WORKFLOW_STEPS = [
  { id: 1, title: 'Select Month', desc: 'Lock pay cycle' },
  { id: 2, title: 'Review Employees', desc: '142 Active staff' },
  { id: 3, title: 'Calculate Salary', desc: 'Gross computation' },
  { id: 4, title: 'Deductions & Tax', desc: 'EPF, ESI, TDS, PT' },
  { id: 5, title: 'Payroll Summary', desc: 'Cost reconciliation' },
  { id: 6, title: 'Approve Payroll', desc: 'Dual authorization' },
  { id: 7, title: 'Generate Payslips', desc: 'Batch release' },
];

export default function SalaryProcessingPage() {
  const { employees, setActivePayslipEmp, showToast } = usePayroll();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedMonth, setSelectedMonth] = useState('November 2026');
  const [isApproved, setIsApproved] = useState(false);
  const [approverNotes, setApproverNotes] = useState('Approved by Financial Controller & HR Operations Lead.');

  // Financial aggregates calculated from active employee list
  const totalEmployeesCount = employees.length;
  const grossPayrollTotal = employees.reduce((acc, e) => acc + (e.salary?.gross || 0), 0);
  const totalDeductions = employees.reduce((acc, e) => acc + (e.salary?.totalDeductions || 0), 0);
  const totalNetDisbursement = grossPayrollTotal - totalDeductions;
  const totalEmployerEPF = employees.reduce((acc, e) => acc + (e.salary?.pfEmployer || 0), 0);

  const handleNext = () => {
    if (currentStep < 7) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(1, prev - 1));
  };

  const handleApprove = () => {
    setIsApproved(true);
    showToast(`Payroll for ${selectedMonth} has been authorized and locked!`);
    setCurrentStep(7);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Payroll Engine</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">7-Step Monthly Salary Processing</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Complete the sequential audit-verified workflow to compute, review, authorize, and disburse monthly compensation.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-brand/10 text-brand dark:text-mint font-extrabold text-xs">
            Cycle: {selectedMonth}
          </span>
        </div>
      </div>

      {/* Stepper Wizard Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-8">
        {WORKFLOW_STEPS.map(st => {
          const isDone = currentStep > st.id;
          const isCurrent = currentStep === st.id;
          return (
            <div
              key={st.id}
              onClick={() => {
                // allow navigating to completed steps
                if (st.id <= currentStep) setCurrentStep(st.id);
              }}
              className={`p-2.5 rounded-2xl border transition-all cursor-pointer ${
                isCurrent
                  ? 'glass border-brand bg-brand/15 shadow-md'
                  : isDone
                  ? 'glass border-emerald-500/40'
                  : 'glass border-line opacity-40'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[10px] font-black ${isCurrent ? 'text-brand dark:text-mint' : isDone ? 'text-emerald-500' : 'text-mute'}`}>
                  0{st.id}
                </span>
                {isDone && <CheckCircle2 size={12} className="text-emerald-500" />}
              </div>
              <div className="text-xs font-bold text-ink truncate">{st.title}</div>
              <div className="text-[10px] text-mute truncate">{st.desc}</div>
            </div>
          );
        })}
      </div>

      {/* Main Workflow Stage Container */}
      <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-2xl relative">
        
        {/* STEP 1: Select Payroll Month */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 className="text-base font-extrabold text-ink flex items-center gap-2">
                <Calendar size={18} className="text-brand" />
                <span>Step 1: Select Pay Period & Pay Cycle Configuration</span>
              </h3>
              <span className="text-xs text-mute font-bold">Standard 30/31 Day Cycle</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-2xl glass border border-brand/30">
                <label className="font-bold text-ink block mb-2">Payroll Month</label>
                <select
                  value={selectedMonth}
                  onChange={e => setSelectedMonth(e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line text-sm font-bold text-brand dark:text-mint outline-none"
                >
                  <option value="November 2026">November 2026 (Current)</option>
                  <option value="December 2026">December 2026 (Upcoming)</option>
                  <option value="October 2026">October 2026 (Archived)</option>
                </select>
              </div>

              <div className="p-4 rounded-2xl glass border border-line">
                <span className="text-mute block mb-1">Pay Date Scheduled</span>
                <span className="text-base font-extrabold text-ink block">30th November 2026</span>
                <span className="text-[11px] text-mute mt-1 block">Cutoff Date: 26th Nov, 11:59 PM</span>
              </div>

              <div className="p-4 rounded-2xl glass border border-line">
                <span className="text-mute block mb-1">Eligible Employees</span>
                <span className="text-base font-extrabold text-emerald-600 dark:text-emerald-400 block">
                  {totalEmployeesCount} Active Staff
                </span>
                <span className="text-[11px] text-mute mt-1 block">0 Onboarding Holds</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-brand/10 border border-brand/20 text-xs text-brand dark:text-mint flex items-start gap-3">
              <Info size={18} className="shrink-0 mt-0.5" />
              <div>
                <b className="block">Attendance & Leave Lock Ready</b>
                Biometric punch logs from 1st to 26th of {selectedMonth} have been consolidated. Any leaves approved during this cycle will be reflected in Step 2.
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Review Employees */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 className="text-base font-extrabold text-ink flex items-center gap-2">
                <Users size={18} className="text-brand" />
                <span>Step 2: Review Active Employees & Working Days</span>
              </h3>
              <span className="text-xs text-mute font-bold">{employees.length} Active Staff</span>
            </div>

            <div className="max-h-72 overflow-y-auto divide-y divide-line/60 rounded-2xl glass border border-line text-xs">
              {employees.slice(0, 8).map(emp => (
                <div key={emp.id} className="p-3.5 flex items-center justify-between hover:bg-brand/5 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-brand/15 text-brand dark:text-mint font-bold grid place-items-center text-xs">
                      {emp.avatar || emp.name.slice(0, 2)}
                    </span>
                    <div>
                      <span className="font-bold text-ink block">{emp.name}</span>
                      <span className="text-[10px] text-mute font-mono">{emp.id} · {emp.department}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-right">
                    <div>
                      <span className="text-[10px] text-mute block">Payable Days</span>
                      <span className="font-bold text-ink">30 / 30</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-mute block">Loss of Pay (LOP)</span>
                      <span className="font-bold text-emerald-500">0 Days</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 text-[10px] font-extrabold">
                      Verified
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-mute italic">
              Showing first 8 of {employees.length} verified employee records for this cycle.
            </p>
          </div>
        )}

        {/* STEP 3: Calculate Salary */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 className="text-base font-extrabold text-ink flex items-center gap-2">
                <Calculator size={18} className="text-brand" />
                <span>Step 3: Gross Salary Calculation Breakdown</span>
              </h3>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                Gross Pool: ₹{(grossPayrollTotal / 100000).toFixed(2)} Lakhs
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-2xl glass border border-line">
                <span className="text-mute block">Total Basic Pay</span>
                <span className="text-xl font-black text-ink mt-1 block">
                  ₹{(grossPayrollTotal * 0.5).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </span>
                <span className="text-[10.5px] text-mute mt-1 block">50% of aggregate CTC</span>
              </div>
              <div className="p-4 rounded-2xl glass border border-line">
                <span className="text-mute block">Total HRA Payout</span>
                <span className="text-xl font-black text-ink mt-1 block">
                  ₹{(grossPayrollTotal * 0.25).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </span>
                <span className="text-[10.5px] text-mute mt-1 block">25% of aggregate CTC</span>
              </div>
              <div className="p-4 rounded-2xl glass border border-line">
                <span className="text-mute block">Special & Other Allowances</span>
                <span className="text-xl font-black text-ink mt-1 block">
                  ₹{(grossPayrollTotal * 0.25).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </span>
                <span className="text-[10.5px] text-mute mt-1 block">Conveyance, WFH & Medical</span>
              </div>
              <div className="p-4 rounded-2xl bg-gradient-to-br from-brand/10 to-emerald-500/10 border border-brand/30">
                <span className="text-mute block">Total Gross Wages</span>
                <span className="text-2xl font-black text-brand dark:text-mint mt-1 block">
                  ₹{grossPayrollTotal.toLocaleString('en-IN')}
                </span>
                <span className="text-[10.5px] text-emerald-600 dark:text-emerald-400 font-bold mt-1 block">100% Calculated</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Review Deductions and Allowances */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 className="text-base font-extrabold text-ink flex items-center gap-2">
                <ShieldCheck size={18} className="text-brand" />
                <span>Step 4: Statutory & Voluntary Deductions Audit</span>
              </h3>
              <span className="text-xs font-bold text-rose-500">
                Total Deductions: ₹{(totalDeductions / 100000).toFixed(2)} Lakhs
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
              <div className="p-4 rounded-2xl glass border border-line">
                <span className="text-mute block">Employee PF (12%)</span>
                <span className="text-lg font-black text-rose-500 mt-1 block">
                  ₹{(grossPayrollTotal * 0.06).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </span>
                <span className="text-[10px] text-mute">EPFO compliance pool</span>
              </div>
              <div className="p-4 rounded-2xl glass border border-line">
                <span className="text-mute block">Professional Tax (PT)</span>
                <span className="text-lg font-black text-rose-500 mt-1 block">
                  ₹{(totalEmployeesCount * 200).toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-mute">State government levy</span>
              </div>
              <div className="p-4 rounded-2xl glass border border-line">
                <span className="text-mute block">Estimated TDS (Tax)</span>
                <span className="text-lg font-black text-rose-500 mt-1 block">
                  ₹{(totalDeductions * 0.65).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
                </span>
                <span className="text-[10px] text-mute">Income Tax Section 192</span>
              </div>
              <div className="p-4 rounded-2xl glass border border-line">
                <span className="text-mute block">Employer EPF Liability</span>
                <span className="text-lg font-black text-ink mt-1 block">
                  ₹{totalEmployerEPF.toLocaleString('en-IN')}
                </span>
                <span className="text-[10px] text-mute">Employer match contribution</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Review Payroll Summary */}
        {currentStep === 5 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 className="text-base font-extrabold text-ink flex items-center gap-2">
                <Layers size={18} className="text-brand" />
                <span>Step 5: Master Payroll Reconciliation Sheet</span>
              </h3>
              <span className="text-xs text-mute font-bold">Audit Preview</span>
            </div>

            <div className="p-5 rounded-2xl bg-card border border-line space-y-3 text-xs">
              <div className="flex justify-between py-1.5 border-b border-line/40">
                <span className="text-mute">Total Headcount Processed:</span>
                <span className="font-bold text-ink">{totalEmployeesCount} Employees</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-line/40">
                <span className="text-mute">Total Gross Remuneration:</span>
                <span className="font-bold text-ink">₹{grossPayrollTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-line/40 text-rose-500">
                <span>Total Statutory Deductions (PF, PT, TDS):</span>
                <span className="font-bold">-₹{totalDeductions.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-2 border-t border-line text-base font-black text-emerald-600 dark:text-emerald-400">
                <span>Total Net Take-Home Disbursement:</span>
                <span>₹{totalNetDisbursement.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 text-mute text-[11px]">
                <span>Employer Statutory Contribution (PF Match):</span>
                <span>+₹{totalEmployerEPF.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 text-brand dark:text-mint font-bold text-xs">
                <span>Total Company Cost to Organization (TCO):</span>
                <span>₹{(grossPayrollTotal + totalEmployerEPF).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 6: Approve Payroll */}
        {currentStep === 6 && (
          <div className="space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 className="text-base font-extrabold text-ink flex items-center gap-2">
                <Lock size={18} className="text-brand" />
                <span>Step 6: Dual-Factor Payroll Authorization</span>
              </h3>
              <span className="chip !bg-amber-500/10 !text-amber-500">Awaiting Sign-off</span>
            </div>

            <div className="p-6 rounded-2xl glass border border-brand/30 space-y-4 text-xs">
              <div>
                <label className="font-bold text-ink block mb-1">Authorization Audit Log Notes</label>
                <input
                  type="text"
                  value={approverNotes}
                  onChange={e => setApproverNotes(e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line outline-none focus:border-brand font-medium text-ink"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-brand/10 border border-brand/20 text-brand dark:text-mint">
                <b>Digital Certification:</b> Authorizing locks the salary register for {selectedMonth}. This enables automated payslip generation and prepares the banking RTGS/NEFT batch payment manifest.
              </div>

              <button
                type="button"
                onClick={handleApprove}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-black text-sm shadow-xl shadow-brand/30 hover:scale-[1.01] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={18} />
                <span>Sign & Authorize Payroll Run</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 7: Generate Payslips */}
        {currentStep === 7 && (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 grid place-items-center mx-auto shadow-lg animate-bounce">
              <CheckCircle2 size={36} />
            </div>

            <div>
              <span className="chip !bg-emerald-500/10 !text-emerald-600 dark:!text-emerald-400">
                Step 7: Completed & Locked
              </span>
              <h3 className="text-2xl font-black text-ink mt-2">
                Payroll for {selectedMonth} Has Been Finalized
              </h3>
              <p className="text-xs sm:text-sm text-mute mt-1 max-w-lg mx-auto">
                All {totalEmployeesCount} employee payslips are generated and accessible via the Employee Self-Service portal.
              </p>
            </div>

            <div className="p-4 rounded-2xl glass border border-line max-w-lg mx-auto text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-mute">Batch Reference ID:</span>
                <span className="font-mono font-bold text-ink">BATCH-CF-20261130-99</span>
              </div>
              <div className="flex justify-between">
                <span className="text-mute">Disbursement Net Pool:</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                  ₹{totalNetDisbursement.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-mute">Payslips Status:</span>
                <span className="font-bold text-brand dark:text-mint">Published to ESS</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => {
                  setActivePayslipEmp(employees[0]);
                }}
                className="px-5 py-2.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md shadow-brand/20 hover:bg-brand transition-colors flex items-center gap-1.5"
              >
                <FileCheck size={15} />
                <span>Preview Sample Payslip</span>
              </button>

              <button
                onClick={() => showToast(`Downloading batch ZIP of all ${employees.length} payslips...`)}
                className="px-5 py-2.5 rounded-xl glass hover:border-brand font-bold text-xs transition-colors flex items-center gap-1.5"
              >
                <Download size={15} />
                <span>Download Batch Payslips (ZIP)</span>
              </button>
            </div>

            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-700 dark:text-amber-300 max-w-xl mx-auto">
              <b>Important Banking Disclaimer:</b> {PAYROLL_DISCLAIMER}
            </div>
          </div>
        )}

        {/* Wizard Navigation Footer */}
        {currentStep < 7 && (
          <div className="pt-6 border-t border-line mt-8 flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={currentStep === 1}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass disabled:opacity-30 disabled:pointer-events-none font-bold text-xs"
            >
              <ArrowLeft size={15} />
              <span>Previous Stage</span>
            </button>

            <span className="text-xs text-mute font-bold">
              Stage {currentStep} of 7
            </span>

            <button
              onClick={handleNext}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/20 hover:scale-105 transition-all"
            >
              <span>{currentStep === 6 ? 'Review Approval' : 'Proceed to Next Step'}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
