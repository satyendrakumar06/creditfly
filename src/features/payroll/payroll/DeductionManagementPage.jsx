import { useState } from 'react';
import { ShieldCheck, Percent, HelpCircle, Plus, CheckCircle2 } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

const STATUTORY_DEDUCTIONS = [
  { name: 'Employees Provident Fund (EPF)', rate: '12% of Basic Salary', authority: 'EPFO India', mandatory: true, desc: 'Statutory retirement scheme. Matches employer contribution of 12% (3.67% EPF + 8.33% EPS).' },
  { name: 'Employees State Insurance (ESIC)', rate: '0.75% of Gross Wages', authority: 'ESIC India', mandatory: true, desc: 'Applicable for employees whose gross monthly wage is <= ₹21,000. Employer contributes 3.25%.' },
  { name: 'Professional Tax (PT)', rate: '₹200 per month (standard)', authority: 'State Tax Departments', mandatory: true, desc: 'State-level statutory tax collected from salaried individuals under state PT regulations.' },
  { name: 'Tax Deducted at Source (TDS)', rate: 'Slab-based (Section 192)', authority: 'Income Tax Department', mandatory: true, desc: 'Computed under Section 115BAC (New Tax Regime) or Old Regime based on employee declaration.' },
];

const VOLUNTARY_DEDUCTIONS = [
  { name: 'Voluntary Provident Fund (VPF)', rate: 'Configurable by Employee', desc: 'Additional voluntary employee contribution towards EPF over and above statutory 12%.' },
  { name: 'Salary Advance Repayment', rate: 'Equal Monthly Instalments', desc: 'Automated recovery of company-issued salary advances or corporate loans.' },
  { name: 'Group Medical Top-Up Premium', rate: '₹450 - ₹1,200 per month', desc: 'Parental health cover top-up deductions selected during annual benefits enrolment.' },
];

export default function DeductionManagementPage() {
  const { showToast } = usePayroll();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Statutory Rules</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Deduction & Recovery Management</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Maintain statutory compliance rates and configure customized voluntary payroll recoveries.
          </p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Statutory Deductions */}
        <div>
          <h2 className="text-base font-extrabold text-ink mb-4 flex items-center gap-2">
            <ShieldCheck size={18} className="text-brand" />
            <span>Mandatory Statutory Deductions (Indian Labor Law)</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {STATUTORY_DEDUCTIONS.map(d => (
              <div key={d.name} className="glass glass-strong rounded-3xl p-5 border border-line flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-extrabold text-ink text-sm">{d.name}</span>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-bold text-[10px]">
                      Mandatory
                    </span>
                  </div>
                  <p className="text-xs text-brand dark:text-mint font-bold font-mono">
                    Rate: {d.rate}
                  </p>
                  <p className="text-xs text-mute mt-2 leading-relaxed">
                    {d.desc}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-line/60 flex items-center justify-between text-[11px] text-mute">
                  <span>Authority: {d.authority}</span>
                  <button
                    onClick={() => showToast(`Configuring compliance rules for ${d.name}...`)}
                    className="font-bold text-brand dark:text-mint hover:underline"
                  >
                    Configure
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Voluntary Deductions */}
        <div>
          <h2 className="text-base font-extrabold text-ink mb-4 flex items-center gap-2">
            <Percent size={18} className="text-brand" />
            <span>Voluntary & Internal Corporate Deductions</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {VOLUNTARY_DEDUCTIONS.map(vd => (
              <div key={vd.name} className="glass rounded-3xl p-5 border border-line flex flex-col justify-between">
                <div>
                  <h4 className="font-extrabold text-ink text-sm">{vd.name}</h4>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold mt-1">
                    {vd.rate}
                  </p>
                  <p className="text-xs text-mute mt-2 leading-relaxed">{vd.desc}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-line/60">
                  <button
                    onClick={() => showToast(`Opening policy settings for ${vd.name}...`)}
                    className="w-full py-1.5 rounded-xl glass hover:border-brand text-xs font-bold text-ink"
                  >
                    Manage Rules
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
