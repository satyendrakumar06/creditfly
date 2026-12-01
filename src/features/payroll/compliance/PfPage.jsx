import { useState } from 'react';
import { ShieldCheck, Download, CheckCircle2, FileText, Layers, ExternalLink } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function PfPage() {
  const { showToast, employees } = usePayroll();

  const totalBasic = employees.reduce((sum, e) => sum + (e.salary?.basic || 50000), 0);
  const employeePfTotal = Math.round(totalBasic * 0.12);
  const employerPfTotal = Math.round(totalBasic * 0.12);
  const epsPart = Math.round(totalBasic * 0.0833);
  const epfDiff = employerPfTotal - epsPart;
  const edli = Math.round(totalBasic * 0.005);
  const adminCharges = Math.round(totalBasic * 0.005);
  const totalChallan = employeePfTotal + employerPfTotal + edli + adminCharges;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">EPFO India</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Provident Fund (EPF) & ECR Management</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Generate monthly Electronic Challan cum Return (ECR) text files, manage UAN seedings, and track unified portal payments.
          </p>
        </div>
        <button
          onClick={() => showToast('Generating EPFO ECR Text File (ECR_CF_202611.txt)...')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all self-start sm:self-auto"
        >
          <Download size={15} />
          <span>Export ECR Text File</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="p-5 rounded-3xl glass border border-line">
          <span className="text-xs text-mute font-bold block">Employee Contribution (A/C 1)</span>
          <span className="text-2xl font-black text-ink mt-2 block">
            ₹{employeePfTotal.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-mute mt-1 block">12% deducted from basic salary</span>
        </div>

        <div className="p-5 rounded-3xl glass border border-line">
          <span className="text-xs text-mute font-bold block">Employer Pension & EPF Match</span>
          <span className="text-2xl font-black text-ink mt-2 block">
            ₹{employerPfTotal.toLocaleString('en-IN')}
          </span>
          <span className="text-[10px] text-mute mt-1 block">8.33% EPS (A/C 10) + 3.67% EPF (A/C 1)</span>
        </div>

        <div className="p-5 rounded-3xl bg-gradient-to-br from-brand/10 to-emerald-500/10 border border-brand/30">
          <span className="text-xs text-mute font-bold block">Total Monthly Challan Liability</span>
          <span className="text-2xl font-black text-brand dark:text-mint mt-2 block">
            ₹{totalChallan.toLocaleString('en-IN')}
          </span>
          <span className="text-[10.5px] text-emerald-600 dark:text-emerald-400 font-bold mt-1 block flex items-center gap-1">
            <CheckCircle2 size={12} /> Includes EDLI (A/C 21) & Admin (A/C 2)
          </span>
        </div>
      </div>

      <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-line">
          <h3 className="font-extrabold text-base text-ink">EPFO Establishment Particulars</h3>
          <span className="chip !bg-emerald-500/10 !text-emerald-500 text-[10px]">Verified Establishment</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-mute block">Establishment Code:</span>
            <span className="font-bold text-ink font-mono">KN/BNG/0091823/000</span>
          </div>
          <div>
            <span className="text-mute block">EPFO Regional Office:</span>
            <span className="font-bold text-ink">Bengaluru South (Koramangala)</span>
          </div>
          <div>
            <span className="text-mute block">Active UANs Seeded:</span>
            <span className="font-bold text-emerald-500">142 of 142 (100%)</span>
          </div>
          <div>
            <span className="text-mute block">Aadhaar / KYC Verified:</span>
            <span className="font-bold text-emerald-500">100% Complete</span>
          </div>
        </div>
      </div>
    </div>
  );
}
