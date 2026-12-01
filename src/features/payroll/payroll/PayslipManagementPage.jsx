import { useState, useMemo } from 'react';
import {
  FileText,
  Search,
  Filter,
  Download,
  Printer,
  Eye,
  CheckCircle2,
  Calendar,
  Building2,
  Layers,
  ArrowUpDown
} from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function PayslipManagementPage() {
  const { employees, setActivePayslipEmp, setActivePayslipMonth, showToast } = usePayroll();
  const [selectedMonth, setSelectedMonth] = useState('October 2026');
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');

  const months = ['November 2026', 'October 2026', 'September 2026', 'August 2026', 'July 2026'];
  const departments = useMemo(() => ['All', ...new Set(employees.map(e => e.department))], [employees]);

  const filtered = useMemo(() => {
    return employees.filter(e => {
      const matchSearch =
        e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.id.toLowerCase().includes(search.toLowerCase()) ||
        e.designation.toLowerCase().includes(search.toLowerCase());
      const matchDept = selectedDept === 'All' || e.department === selectedDept;
      return matchSearch && matchDept;
    });
  }, [employees, search, selectedDept]);

  const handleOpenPayslip = (emp) => {
    setActivePayslipMonth(selectedMonth);
    setActivePayslipEmp(emp);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Monthly Compensation Ledger</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Payslip Generation & Archive</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Browse verified monthly payslips, inspect statutory deductions, and generate printable PDF documents for all staff.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => showToast(`Bulk downloading all payslips for ${selectedMonth}...`)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all"
          >
            <Download size={15} />
            <span>Bulk Download Month</span>
          </button>
        </div>
      </div>

      {/* Filter & Month Selector Toolbar */}
      <div className="glass rounded-2xl p-4 mb-6 border border-line flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Month Selector */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <Calendar size={16} className="text-brand" />
          <span className="text-xs font-bold text-ink">Salary Month:</span>
          <select
            value={selectedMonth}
            onChange={e => setSelectedMonth(e.target.value)}
            className="bg-card px-3 py-1.5 rounded-xl border border-line text-xs font-bold text-brand dark:text-mint outline-none focus:border-brand"
          >
            {months.map(m => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
          <input
            type="text"
            placeholder="Search by name, ID or role..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-card border border-line text-xs font-semibold outline-none focus:border-brand text-ink"
          />
        </div>

        {/* Dept Filter */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <span className="text-xs text-mute font-bold">Dept:</span>
          <select
            value={selectedDept}
            onChange={e => setSelectedDept(e.target.value)}
            className="bg-card px-3 py-1.5 rounded-xl border border-line text-xs font-bold text-ink outline-none focus:border-brand"
          >
            {departments.map(d => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Payslips Table */}
      <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
        <div className="overflow-x-auto hide-sb">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-line bg-brand/5 text-mute uppercase tracking-wider font-extrabold text-[11px]">
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Pay Period</th>
                <th className="py-3.5 px-4">Gross Earnings</th>
                <th className="py-3.5 px-4">Total Deductions</th>
                <th className="py-3.5 px-4">Net Salary Paid</th>
                <th className="py-3.5 px-4">Disbursement Mode</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {filtered.map(emp => (
                <tr
                  key={emp.id}
                  onClick={() => handleOpenPayslip(emp)}
                  className="hover:bg-brand/5 transition-colors cursor-pointer group"
                >
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand to-emerald-500 text-white font-bold text-xs grid place-items-center shadow-sm">
                        {emp.avatar || emp.name.slice(0, 2)}
                      </span>
                      <div>
                        <span className="font-extrabold text-ink block text-[13px] group-hover:text-brand dark:group-hover:text-mint transition-colors">
                          {emp.name}
                        </span>
                        <span className="text-[10px] text-mute font-mono">{emp.id} · {emp.department}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-ink">
                    {selectedMonth}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-ink">
                    ₹{(emp.salary?.gross || 0).toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-rose-500">
                    -₹{(emp.salary?.totalDeductions || 0).toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4 font-extrabold text-emerald-600 dark:text-emerald-400">
                    ₹{(emp.salary?.netSalary || 0).toLocaleString('en-IN')}
                  </td>
                  <td className="py-3.5 px-4 text-mute">
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink">
                      <CheckCircle2 size={12} className="text-emerald-500" />
                      Direct Bank Transfer
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right" onClick={e => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => handleOpenPayslip(emp)}
                        className="px-3 py-1 rounded-xl glass hover:border-brand text-brand dark:text-mint font-bold text-xs flex items-center gap-1"
                      >
                        <Eye size={13} />
                        <span>View</span>
                      </button>
                      <button
                        onClick={() => showToast(`Printing payslip for ${emp.name}...`)}
                        className="w-7 h-7 rounded-lg glass hover:border-brand text-mute hover:text-ink grid place-items-center"
                        title="Print"
                      >
                        <Printer size={13} />
                      </button>
                    </div>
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
