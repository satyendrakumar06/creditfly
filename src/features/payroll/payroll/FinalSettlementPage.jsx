import { useState, useMemo } from 'react';
import { UserMinus, FileText, CheckCircle2, Calculator, ShieldCheck, Download, AlertCircle } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function FinalSettlementPage() {
  const { employees, showToast } = usePayroll();
  
  // Pick an employee serving notice period or exiting
  const exitEmployees = employees.filter(e => e.status === 'Notice Period' || e.status === 'Active');
  const [selectedEmpId, setSelectedEmpId] = useState(employees.find(e => e.status === 'Notice Period')?.id || employees[0].id);

  const emp = useMemo(() => employees.find(e => e.id === selectedEmpId) || employees[0], [employees, selectedEmpId]);

  // F&F Calculations
  const [workedDays, setWorkedDays] = useState(15);
  const [unavailedLeaves, setUnavailedLeaves] = useState(emp.leaves?.el || 12);
  const [noticeShortfallDays, setNoticeShortfallDays] = useState(0);
  const [gratuityYears, setGratuityYears] = useState(2); // Gratuity applies >= 5 years usually
  const [gratuityEligible, setGratuityEligible] = useState(false);

  const basicDaily = Math.round((emp.salary?.basic || 50000) / 30);
  const grossDaily = Math.round((emp.salary?.gross || 100000) / 30);

  const salaryPayout = workedDays * grossDaily;
  const leaveEncashment = unavailedLeaves * basicDaily;
  const gratuityPayout = gratuityEligible ? Math.round((15 * (emp.salary?.basic || 50000) * gratuityYears) / 26) : 0;
  const noticeRecovery = noticeShortfallDays * grossDaily;

  const totalGrossSettlement = salaryPayout + leaveEncashment + gratuityPayout;
  const pfDeduction = Math.round((workedDays * (emp.salary?.basic || 50000) / 30) * 0.12);
  const ptDeduction = 200;
  const totalDeductions = pfDeduction + ptDeduction + noticeRecovery;
  const netSettlementDisbursement = Math.max(0, totalGrossSettlement - totalDeductions);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Employee Offboarding</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Full & Final (F&F) Settlement</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Compute final dues, leave encashment, gratuity liabilities, notice period adjustments, and generate exit clearance statements.
          </p>
        </div>
        <button
          onClick={() => showToast(`Generating F&F Clearance statement for ${emp.name}...`)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all self-start sm:self-auto"
        >
          <Download size={15} />
          <span>Export F&F Statement</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Input Configuration (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl space-y-5">
            <div>
              <label className="font-extrabold text-xs text-ink block mb-1">Select Exiting Employee</label>
              <select
                value={selectedEmpId}
                onChange={e => setSelectedEmpId(e.target.value)}
                className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line text-xs font-bold text-ink outline-none focus:border-brand"
              >
                {exitEmployees.map(e => (
                  <option key={e.id} value={e.id}>
                    {e.name} ({e.id}) · {e.designation} [{e.status}]
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-ink block mb-1">Worked Days in Final Month</label>
                <input
                  type="number"
                  min="0"
                  max="31"
                  value={workedDays}
                  onChange={e => setWorkedDays(Number(e.target.value))}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand"
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Unavailed Earned Leaves (EL)</label>
                <input
                  type="number"
                  min="0"
                  value={unavailedLeaves}
                  onChange={e => setUnavailedLeaves(Number(e.target.value))}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand"
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Notice Shortfall Days (Recovery)</label>
                <input
                  type="number"
                  min="0"
                  value={noticeShortfallDays}
                  onChange={e => setNoticeShortfallDays(Number(e.target.value))}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand"
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Completed Years of Service</label>
                <input
                  type="number"
                  min="0"
                  value={gratuityYears}
                  onChange={e => {
                    const y = Number(e.target.value);
                    setGratuityYears(y);
                    if (y >= 5) setGratuityEligible(true);
                  }}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand"
                />
              </div>
            </div>

            <div className="p-3.5 rounded-2xl glass border border-line flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-ink block">Payment of Gratuity Act Eligibility</span>
                <span className="text-[11px] text-mute block mt-0.5">
                  Applies to 5+ years of continuous service (15 days basic per year of service).
                </span>
              </div>
              <input
                type="checkbox"
                checked={gratuityEligible}
                onChange={e => setGratuityEligible(e.target.checked)}
                className="w-4 h-4 accent-brand rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right Output Sheet (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-brand/10 via-emerald-500/5 to-brand/10 border border-brand/30 text-xs space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <span className="font-bold text-mute uppercase tracking-wider text-[10.5px]">Final Settlement Summary</span>
              <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Exit Statement</span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between py-1 border-b border-line/40">
                <span className="text-mute">Pro-rata Salary ({workedDays} days):</span>
                <span className="font-bold text-ink">₹{salaryPayout.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-line/40">
                <span className="text-mute">Leave Encashment ({unavailedLeaves} days EL):</span>
                <span className="font-bold text-ink">₹{leaveEncashment.toLocaleString('en-IN')}</span>
              </div>
              {gratuityPayout > 0 && (
                <div className="flex justify-between py-1 border-b border-line/40 text-emerald-600 dark:text-emerald-400">
                  <span>Gratuity ({gratuityYears} yrs):</span>
                  <span className="font-bold">+₹{gratuityPayout.toLocaleString('en-IN')}</span>
                </div>
              )}
              {noticeRecovery > 0 && (
                <div className="flex justify-between py-1 border-b border-line/40 text-rose-500">
                  <span>Notice Period Shortfall Recovery:</span>
                  <span className="font-bold">-₹{noticeRecovery.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between py-1 text-rose-500">
                <span>Statutory Deductions (PF & PT):</span>
                <span>-₹{(pfDeduction + ptDeduction).toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-emerald-500/40 shadow-md">
              <span className="text-[10px] uppercase font-extrabold text-mute tracking-wider block">
                Net Final Settlement Due
              </span>
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight block mt-1">
                ₹{netSettlementDisbursement.toLocaleString('en-IN')}
              </span>
            </div>

            <button
              onClick={() => showToast(`Full & Final Settlement for ${emp.name} marked as Approved & Queued for Disbursement.`)}
              className="w-full py-2.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md hover:bg-brand transition-colors"
            >
              Approve F&F Clearance
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
