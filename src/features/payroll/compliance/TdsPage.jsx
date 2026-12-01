import { useState } from 'react';
import { FileText, Download, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function TdsPage() {
  const { showToast } = usePayroll();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Section 192 Compliance</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">TDS & Form 24Q Quarterly Desk</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Maintain quarterly Tax Deducted at Source returns, Challan ITNS 281 reconciliations, and batch generate annual Form 16 Part A & Part B.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast('Generating Form 24Q e-TDS FVU text file for Q2...')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all"
          >
            <Download size={15} />
            <span>Generate Form 24Q e-File</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { q: 'Q1 (Apr - Jun)', status: 'Filed & TRACES Accepted', amount: '₹14,20,500', challan: 'ITNS-281-10291' },
          { q: 'Q2 (Jul - Sep)', status: 'Reconciled & Ready', amount: '₹14,80,500', challan: 'ITNS-281-99881' },
          { q: 'Q3 (Oct - Dec)', status: 'In Progress (Active)', amount: '₹9,80,000 (To Date)', challan: 'Pending Q3 End' },
          { q: 'Q4 (Jan - Mar)', status: 'Scheduled (Due May 31)', amount: 'Projected', challan: 'Upcoming' },
        ].map(card => (
          <div key={card.q} className="p-5 rounded-3xl glass border border-line flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-mute uppercase tracking-wider block">{card.q}</span>
              <span className="text-lg font-black text-ink mt-2 block">{card.amount}</span>
              <span className="text-[11px] font-mono text-brand dark:text-mint mt-1 block">{card.challan}</span>
            </div>
            <div className="mt-4 pt-3 border-t border-line/60">
              <span className="text-[10.5px] font-extrabold text-emerald-500 flex items-center gap-1">
                <CheckCircle2 size={12} /> {card.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl space-y-4">
        <h3 className="font-extrabold text-base text-ink">Form 16 Batch Generation Engine</h3>
        <p className="text-xs text-mute">
          Merge Part A (TRACES digitally signed certificate) with Part B (salary annexure and chapter VI-A deductions breakdown).
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            onClick={() => showToast('Batch generating Form 16 certificates for all employees...')}
            className="px-5 py-2.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md hover:bg-brand transition-colors"
          >
            Run Form 16 Batch Generator
          </button>
          <button
            onClick={() => showToast('Downloading sample Form 16 Part A & B PDF...')}
            className="px-5 py-2.5 rounded-xl glass hover:border-brand font-bold text-xs text-ink transition-colors"
          >
            Preview Sample Form 16
          </button>
        </div>
      </div>
    </div>
  );
}
