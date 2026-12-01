import { useState } from 'react';
import { Calendar, Plus, CheckCircle2, Download, Bell, Star } from 'lucide-react';
import { HOLIDAYS_2026 } from '../data/payrollData';
import { usePayroll } from '../context/PayrollContext';

export default function HolidayManagementPage() {
  const { showToast } = usePayroll();
  const [holidays, setHolidays] = useState(HOLIDAYS_2026);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Statutory Calendar</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Annual Holiday Calendar (2026)</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Mandatory national holidays, gazetted leaves, and restricted festivals automatically factored into monthly payroll working days.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast('Syncing holiday calendar with Google/Outlook calendar (iCal)...')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl glass hover:border-brand font-bold text-xs transition-colors"
          >
            <Download size={15} />
            <span>Sync iCal</span>
          </button>
        </div>
      </div>

      {/* Holidays List */}
      <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
        <div className="overflow-x-auto hide-sb">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-line bg-brand/5 text-mute uppercase tracking-wider font-extrabold text-[11px]">
                <th className="py-3.5 px-4">Date</th>
                <th className="py-3.5 px-4">Day</th>
                <th className="py-3.5 px-4">Holiday Title</th>
                <th className="py-3.5 px-4">Holiday Category</th>
                <th className="py-3.5 px-4 text-right">Payroll Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {holidays.map((h, idx) => (
                <tr key={idx} className="hover:bg-brand/5 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-brand dark:text-mint">
                    {h.date}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-ink">
                    {h.day}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-ink text-[13px]">
                    {h.name}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-brand/10 text-brand dark:text-mint font-bold text-[10px]">
                      {h.type}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <span className="text-emerald-500 font-extrabold text-[11px]">
                      Paid Public Holiday (100%)
                    </span>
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
