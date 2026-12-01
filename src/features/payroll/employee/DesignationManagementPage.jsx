import { useState } from 'react';
import { Briefcase, Layers, ArrowUpDown, Plus, ShieldCheck, ChevronRight } from 'lucide-react';
import { DESIGNATIONS } from '../data/payrollData';
import { usePayroll } from '../context/PayrollContext';

export default function DesignationManagementPage() {
  const { showToast } = usePayroll();
  const [designations, setDesignations] = useState(DESIGNATIONS);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Career Ladder</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Designation & Grade Hierarchy</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Maintain organizational career bands, seniority levels, standardized job titles, and corresponding compensation brackets.
          </p>
        </div>
        <button
          onClick={() => showToast('Opening new designation creator...')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add Designation</span>
        </button>
      </div>

      {/* Designations Table */}
      <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
        <div className="overflow-x-auto hide-sb">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-line bg-brand/5 text-mute uppercase tracking-wider font-extrabold text-[11px]">
                <th className="py-3.5 px-4">Level / Grade</th>
                <th className="py-3.5 px-4">Designation Title</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Approved Salary Band</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {designations.map(des => (
                <tr key={des.id} className="hover:bg-brand/5 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-1 rounded-xl bg-brand/10 text-brand dark:text-mint font-bold font-mono text-[11px]">
                      {des.grade}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-ink text-[13px]">
                    {des.title}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-mute">
                    {des.dept}
                  </td>
                  <td className="py-3.5 px-4 font-bold text-emerald-600 dark:text-emerald-400">
                    {des.band}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => showToast(`Editing parameters for ${des.title}...`)}
                      className="px-3 py-1 rounded-xl glass hover:border-brand text-xs font-bold text-brand dark:text-mint"
                    >
                      Configure Band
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
