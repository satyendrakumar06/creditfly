import { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Legend,
  AreaChart,
  Area
} from 'recharts';
import {
  BarChart3,
  Download,
  Calendar,
  Filter,
  TrendingUp,
  Users,
  Wallet,
  Receipt,
  ShieldCheck,
  FileSpreadsheet
} from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';
import {
  PAYROLL_TRENDS,
  DEPT_PAYROLL_DISTRIBUTION,
  ATTENDANCE_STATISTICS,
  SALARY_DISTRIBUTION
} from '../data/payrollData';

export default function PayrollReportsPage() {
  const { showToast, employees, departments } = usePayroll();
  const [selectedRange, setSelectedRange] = useState('Last 12 Months');
  const [selectedDept, setSelectedDept] = useState('All');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Financial Intelligence</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Payroll Reports & Analytics</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Real-time analytics on company-wide compensation trends, department cost allocations, and statutory tax outlays.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast('Exporting consolidated payroll report (Excel / CSV)...')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all self-start sm:self-auto"
          >
            <FileSpreadsheet size={15} />
            <span>Export Master Report</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="glass rounded-2xl p-4 mb-8 border border-line flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-bold text-ink">
            <Calendar size={14} className="text-brand" />
            <span>Time Range:</span>
            <select
              value={selectedRange}
              onChange={e => setSelectedRange(e.target.value)}
              className="bg-card px-3 py-1.5 rounded-xl border border-line outline-none focus:border-brand"
            >
              <option value="Last 12 Months">Last 12 Months (FY 2026)</option>
              <option value="Last Quarter">Last Quarter (Q2 2026)</option>
              <option value="Current Financial Year">Current FY 2026-27</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5 font-bold text-ink">
            <Filter size={14} className="text-brand" />
            <span>Department:</span>
            <select
              value={selectedDept}
              onChange={e => setSelectedDept(e.target.value)}
              className="bg-card px-3 py-1.5 rounded-xl border border-line outline-none focus:border-brand"
            >
              <option value="All">All Departments</option>
              {departments.map(d => (
                <option key={d.name} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>
        </div>

        <span className="text-mute">
          Data Currency: <b className="text-ink">November 2026 Live Register</b>
        </span>
      </div>

      {/* 4 Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="p-5 rounded-3xl glass border border-line flex flex-col justify-between">
          <div>
            <span className="text-xs text-mute font-bold block">Annual Payroll Run-Rate</span>
            <span className="text-2xl font-black text-ink mt-2 block">₹10.15 Cr</span>
          </div>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-2 flex items-center gap-1">
            <TrendingUp size={13} /> +12.4% YoY Expansion
          </span>
        </div>

        <div className="p-5 rounded-3xl glass border border-line flex flex-col justify-between">
          <div>
            <span className="text-xs text-mute font-bold block">Monthly Salary Outlay</span>
            <span className="text-2xl font-black text-brand dark:text-mint mt-2 block">₹84.6 Lakhs</span>
          </div>
          <span className="text-[11px] text-mute font-semibold mt-2">
            November 2026 Gross
          </span>
        </div>

        <div className="p-5 rounded-3xl glass border border-line flex flex-col justify-between">
          <div>
            <span className="text-xs text-mute font-bold block">Statutory Deductions Pool</span>
            <span className="text-2xl font-black text-rose-500 mt-2 block">₹14.86 Lakhs</span>
          </div>
          <span className="text-[11px] text-mute font-semibold mt-2">
            EPF, ESI, TDS, PT Total
          </span>
        </div>

        <div className="p-5 rounded-3xl glass border border-line flex flex-col justify-between">
          <div>
            <span className="text-xs text-mute font-bold block">Average Employee CTC</span>
            <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-2 block">₹18.4 Lakhs</span>
          </div>
          <span className="text-[11px] text-mute font-semibold mt-2">
            Across 142 Personnel
          </span>
        </div>
      </div>

      {/* Main Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
        
        {/* Monthly Payroll Trends (8 cols) */}
        <div className="lg:col-span-8 p-6 rounded-3xl glass glass-strong border border-brand/20 shadow-xl">
          <div className="flex items-center justify-between pb-4 border-b border-line mb-6">
            <div>
              <h3 className="font-extrabold text-base text-ink">Monthly Payroll Cost Trends (₹ Lakhs)</h3>
              <p className="text-xs text-mute">Gross Liability vs Net Take-Home Disbursed</p>
            </div>
            <span className="chip !bg-brand/10 !text-brand dark:!text-mint text-[10px]">
              12 Months Trajectory
            </span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PAYROLL_TRENDS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="grossGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#008E5E" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#008E5E" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="netGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#05B47B" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#05B47B" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#07201B', borderRadius: '12px', border: '1px solid #008E5E', color: '#fff', fontSize: '12px' }}
                />
                <Legend />
                <Area type="monotone" dataKey="gross" name="Gross (₹L)" stroke="#008E5E" fillOpacity={1} fill="url(#grossGrad)" strokeWidth={2.5} />
                <Area type="monotone" dataKey="net" name="Net Disbursed (₹L)" stroke="#05B47B" fillOpacity={1} fill="url(#netGrad)" strokeWidth={2.5} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Payroll Distribution (4 cols) */}
        <div className="lg:col-span-4 p-6 rounded-3xl glass glass-strong border border-brand/20 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-line mb-4">
              <h3 className="font-extrabold text-base text-ink">Department Budget Share</h3>
              <span className="text-xs text-mute font-bold">% Split</span>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={DEPT_PAYROLL_DISTRIBUTION}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={3}
                  >
                    {DEPT_PAYROLL_DISTRIBUTION.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(val) => `₹${val} Lakhs`}
                    contentStyle={{ backgroundColor: '#07201B', borderRadius: '12px', border: '1px solid #008E5E', color: '#fff', fontSize: '11px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 text-[11px]">
            {DEPT_PAYROLL_DISTRIBUTION.map(d => (
              <div key={d.name} className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-mute">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.fill }} />
                  {d.name}
                </span>
                <span className="font-bold text-ink">₹{d.value}L ({d.employees} staff)</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Secondary Analytics Row: Attendance & Salary Brackets */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Weekly Attendance Heatmap (6 cols) */}
        <div className="lg:col-span-6 p-6 rounded-3xl glass border border-line shadow-xl">
          <h3 className="font-extrabold text-base text-ink mb-1">Weekly Punctuality & Attendance Logs</h3>
          <p className="text-xs text-mute mb-5">On-time arrivals vs late marks this week</p>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ATTENDANCE_STATISTICS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.15} />
                <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#07201B', borderRadius: '12px', border: '1px solid #008E5E', color: '#fff', fontSize: '11px' }}
                />
                <Legend />
                <Bar dataKey="onTime" name="On Time" fill="#05B47B" radius={[6, 6, 0, 0]} />
                <Bar dataKey="late" name="Late Arrivals" fill="#F59E0B" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Salary Distribution Brackets (6 cols) */}
        <div className="lg:col-span-6 p-6 rounded-3xl glass border border-line shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-base text-ink mb-1">Compensation Tier Distribution</h3>
            <p className="text-xs text-mute mb-5">Workforce headcount across annual CTC salary brackets</p>

            <div className="space-y-3 text-xs">
              {SALARY_DISTRIBUTION.map(band => (
                <div key={band.band} className="space-y-1">
                  <div className="flex justify-between font-bold text-ink">
                    <span>{band.band}</span>
                    <span>{band.count} Employees ({band.percentage})</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-night/10 dark:bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand to-emerald-500 rounded-full"
                      style={{ width: band.percentage }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-line mt-6 flex justify-between items-center text-xs text-mute">
            <span>Median Company CTC: <b className="text-ink">₹16,00,000</b></span>
            <button
              onClick={() => showToast('Exporting compensation benchmarking metrics...')}
              className="font-bold text-brand dark:text-mint hover:underline"
            >
              Benchmarking Report →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
