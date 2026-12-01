import { useState, useMemo } from 'react';
import {
  CalendarCheck,
  Clock,
  UserCheck,
  AlertCircle,
  Calendar,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Search,
  Filter,
  Download
} from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';
import { RECENT_ATTENDANCE_LOGS } from '../data/payrollData';

export default function AttendanceManagementPage() {
  const { attendance, isClockedIn, myClockIn, myClockOut, togglePunch, currentEmployee, showToast } = usePayroll();
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(10); // Nov (0-indexed 10)
  const [search, setSearch] = useState('');

  // Sample Calendar Days for November 2026 (starts Sunday Nov 1)
  // Generating 30 days
  const calendarDays = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => {
      const dayNum = i + 1;
      const date = `2026-11-${dayNum < 10 ? '0' + dayNum : dayNum}`;
      // Saturdays and Sundays are weekends
      const dayOfWeek = (dayNum) % 7; // Nov 1 was Sunday
      const isWeekend = dayOfWeek === 1 || dayOfWeek === 0;
      
      let status = 'present';
      if (isWeekend) status = 'weekend';
      else if (dayNum === 9) status = 'holiday'; // Diwali
      else if (dayNum === 16) status = 'leave';
      else if (dayNum === 4 || dayNum === 11) status = 'late';
      else if (dayNum > 16) status = 'upcoming';

      return { dayNum, date, status, isWeekend };
    });
  }, []);

  const filteredLogs = useMemo(() => {
    return RECENT_ATTENDANCE_LOGS.filter(l =>
      l.name.toLowerCase().includes(search.toLowerCase()) ||
      l.empId.toLowerCase().includes(search.toLowerCase()) ||
      l.dept.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Time & Punctuality Engine</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Attendance & Time Tracking Hub</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Real-time biometric punch-ins, interactive monthly duty calendars, late arrival flags, and loss-of-pay tracking.
          </p>
        </div>
        <button
          onClick={() => showToast('Exporting biometric muster roll (CSV)...')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl glass hover:border-brand font-bold text-xs self-start sm:self-auto transition-colors"
        >
          <Download size={15} />
          <span>Export Muster Roll</span>
        </button>
      </div>

      {/* Top Punch & Overview Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        {/* Interactive Web Punch Card (4 cols) */}
        <div className="lg:col-span-4 p-6 rounded-3xl glass glass-strong border border-brand/30 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-line mb-4">
              <span className="text-xs font-bold text-mute uppercase tracking-wider">Web Clock-In / Out</span>
              <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-500">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live GPS Sync
              </span>
            </div>

            <div className="text-center py-4">
              <div className="text-3xl sm:text-4xl font-black text-ink font-mono tracking-tight">
                {myClockIn}
              </div>
              <p className="text-xs text-mute mt-1">
                Active Session for <b className="text-ink">{currentEmployee.name}</b>
              </p>
              <p className="text-[11px] text-brand dark:text-mint font-semibold mt-0.5">
                Shift: General (9:30 AM - 6:30 PM)
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-line space-y-3">
            <button
              onClick={togglePunch}
              className={`w-full py-3.5 rounded-2xl font-black text-xs shadow-xl transition-all flex items-center justify-center gap-2 ${
                isClockedIn
                  ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-rose-600/25 hover:scale-[1.02]'
                  : 'bg-gradient-to-r from-emerald-600 to-brand text-white shadow-emerald-600/25 hover:scale-[1.02]'
              }`}
            >
              <Clock size={16} />
              <span>{isClockedIn ? 'Punch Out For The Day' : 'Punch In Now (Clock-In)'}</span>
            </button>
            <div className="flex justify-between text-[11px] text-mute px-1">
              <span>Punch In: <b>{myClockIn}</b></span>
              <span>Punch Out: <b>{myClockOut || '--:--'}</b></span>
            </div>
          </div>
        </div>

        {/* 4 Attendance Metric Cards (8 cols) */}
        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-5 rounded-3xl glass border border-line flex flex-col justify-between">
            <div>
              <span className="text-xs text-mute font-bold block">Present Today</span>
              <span className="text-3xl font-black text-ink mt-2 block">{attendance.present}</span>
            </div>
            <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-2">
              95.8% Attendance
            </span>
          </div>

          <div className="p-5 rounded-3xl glass border border-line flex flex-col justify-between">
            <div>
              <span className="text-xs text-mute font-bold block">On Time</span>
              <span className="text-3xl font-black text-emerald-500 mt-2 block">{attendance.onTime}</span>
            </div>
            <span className="text-[11px] text-mute font-medium mt-2">
              Punctual Check-in
            </span>
          </div>

          <div className="p-5 rounded-3xl glass border border-line flex flex-col justify-between">
            <div>
              <span className="text-xs text-mute font-bold block">Late Arrivals</span>
              <span className="text-3xl font-black text-amber-500 mt-2 block">{attendance.late}</span>
            </div>
            <span className="text-[11px] text-amber-600 font-bold mt-2">
              15m Grace Used
            </span>
          </div>

          <div className="p-5 rounded-3xl glass border border-line flex flex-col justify-between">
            <div>
              <span className="text-xs text-mute font-bold block">On Approved Leave</span>
              <span className="text-3xl font-black text-brand dark:text-mint mt-2 block">{attendance.onLeave}</span>
            </div>
            <span className="text-[11px] text-mute font-medium mt-2">
              CL / SL / EL
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Monthly Duty Calendar */}
      <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-line mb-6">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-2xl bg-brand/10 text-brand dark:text-mint grid place-items-center">
              <Calendar size={20} />
            </span>
            <div>
              <h3 className="font-extrabold text-base text-ink">November 2026 Attendance Heatmap</h3>
              <p className="text-xs text-mute">Duty status log for {currentEmployee.name}</p>
            </div>
          </div>

          {/* Color Legend */}
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="flex items-center gap-1.5 text-mute">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Present
            </span>
            <span className="flex items-center gap-1.5 text-mute">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Late
            </span>
            <span className="flex items-center gap-1.5 text-mute">
              <span className="w-2.5 h-2.5 rounded-full bg-brand" /> Leave
            </span>
            <span className="flex items-center gap-1.5 text-mute">
              <span className="w-2.5 h-2.5 rounded-full bg-brand" /> Holiday
            </span>
            <span className="flex items-center gap-1.5 text-mute">
              <span className="w-2.5 h-2.5 rounded-full bg-gray-400/40" /> Weekend
            </span>
          </div>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 md:grid-cols-7 gap-2.5 text-xs">
          {calendarDays.map(d => {
            let bgCls = 'bg-card border-line text-ink';
            let label = 'Present (9h)';
            if (d.status === 'weekend') {
              bgCls = 'bg-night/5 dark:bg-white/5 border-line/40 text-mute';
              label = 'Weekly Off';
            } else if (d.status === 'holiday') {
              bgCls = 'bg-brand/15 border-brand/30 text-brand dark:text-mint font-bold';
              label = 'Diwali Holiday';
            } else if (d.status === 'late') {
              bgCls = 'bg-amber-500/15 border-amber-500/30 text-amber-600 dark:text-amber-400 font-bold';
              label = 'Late (9:42 AM)';
            } else if (d.status === 'leave') {
              bgCls = 'bg-brand/15 border-brand/30 text-brand dark:text-mint font-bold';
              label = 'Casual Leave';
            } else if (d.status === 'upcoming') {
              bgCls = 'bg-card/40 border-line/40 text-mute';
              label = 'Scheduled';
            }

            return (
              <div
                key={d.dayNum}
                className={`p-3 rounded-2xl border transition-all hover:scale-[1.03] cursor-pointer ${bgCls}`}
                onClick={() => showToast(`Day ${d.dayNum} Nov 2026: ${label}`)}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-extrabold text-sm font-mono">{d.dayNum}</span>
                  <span className="text-[9.5px] uppercase font-bold text-mute">Nov</span>
                </div>
                <div className="text-[10px] truncate font-semibold">{label}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Real-Time Live Punch Log Table */}
      <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
        <div className="p-4 border-b border-line flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
            <input
              type="text"
              placeholder="Search today's punch logs..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-card border border-line text-xs font-semibold outline-none focus:border-brand text-ink"
            />
          </div>
          <span className="text-xs text-mute font-bold">
            Live Records: {filteredLogs.length}
          </span>
        </div>

        <div className="overflow-x-auto hide-sb">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-line bg-brand/5 text-mute uppercase tracking-wider font-extrabold text-[11px]">
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Punch In</th>
                <th className="py-3.5 px-4">Punch Out</th>
                <th className="py-3.5 px-4">Capture Mode</th>
                <th className="py-3.5 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {filteredLogs.map(log => (
                <tr key={log.id} className="hover:bg-brand/5 transition-colors">
                  <td className="py-3.5 px-4">
                    <span className="font-extrabold text-ink block">{log.name}</span>
                    <span className="text-[10px] text-mute font-mono">{log.empId}</span>
                  </td>
                  <td className="py-3.5 px-4 text-mute font-medium">{log.dept}</td>
                  <td className="py-3.5 px-4 font-mono font-bold text-ink">{log.punchIn}</td>
                  <td className="py-3.5 px-4 font-mono text-mute">{log.punchOut}</td>
                  <td className="py-3.5 px-4 text-mute">{log.mode}</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold ${
                      log.status === 'Present'
                        ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                        : log.status === 'Late'
                        ? 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                        : 'bg-brand/10 text-brand dark:text-mint border-brand/30'
                    }`}>
                      {log.status}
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
