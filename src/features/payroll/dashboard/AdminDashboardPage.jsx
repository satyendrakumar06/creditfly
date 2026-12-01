import { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Building2,
  Wallet,
  Layers,
  FileText,
  CalendarCheck,
  CalendarDays,
  Receipt,
  ShieldCheck,
  BarChart3,
  Settings,
  Search,
  Bell,
  HelpCircle,
  User,
  ArrowRight,
  Clock,
  TrendingUp,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Plus,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { usePayroll } from '../context/PayrollContext';
import { PAYROLL_TRENDS, RECENT_ATTENDANCE_LOGS } from '../data/payrollData';

export default function AdminDashboardPage() {
  const {
    employees,
    departments,
    leaveRequests,
    reimbursements,
    updateLeaveStatus,
    attendance,
    setActivePayslipEmp,
    showToast
  } = usePayroll();

  const [activeNav, setActiveNav] = useState('overview');
  const [search, setSearch] = useState('');
  const [selectedMonth, setSelectedMonth] = useState('November 2026');
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [notificationPosition, setNotificationPosition] = useState(null);
  const notificationAnchorRef = useRef(null);
  const notificationContainerRef = useRef(null);

  useLayoutEffect(() => {
    if (!notificationsOpen) return;

    const updatePosition = () => {
      const anchor = notificationAnchorRef.current?.getBoundingClientRect();
      const container = notificationContainerRef.current?.getBoundingClientRect();
      if (!anchor || !container) return;

      const width = Math.min(288, window.innerWidth - 32);
      const left = Math.max(16, Math.min(anchor.right - width, window.innerWidth - width - 16));
      setNotificationPosition({
        left: left - container.left,
        top: anchor.bottom - container.top + 8,
        width,
      });
    };

    const closeOnOutsideClick = (event) => {
      if (!notificationContainerRef.current?.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
      document.removeEventListener('pointerdown', closeOnOutsideClick);
    };
  }, [notificationsOpen]);

  // Active employees count
  const activeCount = employees.filter(e => e.status === 'Active').length;
  const pendingLeaves = leaveRequests.filter(r => r.status === 'Pending');
  const pendingClaims = reimbursements.filter(r => r.status === 'Pending');
  const totalPendingApprovals = pendingLeaves.length + pendingClaims.length;

  const NAV_ITEMS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, to: '/payroll/admin-dashboard' },
    { id: 'employees', label: 'Employees', icon: Users, to: '/payroll/employee-management' },
    { id: 'departments', label: 'Departments', icon: Building2, to: '/payroll/department-management' },
    { id: 'payroll', label: 'Payroll Processing', icon: Wallet, to: '/payroll/salary-processing' },
    { id: 'structures', label: 'Salary Structures', icon: Layers, to: '/payroll/salary-structure' },
    { id: 'payslips', label: 'Payslips', icon: FileText, to: '/payroll/payslip-management' },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck, to: '/payroll/attendance-management' },
    { id: 'leaves', label: 'Leave Management', icon: CalendarDays, to: '/payroll/leave-management' },
    { id: 'reimbursements', label: 'Reimbursements', icon: Receipt, to: '/payroll/reimbursement' },
    { id: 'tax', label: 'Tax & Compliance', icon: ShieldCheck, to: '/payroll/tax-management' },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3, to: '/payroll/payroll-reports' },
    { id: 'settings', label: 'Settings', icon: Settings, to: '/payroll/automated-payroll' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 text-ink">
      
      {/* TOP BAR */}
      <div className="relative z-30 glass glass-strong rounded-3xl p-4 mb-6 border border-brand/20 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
          <input
            type="text"
            placeholder="Global HR & payroll search..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-card border border-line text-xs font-semibold outline-none focus:border-brand text-ink"
          />
        </div>

        {/* Right Tools: Month, Notifications, Help, Admin Profile */}
        <div className="flex items-center gap-3 w-full md:w-auto justify-end">
          {/* Payroll Month Selector */}
          <div className="flex items-center gap-1.5 text-xs text-mute">
            <span className="font-bold text-ink">Cycle:</span>
            <select
              value={selectedMonth}
              onChange={e => setSelectedMonth(e.target.value)}
              className="bg-card px-3 py-1.5 rounded-xl border border-line text-xs font-bold text-brand dark:text-mint outline-none"
            >
              <option value="November 2026">November 2026</option>
              <option value="October 2026">October 2026</option>
              <option value="September 2026">September 2026</option>
            </select>
          </div>

          {/* Notifications */}
          <div className="relative" ref={notificationContainerRef}>
            <button
              ref={notificationAnchorRef}
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="w-9 h-9 rounded-xl glass hover:border-brand grid place-items-center relative"
              title="Notifications"
            >
              <Bell size={16} />
              <span className="w-2 h-2 rounded-full bg-rose-500 absolute top-2 right-2 ring-2 ring-card animate-pulse" />
            </button>

            {notificationsOpen && (
              <div
                className="absolute glass glass-strong rounded-2xl p-3 shadow-2xl border border-brand/30 z-50 text-xs"
                style={notificationPosition ?? { left: 0, top: 'calc(100% + 0.5rem)', width: 'min(18rem, calc(100vw - 2rem))' }}
              >
                <div className="font-bold pb-2 border-b border-line flex justify-between">
                  <span>Notifications (3 New)</span>
                  <span className="text-[10px] text-brand dark:text-mint font-extrabold cursor-pointer" onClick={() => setNotificationsOpen(false)}>Close</span>
                </div>
                <div className="divide-y divide-line/40 mt-1">
                  <div className="py-2">
                    <b className="text-ink block">Pending Leave Request</b>
                    <span className="text-mute text-[11px]">Arjun Dasgupta applied for 2 days Casual Leave.</span>
                  </div>
                  <div className="py-2">
                    <b className="text-ink block">Expense Claim Submitted</b>
                    <span className="text-mute text-[11px]">Priya Sharma filed broadband bill for ₹1,999.</span>
                  </div>
                  <div className="py-2">
                    <b className="text-ink block">EPF Filing Reminder</b>
                    <span className="text-mute text-[11px]">ECR Challan due by 15th of the month.</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Help Modal Trigger */}
          <button
            onClick={() => setHelpOpen(true)}
            className="w-9 h-9 rounded-xl glass hover:border-brand grid place-items-center"
            title="Help & Documentation"
          >
            <HelpCircle size={16} />
          </button>

          {/* Admin Profile */}
          <div className="flex items-center gap-2 pl-2 border-l border-line">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand to-emerald-500 text-white font-bold text-xs grid place-items-center shadow-sm">
              SA
            </span>
            <div className="hidden sm:block text-left text-xs">
              <span className="font-extrabold text-ink block leading-tight">Super Admin</span>
              <span className="text-[10.5px] text-mute">HR & Payroll Controller</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SIDEBAR NAVIGATION (3 cols) */}
        <aside className="lg:col-span-3">
          <div className="glass glass-strong rounded-3xl p-4 border border-line shadow-xl space-y-1">
            <div className="px-3 py-2 text-[10.5px] font-extrabold text-mute uppercase tracking-wider">
              HRMS Command Console
            </div>

            {NAV_ITEMS.map(item => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <Link
                  key={item.id}
                  to={item.to}
                  onClick={() => setActiveNav(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-brand text-white shadow-md shadow-brand/25'
                      : 'text-mute hover:text-ink hover:bg-brand/10'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </div>
                  {item.id === 'leaves' && pendingLeaves.length > 0 && (
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-amber-500 text-white'
                    }`}>
                      {pendingLeaves.length}
                    </span>
                  )}
                  {item.id === 'reimbursements' && pendingClaims.length > 0 && (
                    <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                      isActive ? 'bg-white/20 text-white' : 'bg-brand text-white'
                    }`}>
                      {pendingClaims.length}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </aside>

        {/* MAIN DASHBOARD CONTENT (9 cols) */}
        <main className="lg:col-span-9 space-y-6">
          
          {/* 6 OVERVIEW CARDS */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {/* 1. Total Employees */}
            <div className="p-4 rounded-2xl glass border border-line">
              <span className="text-[11px] text-mute font-bold block">Total Staff</span>
              <span className="text-2xl font-black text-ink mt-1 block">{employees.length}</span>
              <span className="text-[10px] text-emerald-500 font-bold mt-1 block">Full Roster</span>
            </div>

            {/* 2. Active Employees */}
            <div className="p-4 rounded-2xl glass border border-line">
              <span className="text-[11px] text-mute font-bold block">Active Staff</span>
              <span className="text-2xl font-black text-emerald-500 mt-1 block">{activeCount}</span>
              <span className="text-[10px] text-mute font-medium mt-1 block">On active duty</span>
            </div>

            {/* 3. Monthly Payroll */}
            <div className="p-4 rounded-2xl glass border border-line">
              <span className="text-[11px] text-mute font-bold block">Monthly Payroll</span>
              <span className="text-xl font-black text-brand dark:text-mint mt-1 block">₹84.6L</span>
              <span className="text-[10px] text-mute font-medium mt-1 block">Gross Nov 2026</span>
            </div>

            {/* 4. Processed Salaries */}
            <div className="p-4 rounded-2xl glass border border-line">
              <span className="text-[11px] text-mute font-bold block">Processed</span>
              <span className="text-2xl font-black text-ink mt-1 block">98.6%</span>
              <span className="text-[10px] text-emerald-500 font-bold mt-1 block">138 / 142 Ready</span>
            </div>

            {/* 5. Pending Approvals */}
            <div className="p-4 rounded-2xl glass border border-brand/30 bg-brand/5">
              <span className="text-[11px] text-brand dark:text-mint font-bold block">Pending</span>
              <span className="text-2xl font-black text-amber-500 mt-1 block">{totalPendingApprovals}</span>
              <span className="text-[10px] text-mute font-medium mt-1 block">Leaves & claims</span>
            </div>

            {/* 6. Attendance Rate */}
            <div className="p-4 rounded-2xl glass border border-line">
              <span className="text-[11px] text-mute font-bold block">Attendance</span>
              <span className="text-2xl font-black text-ink mt-1 block">{attendance.attendanceRate}</span>
              <span className="text-[10px] text-emerald-500 font-bold mt-1 block">136 Present today</span>
            </div>
          </div>

          {/* MAIN CHARTS ROW: Payroll Overview & Attendance Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Payroll Overview Chart (8 cols) */}
            <div className="lg:col-span-8 p-6 rounded-3xl glass glass-strong border border-brand/20 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-line mb-4">
                <div>
                  <h3 className="font-extrabold text-sm text-ink">Payroll Outlay Trajectory</h3>
                  <p className="text-[11px] text-mute">12-Month Gross vs Net Payout Trend</p>
                </div>
                <Link
                  to="/payroll/payroll-reports"
                  className="text-xs font-bold text-brand dark:text-mint hover:underline flex items-center gap-1"
                >
                  <span>Full Report</span>
                  <ChevronRight size={13} />
                </Link>
              </div>

              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={PAYROLL_TRENDS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="adminGrossGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#008E5E" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#008E5E" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                    <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                    <YAxis tick={{ fontSize: 10 }} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#07201B', borderRadius: '12px', border: '1px solid #008E5E', color: '#fff', fontSize: '11px' }}
                    />
                    <Area type="monotone" dataKey="gross" stroke="#008E5E" fill="url(#adminGrossGrad)" strokeWidth={2} name="Gross (₹L)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Live Attendance Overview (4 cols) */}
            <div className="lg:col-span-4 p-6 rounded-3xl glass border border-line shadow-xl flex flex-col justify-between">
              <div>
                <h3 className="font-extrabold text-sm text-ink mb-1">Today's Live Attendance</h3>
                <p className="text-[11px] text-mute mb-4">Biometric & GPS punch status</p>

                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between items-center p-2 rounded-xl glass border border-line">
                    <span className="flex items-center gap-1.5 text-mute">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      Present On-Time
                    </span>
                    <b className="text-ink">{attendance.onTime}</b>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-xl glass border border-line">
                    <span className="flex items-center gap-1.5 text-mute">
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                      Late Arrivals
                    </span>
                    <b className="text-amber-500">{attendance.late}</b>
                  </div>
                  <div className="flex justify-between items-center p-2 rounded-xl glass border border-line">
                    <span className="flex items-center gap-1.5 text-mute">
                      <span className="w-2 h-2 rounded-full bg-brand" />
                      Approved Leave
                    </span>
                    <b className="text-brand dark:text-mint">{attendance.onLeave}</b>
                  </div>
                </div>
              </div>

              <Link
                to="/payroll/attendance-management"
                className="mt-4 block text-center py-2 rounded-xl bg-brand/10 text-brand dark:text-mint font-bold text-xs hover:bg-brand/20 transition-colors"
              >
                View Attendance Hub →
              </Link>
            </div>

          </div>

          {/* LOWER SECTION: Pending Approvals & Upcoming Tasks */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Pending Leave Requests (7 cols) */}
            <div className="lg:col-span-7 p-6 rounded-3xl glass border border-line shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-line">
                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-amber-500" />
                  <h3 className="font-extrabold text-sm text-ink">Pending Leave Requests</h3>
                </div>
                <Link to="/payroll/leave-management" className="text-xs font-bold text-brand dark:text-mint hover:underline">
                  All Requests ({leaveRequests.length})
                </Link>
              </div>

              <div className="space-y-2.5 text-xs">
                {pendingLeaves.length === 0 ? (
                  <p className="text-mute py-4 text-center">No pending leave requests.</p>
                ) : (
                  pendingLeaves.slice(0, 3).map(req => (
                    <div key={req.id} className="p-3 rounded-2xl glass border border-line flex items-center justify-between">
                      <div>
                        <span className="font-extrabold text-ink block">{req.name} ({req.dept})</span>
                        <span className="text-[11px] text-mute">{req.type} · {req.from} to {req.to} ({req.days}d)</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => updateLeaveStatus(req.id, 'Approved')}
                          className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white font-bold text-[11px] hover:bg-emerald-600"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateLeaveStatus(req.id, 'Rejected')}
                          className="px-2.5 py-1 rounded-lg bg-rose-500 text-white font-bold text-[11px] hover:bg-rose-600"
                        >
                          Reject
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Upcoming Payroll Tasks (5 cols) */}
            <div className="lg:col-span-5 p-6 rounded-3xl glass border border-line shadow-xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-line">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-brand" />
                  <h3 className="font-extrabold text-sm text-ink">Upcoming Compliance Tasks</h3>
                </div>
              </div>

              <div className="space-y-2.5 text-xs">
                {[
                  { task: 'Lock Attendance Register', date: '26th Nov', due: 'In 10 days' },
                  { task: 'Approve Monthly Payroll Run', date: '28th Nov', due: 'In 12 days' },
                  { task: 'Disburse Salaries (Bank Dispatch)', date: '30th Nov', due: 'End of Month' },
                  { task: 'EPF ECR Challan Filing', date: '15th Dec', due: 'Monthly Mandate' },
                ].map((t, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl glass border border-line flex items-center justify-between">
                    <div>
                      <span className="font-bold text-ink block">{t.task}</span>
                      <span className="text-[10px] text-mute">{t.date}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-brand/10 text-brand dark:text-mint font-bold text-[10px]">
                      {t.due}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </main>
      </div>

      {/* Help Modal */}
      {helpOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-night/70 backdrop-blur-md">
          <div className="w-full max-w-md glass glass-strong rounded-3xl p-6 border border-brand/30 shadow-2xl text-ink space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 className="font-black text-base">Creditfly HRMS Help & Documentation</h3>
              <button onClick={() => setHelpOpen(false)} className="w-7 h-7 rounded-full glass grid place-items-center hover:text-rose-500">
                <XCircle size={16} />
              </button>
            </div>
            <p className="text-xs text-mute leading-relaxed">
              Creditfly Payroll & HRMS connects employee directories, attendance, salary processing, statutory compliance (EPF, ESI, PT, TDS), and employee self-service into one unified platform.
            </p>
            <div className="p-3 rounded-xl bg-brand/10 border border-brand/20 text-xs text-brand dark:text-mint">
              For administrative assistance, contact the HR Operations desk at <b>support@creditfly.in</b>.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
