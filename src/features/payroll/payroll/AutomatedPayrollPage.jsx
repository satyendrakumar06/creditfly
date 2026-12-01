import { useState } from 'react';
import { Bot, Clock, Calendar, CheckCircle2, ShieldCheck, Zap, ToggleLeft, ToggleRight, ArrowRight } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function AutomatedPayrollPage() {
  const { showToast } = usePayroll();
  const [autoRunEnabled, setAutoRunEnabled] = useState(true);
  const [scheduledDay, setScheduledDay] = useState('28');
  const [autoNotify, setAutoNotify] = useState(true);
  const [autoFreezeAttendance, setAutoFreezeAttendance] = useState(true);

  const handleToggleAuto = () => {
    setAutoRunEnabled(prev => !prev);
    showToast(autoRunEnabled ? 'Automated payroll suspended.' : 'Automated monthly payroll enabled!');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Zero-Touch Automation</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Automated Payroll Workflow</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Configure automated end-of-month salary compilation, attendance auto-locks, tax computations, and employee notification bots.
          </p>
        </div>
        <button
          onClick={handleToggleAuto}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-xs shadow-lg transition-all ${
            autoRunEnabled
              ? 'bg-gradient-to-r from-brand to-emerald-600 text-white shadow-brand/25'
              : 'glass text-mute'
          }`}
        >
          <Bot size={16} />
          <span>{autoRunEnabled ? 'Automation Active' : 'Automation Paused'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Settings Panel */}
        <div className="lg:col-span-8 space-y-6">
          <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl space-y-6">
            <h3 className="text-base font-extrabold text-ink pb-3 border-b border-line flex items-center gap-2">
              <Zap size={18} className="text-brand" />
              <span>Recurring Schedule Rules</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-ink block mb-1">Auto-Run Execution Day</label>
                <select
                  value={scheduledDay}
                  onChange={e => setScheduledDay(e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-bold text-ink outline-none focus:border-brand"
                >
                  <option value="25">25th of every month</option>
                  <option value="28">28th of every month (Recommended)</option>
                  <option value="30">Last working day of month</option>
                  <option value="1">1st of following month</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Execution Time</label>
                <input
                  type="text"
                  value="11:30 PM IST (Night Batch)"
                  readOnly
                  className="w-full bg-card/60 px-3.5 py-2.5 rounded-xl border border-line text-mute font-semibold outline-none"
                />
              </div>
            </div>

            {/* Toggle Switches */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between p-4 rounded-2xl glass border border-line">
                <div>
                  <span className="font-bold text-xs text-ink block">Auto-Freeze Biometric Attendance</span>
                  <span className="text-[11px] text-mute block mt-0.5">
                    Locks daily punch-in logs and unpaid leaves at 11:59 PM on cutoff day.
                  </span>
                </div>
                <button onClick={() => setAutoFreezeAttendance(!autoFreezeAttendance)} className="text-brand">
                  {autoFreezeAttendance ? <ToggleRight size={28} /> : <ToggleLeft size={28} className="text-mute" />}
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl glass border border-line">
                <div>
                  <span className="font-bold text-xs text-ink block">Auto-Notify Employees via Email & SMS</span>
                  <span className="text-[11px] text-mute block mt-0.5">
                    Dispatches payslip release alerts to employee inboxes once payroll is approved.
                  </span>
                </div>
                <button onClick={() => setAutoNotify(!autoNotify)} className="text-brand">
                  {autoNotify ? <ToggleRight size={28} /> : <ToggleLeft size={28} className="text-mute" />}
                </button>
              </div>
            </div>

            <button
              onClick={() => showToast('Automation rules saved successfully.')}
              className="px-6 py-2.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md hover:bg-brand transition-colors"
            >
              Save Schedule Rules
            </button>
          </div>
        </div>

        {/* Status Card (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-brand/10 via-emerald-500/5 to-brand/10 border border-brand/30 text-xs space-y-4">
            <span className="chip !bg-emerald-500/10 !text-emerald-600 dark:!text-emerald-400">
              Bot Status: Operational
            </span>
            <h4 className="text-base font-extrabold text-ink">Upcoming Automatic Trigger</h4>

            <div className="p-4 rounded-2xl bg-card border border-line space-y-2">
              <div className="flex justify-between">
                <span className="text-mute">Next Run:</span>
                <span className="font-bold text-ink">28th Nov 2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-mute">Trigger Time:</span>
                <span className="font-bold text-ink">23:30 IST</span>
              </div>
              <div className="flex justify-between">
                <span className="text-mute">Scope:</span>
                <span className="font-bold text-brand dark:text-mint">All 142 Staff</span>
              </div>
            </div>

            <div className="text-[11px] text-mute flex items-center gap-1.5 pt-2">
              <ShieldCheck size={14} className="text-brand" />
              <span>Dual human signoff required prior to final bank dispatch.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
