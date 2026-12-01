import { useState } from 'react';
import { Sparkles, Gift, TrendingUp, Plus, CheckCircle2, AlertCircle } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

const BONUS_TYPES = [
  { id: 'perf', name: 'Quarterly Performance Incentive', eligibility: 'Exceeding KPI Target (Rating 4+)', taxTreatment: 'Taxable under Income Tax Act' },
  { id: 'fest', name: 'Annual Diwali Festival Bonus', eligibility: 'All confirmed regular employees', taxTreatment: 'Taxable under Income Tax Act' },
  { id: 'ret', name: 'Retention & Joining Sign-on Bonus', eligibility: 'Specific contractual executive agreements', taxTreatment: 'Standard TDS Applicable' },
  { id: 'spot', name: 'Spot Recognition Award', eligibility: 'Exceptional project milestone contribution', taxTreatment: 'Grossed-up incentive' },
];

export default function BonusManagementPage() {
  const { employees, showToast } = usePayroll();
  const [selectedBonus, setSelectedBonus] = useState(BONUS_TYPES[0]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Incentive Programs</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Bonus & Incentive Management</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Configure performance awards, festival bonuses, spot recognitions, and align payout schedules with regular salary processing.
          </p>
        </div>
        <button
          onClick={() => showToast('Opening bonus program wizard...')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Create Bonus Plan</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {BONUS_TYPES.map(bt => (
          <div
            key={bt.id}
            onClick={() => setSelectedBonus(bt)}
            className={`p-5 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between ${
              selectedBonus.id === bt.id
                ? 'glass border-brand bg-brand/10 shadow-lg'
                : 'glass border-line hover:border-brand/40'
            }`}
          >
            <div>
              <span className="w-10 h-10 rounded-2xl bg-brand/15 text-brand dark:text-mint grid place-items-center mb-3">
                <Gift size={18} />
              </span>
              <h4 className="font-extrabold text-sm text-ink">{bt.name}</h4>
              <p className="text-xs text-mute mt-2">{bt.eligibility}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-line/60 text-[10.5px] font-bold text-brand dark:text-mint">
              {bt.taxTreatment}
            </div>
          </div>
        ))}
      </div>

      {/* Selected Bonus Plan Preview */}
      <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-line">
          <div>
            <h3 className="text-base font-extrabold text-ink">{selectedBonus.name}</h3>
            <p className="text-xs text-mute mt-0.5">Active pool for current financial year</p>
          </div>
          <span className="chip !bg-emerald-500/10 !text-emerald-500">Active Scheme</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl glass border border-line">
            <span className="text-mute block">Allocated Bonus Pool</span>
            <span className="text-xl font-black text-ink mt-1 block">₹25,00,000</span>
          </div>
          <div className="p-4 rounded-2xl glass border border-line">
            <span className="text-mute block">Disbursed to Date</span>
            <span className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1 block">₹14,20,000</span>
          </div>
          <div className="p-4 rounded-2xl glass border border-line">
            <span className="text-mute block">Pending Eligible Staff</span>
            <span className="text-xl font-black text-brand dark:text-mint mt-1 block">18 Staff</span>
          </div>
        </div>

        <div className="pt-3">
          <button
            onClick={() => showToast(`Initiating bonus disbursement for ${selectedBonus.name}...`)}
            className="px-5 py-2.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md hover:bg-brand transition-colors"
          >
            Disburse in Next Payroll Cycle
          </button>
        </div>
      </div>
    </div>
  );
}
