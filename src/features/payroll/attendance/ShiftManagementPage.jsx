import { useState } from 'react';
import { Clock, Plus, Users, CheckCircle2, ChevronRight, Edit } from 'lucide-react';
import { SHIFTS } from '../data/payrollData';
import { usePayroll } from '../context/PayrollContext';

export default function ShiftManagementPage() {
  const { showToast } = usePayroll();
  const [shifts, setShifts] = useState(SHIFTS);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Rosters & Timing</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Work Shift Scheduling & Policies</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Maintain general office hours, rotating engineering and support shifts, flexible work windows, and grace policies.
          </p>
        </div>
        <button
          onClick={() => showToast('Opening shift roster creator...')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add Work Shift</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {shifts.map(sh => (
          <div
            key={sh.id}
            className="glass glass-strong rounded-3xl p-6 border border-line hover:border-brand/40 transition-all shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <span className="w-12 h-12 rounded-2xl bg-brand/15 text-brand dark:text-mint font-black text-sm grid place-items-center">
                  {sh.code}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-extrabold text-[10.5px]">
                  {sh.activeEmployees} Employees Assigned
                </span>
              </div>

              <h3 className="text-lg font-black text-ink">{sh.name}</h3>
              <p className="text-sm font-bold text-brand dark:text-mint mt-1 font-mono">
                {sh.hours}
              </p>

              <div className="mt-4 pt-4 border-t border-line/60 grid grid-cols-2 gap-3 text-xs">
                <div className="p-2.5 rounded-xl glass border border-line">
                  <span className="text-mute block text-[10.5px]">Working Duration</span>
                  <span className="font-bold text-ink mt-0.5 block">{sh.duration}</span>
                </div>
                <div className="p-2.5 rounded-xl glass border border-line">
                  <span className="text-mute block text-[10.5px]">Grace Period</span>
                  <span className="font-bold text-ink mt-0.5 block">{sh.gracePeriod}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-line flex items-center justify-between text-xs">
              <span className="text-mute font-medium">Standard Biometric Policy</span>
              <button
                onClick={() => showToast(`Opening roster assignments for ${sh.name}...`)}
                className="font-bold text-brand dark:text-mint hover:underline flex items-center gap-1"
              >
                <span>Edit Roster</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
