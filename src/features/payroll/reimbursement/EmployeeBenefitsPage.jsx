import { useState } from 'react';
import { HeartHandshake, ShieldCheck, HeartPulse, Activity, Dumbbell, Coffee, Plus, CheckCircle2 } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

const BENEFITS = [
  { name: 'Group Health Insurance (GMC)', cover: '₹5,00,000 Sum Insured', provider: 'HDFC ERGO General Insurance', desc: 'Comprehensive cashless hospitalization for employee, spouse and up to 2 dependent children.', active: true },
  { name: 'Group Term Life Insurance (GTL)', cover: '3x Annual Fixed CTC', provider: 'Tata AIA Life Insurance', desc: 'Term cover with 24/7 global accidental death and dismemberment protection.', active: true },
  { name: 'Corporate National Pension System (NPS)', cover: 'Up to 10% of Basic Salary', provider: 'PFRDA / NSDL', desc: 'Employer corporate NPS contribution deductible under Section 80CCD(2) with zero cap.', active: true },
  { name: 'Executive Annual Health Checkup', cover: '100% Covered (Complimentary)', provider: 'Apollo Health & Diagnostics', desc: 'Comprehensive 68-parameter full body diagnostic checkup including cardiac screening.', active: true },
  { name: 'Gym & Mental Wellness Allowance', cover: '₹2,500 / month', provider: 'Cult.fit & MindPeers', desc: 'Subsidized fitness center passes and confidential 1-on-1 mental therapy sessions.', active: true },
  { name: 'Meal & Food Wallet Allowance', cover: '₹2,200 / month', provider: 'Zomato / Swiggy Corporate', desc: 'Tax-exempt meal allowance vouchers under Section 17(2) of the Income Tax Act.', active: true },
];

export default function EmployeeBenefitsPage() {
  const { showToast } = usePayroll();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Total Rewards</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Employee Benefits & Welfare Suite</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Group medical insurance, term life policies, NPS corporate matching, and employee health perks.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {BENEFITS.map(b => (
          <div
            key={b.name}
            className="glass glass-strong rounded-3xl p-6 border border-line hover:border-brand/40 transition-all shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <span className="w-12 h-12 rounded-2xl bg-brand/15 text-brand dark:text-mint grid place-items-center">
                  <ShieldCheck size={24} />
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-extrabold text-[10px]">
                  Company Sponsored
                </span>
              </div>

              <h3 className="text-base font-black text-ink">{b.name}</h3>
              <p className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                {b.cover}
              </p>
              <p className="text-xs text-mute mt-2 leading-relaxed">
                {b.desc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-line/60 flex items-center justify-between text-xs">
              <span className="text-[11px] text-mute">{b.provider}</span>
              <button
                onClick={() => showToast(`Viewing policy card for ${b.name}...`)}
                className="font-bold text-brand dark:text-mint hover:underline"
              >
                View e-Card
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
