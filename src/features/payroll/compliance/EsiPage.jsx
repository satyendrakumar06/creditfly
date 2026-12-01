import { useState } from 'react';
import { HeartPulse, Download, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function EsiPage() {
  const { showToast } = usePayroll();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">ESIC India</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Employees' State Insurance (ESI) Portal</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Social security and health insurance compliance for employees with gross monthly wages up to ₹21,000.
          </p>
        </div>
        <button
          onClick={() => showToast('Generating ESIC monthly return challan (CP-10023)...')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all self-start sm:self-auto"
        >
          <Download size={15} />
          <span>Generate ESIC Challan</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="p-5 rounded-3xl glass border border-line">
          <span className="text-xs text-mute font-bold block">Employee Contribution (0.75%)</span>
          <span className="text-2xl font-black text-ink mt-2 block">₹28,800</span>
          <span className="text-[10px] text-mute mt-1 block">Wages &lt;= ₹21,000 threshold</span>
        </div>

        <div className="p-5 rounded-3xl glass border border-line">
          <span className="text-xs text-mute font-bold block">Employer Contribution (3.25%)</span>
          <span className="text-2xl font-black text-ink mt-2 block">₹96,000</span>
          <span className="text-[10px] text-mute mt-1 block">Employer share deposited by 15th</span>
        </div>

        <div className="p-5 rounded-3xl bg-gradient-to-br from-brand/10 to-emerald-500/10 border border-brand/30">
          <span className="text-xs text-mute font-bold block">Total Monthly ESIC Challan</span>
          <span className="text-2xl font-black text-brand dark:text-mint mt-2 block">₹1,24,800</span>
          <span className="text-[10.5px] text-emerald-600 dark:text-emerald-400 font-bold mt-1 block flex items-center gap-1">
            <CheckCircle2 size={12} /> Paid by 15th of month
          </span>
        </div>
      </div>

      <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl space-y-4 text-xs">
        <h3 className="font-extrabold text-base text-ink">ESIC Establishment Identity</h3>
        <p className="text-mute">
          Registration Code: <b className="text-ink font-mono">53000918230000999</b> · Regional Dispensary: Bommanahalli / Electronic City Branch.
        </p>
      </div>
    </div>
  );
}
