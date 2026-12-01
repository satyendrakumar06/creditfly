import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Mail, Phone, Building2, MapPin, FileText, ArrowRight, ShieldCheck, UserCheck } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function EmployeeProfilesPage() {
  const { employees, setActivePayslipEmp } = usePayroll();
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');

  const departments = useMemo(() => ['All', ...new Set(employees.map(e => e.department))], [employees]);

  const filtered = useMemo(() => {
    return employees.filter(e => {
      const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
        e.designation.toLowerCase().includes(search.toLowerCase()) ||
        e.id.toLowerCase().includes(search.toLowerCase());
      const matchDept = selectedDept === 'All' || e.department === selectedDept;
      return matchSearch && matchDept;
    });
  }, [employees, search, selectedDept]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Team Dossiers</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Employee Profiles Grid</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Visual personnel cards detailing current designations, reporting lines, contact channels, and payslips.
          </p>
        </div>
        <Link
          to="/payroll/employee-directory"
          className="px-4 py-2 rounded-2xl glass hover:border-brand font-bold text-xs self-start sm:self-auto"
        >
          Switch to Table View
        </Link>
      </div>

      {/* Toolbar */}
      <div className="glass rounded-2xl p-4 mb-6 border border-line flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
          <input
            type="text"
            placeholder="Search profiles..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-card border border-line text-xs font-semibold outline-none focus:border-brand text-ink"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs text-mute font-bold">Filter Dept:</span>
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

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(emp => (
          <div
            key={emp.id}
            className="glass glass-strong rounded-3xl p-6 border border-line hover:border-brand/40 transition-all hover:-translate-y-1 duration-300 flex flex-col justify-between shadow-lg"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand to-emerald-500 text-white font-black text-xl grid place-items-center shadow-md">
                  {emp.avatar || emp.name.slice(0, 2)}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-extrabold text-[10.5px]">
                  {emp.status}
                </span>
              </div>

              <h3 className="text-lg font-black text-ink">{emp.name}</h3>
              <p className="text-xs font-bold text-brand dark:text-mint mt-0.5">
                {emp.designation}
              </p>
              <p className="text-xs text-mute font-mono mt-0.5">{emp.id} · {emp.department}</p>

              <div className="mt-4 pt-4 border-t border-line/60 space-y-2 text-xs text-mute">
                <div className="flex items-center gap-2">
                  <Mail size={14} className="text-brand shrink-0" />
                  <span className="truncate">{emp.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-brand shrink-0" />
                  <span>{emp.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin size={14} className="text-brand shrink-0" />
                  <span>{emp.location || 'Bengaluru HQ'}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-line flex items-center justify-between text-xs">
              <div>
                <span className="text-[10px] text-mute uppercase font-bold block">Annual CTC</span>
                <span className="font-extrabold text-ink">₹{(emp.ctc || 0).toLocaleString('en-IN')}</span>
              </div>
              <button
                onClick={() => setActivePayslipEmp(emp)}
                className="px-3 py-1.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md shadow-brand/20 hover:bg-brand transition-colors"
              >
                View Payslip
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
