import { useState } from 'react';
import {
  CalendarDays,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  Send,
  AlertCircle,
  Calendar,
  Filter,
  UserCheck
} from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function LeaveManagementPage() {
  const {
    currentEmployee,
    leaveRequests,
    addLeaveRequest,
    updateLeaveStatus,
    currentRole
  } = usePayroll();

  const [activeTab, setActiveTab] = useState('apply'); // 'apply', 'history', 'approvals'

  // Apply Form State
  const [leaveType, setLeaveType] = useState('Casual Leave');
  const [fromDate, setFromDate] = useState('2026-11-23');
  const [toDate, setToDate] = useState('2026-11-24');
  const [days, setDays] = useState(2);
  const [reason, setReason] = useState('Personal family event and travel.');

  const handleApply = (e) => {
    e.preventDefault();
    addLeaveRequest({
      type: leaveType,
      from: fromDate,
      to: toDate,
      days: Number(days),
      reason,
    });
    setReason('');
    setActiveTab('history');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30';
      case 'Rejected':
        return 'bg-rose-500/10 text-rose-500 border-rose-500/30';
      default:
        return 'bg-amber-500/10 text-amber-500 border-amber-500/30';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Absence Governance</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Leave Management & Approval Desk</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Apply for statutory leaves, view remaining quota allowances, inspect absence history, and review managerial sign-offs.
          </p>
        </div>
      </div>

      {/* Leave Balance Quota Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="p-5 rounded-3xl glass border border-line flex items-center justify-between">
          <div>
            <span className="text-xs text-mute font-bold block">Casual Leave (CL)</span>
            <span className="text-3xl font-black text-ink mt-1 block">
              {currentEmployee.leaves?.cl ?? 6}
              <span className="text-xs font-normal text-mute ml-1">/ 12</span>
            </span>
            <span className="text-[10px] text-mute block mt-1">Does not carry forward</span>
          </div>
          <span className="w-12 h-12 rounded-2xl bg-brand/10 text-brand grid place-items-center font-bold">
            CL
          </span>
        </div>

        <div className="p-5 rounded-3xl glass border border-line flex items-center justify-between">
          <div>
            <span className="text-xs text-mute font-bold block">Sick Leave (SL)</span>
            <span className="text-3xl font-black text-ink mt-1 block">
              {currentEmployee.leaves?.sl ?? 7}
              <span className="text-xs font-normal text-mute ml-1">/ 10</span>
            </span>
            <span className="text-[10px] text-mute block mt-1">Medical certificate for &gt; 2 days</span>
          </div>
          <span className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 grid place-items-center font-bold">
            SL
          </span>
        </div>

        <div className="p-5 rounded-3xl glass border border-line flex items-center justify-between">
          <div>
            <span className="text-xs text-mute font-bold block">Earned / Privilege (EL)</span>
            <span className="text-3xl font-black text-emerald-500 mt-1 block">
              {currentEmployee.leaves?.el ?? 12}
              <span className="text-xs font-normal text-mute ml-1">/ 18</span>
            </span>
            <span className="text-[10px] text-mute block mt-1">Encashable during final settlement</span>
          </div>
          <span className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 grid place-items-center font-bold">
            EL
          </span>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-line pb-3 mb-6 overflow-x-auto hide-sb text-xs font-bold">
        <button
          onClick={() => setActiveTab('apply')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'apply'
              ? 'bg-brand text-white shadow-md'
              : 'glass text-mute hover:text-ink'
          }`}
        >
          Apply for Leave
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'history'
              ? 'bg-brand text-white shadow-md'
              : 'glass text-mute hover:text-ink'
          }`}
        >
          My Leave History ({leaveRequests.filter(r => r.empId === currentEmployee.id).length})
        </button>
        <button
          onClick={() => setActiveTab('approvals')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
            activeTab === 'approvals'
              ? 'bg-brand text-white shadow-md'
              : 'glass text-mute hover:text-ink'
          }`}
        >
          <UserCheck size={14} />
          <span>Manager Approval Queue ({leaveRequests.filter(r => r.status === 'Pending').length})</span>
        </button>
      </div>

      {/* TAB 1: Apply For Leave Form */}
      {activeTab === 'apply' && (
        <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl max-w-2xl">
          <form onSubmit={handleApply} className="space-y-4 text-xs">
            <h3 className="text-base font-extrabold text-ink pb-2 border-b border-line flex items-center gap-2">
              <CalendarDays size={18} className="text-brand" />
              <span>Submit Leave Application</span>
            </h3>

            <div>
              <label className="font-bold text-ink block mb-1">Select Leave Type *</label>
              <select
                value={leaveType}
                onChange={e => setLeaveType(e.target.value)}
                className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-bold text-ink outline-none focus:border-brand"
              >
                <option value="Casual Leave">Casual Leave (CL)</option>
                <option value="Sick Leave">Sick Leave (SL)</option>
                <option value="Earned / Privilege Leave">Earned / Privilege Leave (EL)</option>
                <option value="Compensatory Off">Compensatory Off (CO)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="font-bold text-ink block mb-1">From Date *</label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={e => setFromDate(e.target.value)}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">To Date *</label>
                <input
                  type="date"
                  value={toDate}
                  onChange={e => setToDate(e.target.value)}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Total Days *</label>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={days}
                  onChange={e => setDays(e.target.value)}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-ink block mb-1">Reason for Absence *</label>
              <textarea
                rows="3"
                value={reason}
                onChange={e => setReason(e.target.value)}
                placeholder="Brief reason for your manager's review..."
                className="w-full bg-card px-3.5 py-2 rounded-xl border border-line font-medium outline-none focus:border-brand text-ink resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all flex items-center gap-2"
            >
              <Send size={15} />
              <span>Submit Leave Request</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: My Leave History */}
      {activeTab === 'history' && (
        <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
          <div className="overflow-x-auto hide-sb">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-line bg-brand/5 text-mute uppercase tracking-wider font-extrabold text-[11px]">
                  <th className="py-3.5 px-4">Request ID</th>
                  <th className="py-3.5 px-4">Leave Type</th>
                  <th className="py-3.5 px-4">From - To Dates</th>
                  <th className="py-3.5 px-4">Days</th>
                  <th className="py-3.5 px-4">Reason</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {leaveRequests.map(req => (
                  <tr key={req.id} className="hover:bg-brand/5 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-brand dark:text-mint">
                      {req.id}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-ink">
                      {req.type}
                    </td>
                    <td className="py-3.5 px-4 text-mute">
                      {req.from} to {req.to}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-ink">
                      {req.days} Day(s)
                    </td>
                    <td className="py-3.5 px-4 text-mute max-w-xs truncate">
                      {req.reason}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold ${getStatusBadge(req.status)}`}>
                        {req.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Manager Approval Queue */}
      {activeTab === 'approvals' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-brand/10 border border-brand/20 text-xs text-brand dark:text-mint flex items-center justify-between">
            <span>
              Role preview: <b>{currentRole}</b> can review, approve, or reject employee leave applications.
            </span>
          </div>

          <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
            <div className="overflow-x-auto hide-sb">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-line bg-brand/5 text-mute uppercase tracking-wider font-extrabold text-[11px]">
                    <th className="py-3.5 px-4">Employee</th>
                    <th className="py-3.5 px-4">Department</th>
                    <th className="py-3.5 px-4">Leave Details</th>
                    <th className="py-3.5 px-4">Reason</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Manager Decision</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line/60">
                  {leaveRequests.map(req => (
                    <tr key={req.id} className="hover:bg-brand/5 transition-colors">
                      <td className="py-3.5 px-4">
                        <span className="font-extrabold text-ink block">{req.name}</span>
                        <span className="text-[10px] text-mute font-mono">{req.empId}</span>
                      </td>
                      <td className="py-3.5 px-4 text-mute font-semibold">
                        {req.dept}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="font-bold text-ink block">{req.type}</span>
                        <span className="text-[10px] text-mute">{req.from} to {req.to} ({req.days}d)</span>
                      </td>
                      <td className="py-3.5 px-4 text-mute max-w-xs truncate">
                        {req.reason}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold ${getStatusBadge(req.status)}`}>
                          {req.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        {req.status === 'Pending' ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => updateLeaveStatus(req.id, 'Approved')}
                              className="px-3 py-1 rounded-xl bg-emerald-500 text-white font-bold text-xs shadow-sm hover:bg-emerald-600 transition-colors"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => updateLeaveStatus(req.id, 'Rejected')}
                              className="px-3 py-1 rounded-xl bg-rose-500 text-white font-bold text-xs shadow-sm hover:bg-rose-600 transition-colors"
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-mute font-semibold">Action recorded</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
