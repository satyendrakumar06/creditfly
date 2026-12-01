import { useState } from 'react';
import { ShieldCheck, FileText, CheckCircle2, AlertCircle, Download, ExternalLink, Calculator, ArrowRight } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';
import { COMPLIANCE_ITEMS } from '../data/payrollData';

export default function TaxManagementPage() {
  const { showToast } = usePayroll();
  const [activeRegime, setActiveRegime] = useState('new'); // 'new' or 'old'

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Statutory Tax Portal</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Income Tax & TDS Management</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Section 192 tax deductions, New Tax Regime (Section 115BAC) vs Old Regime calculations, and Form 24Q preparation.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast('Opening Form 12BB employee declaration window...')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all"
          >
            <FileText size={15} />
            <span>Open Declaration Window (12BB)</span>
          </button>
        </div>
      </div>

      {/* Tax Regime Comparison Card */}
      <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-line mb-6">
          <div>
            <h3 className="font-extrabold text-base text-ink">FY 2026-27 Income Tax Slabs Comparison</h3>
            <p className="text-xs text-mute">Automatic monthly TDS projection based on employee choice</p>
          </div>
          <div className="flex items-center gap-1 bg-night/5 dark:bg-white/5 p-1 rounded-2xl text-xs">
            <button
              onClick={() => setActiveRegime('new')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                activeRegime === 'new'
                  ? 'bg-brand text-white shadow-sm'
                  : 'text-mute hover:text-ink'
              }`}
            >
              New Tax Regime (Default)
            </button>
            <button
              onClick={() => setActiveRegime('old')}
              className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
                activeRegime === 'old'
                  ? 'bg-brand text-white shadow-sm'
                  : 'text-mute hover:text-ink'
              }`}
            >
              Old Tax Regime
            </button>
          </div>
        </div>

        {activeRegime === 'new' ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-brand/10 border border-brand/20 text-xs text-brand dark:text-mint">
              <b>Section 115BAC Highlights:</b> Standard Deduction of ₹75,000 for salaried employees. Rebate under Section 87A ensures zero tax liability for taxable income up to ₹7,00,000.
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
              <div className="p-3 rounded-xl glass border border-line">
                <span className="text-mute block text-[10.5px]">Up to ₹3,00,000</span>
                <span className="font-black text-ink text-sm mt-0.5 block">NIL (0%)</span>
              </div>
              <div className="p-3 rounded-xl glass border border-line">
                <span className="text-mute block text-[10.5px]">₹3L - ₹7L</span>
                <span className="font-black text-ink text-sm mt-0.5 block">5%</span>
                <span className="text-[9.5px] text-emerald-500">87A Rebate</span>
              </div>
              <div className="p-3 rounded-xl glass border border-line">
                <span className="text-mute block text-[10.5px]">₹7L - ₹10L</span>
                <span className="font-black text-ink text-sm mt-0.5 block">10%</span>
              </div>
              <div className="p-3 rounded-xl glass border border-line">
                <span className="text-mute block text-[10.5px]">₹10L - ₹12L</span>
                <span className="font-black text-ink text-sm mt-0.5 block">15%</span>
              </div>
              <div className="p-3 rounded-xl glass border border-line">
                <span className="text-mute block text-[10.5px]">₹12L - ₹15L</span>
                <span className="font-black text-ink text-sm mt-0.5 block">20%</span>
              </div>
              <div className="p-3 rounded-xl glass border border-line">
                <span className="text-mute block text-[10.5px]">Above ₹15,00,000</span>
                <span className="font-black text-brand dark:text-mint text-sm mt-0.5 block">30%</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300">
              <b>Old Regime Deductions:</b> Allows Section 80C (up to ₹1.5L), 80D (health insurance), Section 24 (home loan interest), and HRA exemption under Section 10(13A). Standard deduction of ₹50,000.
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-xl glass border border-line">
                <span className="text-mute block text-[10.5px]">Up to ₹2,50,000</span>
                <span className="font-black text-ink text-sm mt-0.5 block">NIL</span>
              </div>
              <div className="p-3 rounded-xl glass border border-line">
                <span className="text-mute block text-[10.5px]">₹2.5L - ₹5L</span>
                <span className="font-black text-ink text-sm mt-0.5 block">5%</span>
              </div>
              <div className="p-3 rounded-xl glass border border-line">
                <span className="text-mute block text-[10.5px]">₹5L - ₹10L</span>
                <span className="font-black text-ink text-sm mt-0.5 block">20%</span>
              </div>
              <div className="p-3 rounded-xl glass border border-line">
                <span className="text-mute block text-[10.5px]">Above ₹10,00,000</span>
                <span className="font-black text-brand dark:text-mint text-sm mt-0.5 block">30%</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Statutory Calendar & Filings Table */}
      <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
        <div className="p-4 border-b border-line flex items-center justify-between">
          <span className="font-extrabold text-xs text-ink uppercase tracking-wider">
            Quarterly & Monthly Statutory Compliance Tracker
          </span>
          <span className="text-xs text-emerald-500 font-bold flex items-center gap-1">
            <CheckCircle2 size={13} /> All Returns On Schedule
          </span>
        </div>

        <div className="overflow-x-auto hide-sb">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-line bg-brand/5 text-mute uppercase tracking-wider font-extrabold text-[11px]">
                <th className="py-3.5 px-4">Filing Code</th>
                <th className="py-3.5 px-4">Statutory Return Name</th>
                <th className="py-3.5 px-4">Government Agency</th>
                <th className="py-3.5 px-4">Statutory Due Date</th>
                <th className="py-3.5 px-4">Challan / Acknowledgement</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {COMPLIANCE_ITEMS.map(item => (
                <tr key={item.code} className="hover:bg-brand/5 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-brand dark:text-mint">
                    {item.code}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-ink">
                    {item.name}
                  </td>
                  <td className="py-3.5 px-4 text-mute">
                    {item.agency}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-ink">
                    {item.dueDate}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-mute">
                    {item.challan}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-extrabold text-[10px]">
                      {item.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => showToast(`Downloading return statement for ${item.code}...`)}
                      className="px-3 py-1 rounded-xl glass hover:border-brand font-bold text-xs text-brand dark:text-mint"
                    >
                      Export
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
