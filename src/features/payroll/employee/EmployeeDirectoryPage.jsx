import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  Filter,
  Plus,
  ArrowUpDown,
  Eye,
  Edit,
  Mail,
  Phone,
  Building2,
  Calendar,
  X,
  FileText,
  ShieldCheck,
  CreditCard,
  User,
  HeartPulse,
  Download,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function EmployeeDirectoryPage() {
  const { employees, updateEmployee, setActivePayslipEmp, showToast } = usePayroll();
  
  // Filtering & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [sortField, setSortField] = useState('id');
  const [sortOrder, setSortOrder] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Drawer & Edit Modal state
  const [selectedEmp, setSelectedEmp] = useState(null);
  const [drawerTab, setDrawerTab] = useState('overview'); // overview, salary, documents, emergency
  const [editingEmp, setEditingEmp] = useState(null);

  const departments = useMemo(() => {
    return ['All', ...new Set(employees.map(e => e.department))];
  }, [employees]);

  const filteredEmployees = useMemo(() => {
    return employees
      .filter(emp => {
        const matchesSearch =
          emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
          emp.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDept = selectedDept === 'All' || emp.department === selectedDept;
        const matchesStatus = selectedStatus === 'All' || emp.status === selectedStatus;
        return matchesSearch && matchesDept && matchesStatus;
      })
      .sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];
        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();
        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
  }, [employees, searchTerm, selectedDept, selectedStatus, sortField, sortOrder]);

  const totalPages = Math.ceil(filteredEmployees.length / pageSize) || 1;
  const paginatedEmployees = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredEmployees.slice(start, start + pageSize);
  }, [filteredEmployees, currentPage, pageSize]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingEmp) return;
    updateEmployee(editingEmp.id, editingEmp);
    if (selectedEmp && selectedEmp.id === editingEmp.id) {
      setSelectedEmp(editingEmp);
    }
    setEditingEmp(null);
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
      case 'On Leave':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30';
      case 'Probation':
        return 'bg-brand/10 text-brand dark:text-mint border-brand/30';
      case 'Notice Period':
        return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30';
      default:
        return 'bg-gray-500/10 text-mute border-gray-500/30';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Human Capital Registry</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Employee Directory & Profiles</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Manage your organization's entire workforce, job roles, salary profiles, and employment documents.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/payroll/employee-onboarding"
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 active:scale-95 transition-all"
          >
            <Plus size={16} />
            <span>Add Employee</span>
          </Link>
        </div>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="glass rounded-2xl p-4 mb-6 border border-line flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
          <input
            type="text"
            placeholder="Search by name, ID, role or email..."
            value={searchTerm}
            onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-line text-xs font-semibold outline-none focus:border-brand text-ink placeholder:text-mute"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Department Filter */}
          <div className="flex items-center gap-1.5 text-xs text-mute">
            <Filter size={14} />
            <span>Dept:</span>
            <select
              value={selectedDept}
              onChange={e => { setSelectedDept(e.target.value); setCurrentPage(1); }}
              className="bg-card px-2.5 py-1.5 rounded-xl border border-line text-xs font-bold text-ink outline-none focus:border-brand"
            >
              {departments.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 text-xs text-mute">
            <span>Status:</span>
            <select
              value={selectedStatus}
              onChange={e => { setSelectedStatus(e.target.value); setCurrentPage(1); }}
              className="bg-card px-2.5 py-1.5 rounded-xl border border-line text-xs font-bold text-ink outline-none focus:border-brand"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="On Leave">On Leave</option>
              <option value="Probation">Probation</option>
              <option value="Notice Period">Notice Period</option>
            </select>
          </div>

          <span className="text-xs text-mute ml-auto md:ml-0 font-medium">
            Showing <b className="text-ink">{filteredEmployees.length}</b> staff
          </span>
        </div>
      </div>

      {/* Modern Data Table */}
      <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
        <div className="overflow-x-auto hide-sb">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-line bg-brand/5 text-mute uppercase tracking-wider font-extrabold text-[11px]">
                <th className="py-3.5 px-4 cursor-pointer hover:text-ink" onClick={() => handleSort('id')}>
                  <div className="flex items-center gap-1.5">
                    <span>Employee ID</span>
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="py-3.5 px-4 cursor-pointer hover:text-ink" onClick={() => handleSort('name')}>
                  <div className="flex items-center gap-1.5">
                    <span>Profile & Name</span>
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="py-3.5 px-4 cursor-pointer hover:text-ink" onClick={() => handleSort('department')}>
                  <div className="flex items-center gap-1.5">
                    <span>Department</span>
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="py-3.5 px-4">Designation</th>
                <th className="py-3.5 px-4 cursor-pointer hover:text-ink" onClick={() => handleSort('joiningDate')}>
                  <div className="flex items-center gap-1.5">
                    <span>Joining Date</span>
                    <ArrowUpDown size={12} />
                  </div>
                </th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {paginatedEmployees.length === 0 ? (
                <tr>
                  <td colSpan="7" className="py-12 text-center text-mute">
                    No employees matched the chosen criteria.
                  </td>
                </tr>
              ) : (
                paginatedEmployees.map(emp => (
                  <tr
                    key={emp.id}
                    className="hover:bg-brand/5 transition-colors group cursor-pointer"
                    onClick={() => setSelectedEmp(emp)}
                  >
                    <td className="py-3.5 px-4 font-mono font-bold text-brand dark:text-mint">
                      {emp.id}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand to-emerald-500 text-white font-bold text-xs grid place-items-center shrink-0 shadow-sm">
                          {emp.avatar || emp.name.slice(0, 2)}
                        </span>
                        <div>
                          <span className="font-extrabold text-ink block text-[13px] group-hover:text-brand dark:group-hover:text-mint transition-colors">
                            {emp.name}
                          </span>
                          <span className="text-[11px] text-mute">{emp.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-ink">
                      {emp.department}
                    </td>
                    <td className="py-3.5 px-4 text-mute">
                      {emp.designation}
                    </td>
                    <td className="py-3.5 px-4 text-mute">
                      {emp.joiningDate}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-extrabold ${getStatusBadge(emp.status)}`}>
                        {emp.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right" onClick={e => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedEmp(emp)}
                          className="w-7 h-7 rounded-lg glass hover:bg-brand/10 text-mute hover:text-brand grid place-items-center transition-colors"
                          title="View Details"
                        >
                          <Eye size={14} />
                        </button>
                        <button
                          onClick={() => setEditingEmp(emp)}
                          className="w-7 h-7 rounded-lg glass hover:bg-emerald-500/10 text-mute hover:text-emerald-600 grid place-items-center transition-colors"
                          title="Edit Profile"
                        >
                          <Edit size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 border-t border-line text-xs text-mute">
          <span>
            Page <b className="text-ink">{currentPage}</b> of <b className="text-ink">{totalPages}</b>
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded-xl glass disabled:opacity-40 disabled:pointer-events-none hover:border-brand font-bold"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setCurrentPage(p)}
                className={`w-7 h-7 rounded-xl font-bold transition-colors ${
                  currentPage === p
                    ? 'bg-brand text-white'
                    : 'glass hover:border-brand text-mute hover:text-ink'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded-xl glass disabled:opacity-40 disabled:pointer-events-none hover:border-brand font-bold"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* EMPLOYEE DETAIL DRAWER */}
      {selectedEmp && (
        <div className="fixed inset-0 z-[140] flex justify-end bg-night/60 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-xl h-full glass glass-strong p-6 sm:p-8 overflow-y-auto border-l border-brand/30 shadow-2xl flex flex-col justify-between text-ink">
            
            {/* Drawer Header */}
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-line mb-6">
                <span className="chip !bg-brand/10 !text-brand dark:!text-mint">
                  Employee Detail Dossier
                </span>
                <button
                  onClick={() => setSelectedEmp(null)}
                  className="w-8 h-8 rounded-full glass grid place-items-center hover:bg-rose-500/10 hover:text-rose-500"
                >
                  <X size={17} />
                </button>
              </div>

              {/* Profile Card Summary */}
              <div className="flex items-center gap-4 mb-6 p-4 rounded-2xl glass border border-line">
                <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand to-emerald-500 text-white font-black text-xl grid place-items-center shadow-md">
                  {selectedEmp.avatar || selectedEmp.name.slice(0, 2)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-black text-ink truncate">{selectedEmp.name}</h2>
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${getStatusBadge(selectedEmp.status)}`}>
                      {selectedEmp.status}
                    </span>
                  </div>
                  <p className="text-xs text-mute font-semibold mt-0.5">
                    {selectedEmp.designation} · {selectedEmp.department}
                  </p>
                  <p className="text-[11px] font-mono text-brand dark:text-mint mt-0.5">
                    {selectedEmp.id}
                  </p>
                </div>
              </div>

              {/* Drawer Navigation Tabs */}
              <div className="flex items-center gap-1.5 border-b border-line pb-2 mb-5 overflow-x-auto hide-sb text-xs">
                {[
                  ['overview', 'Overview'],
                  ['salary', 'Salary Structure'],
                  ['documents', 'Documents'],
                  ['emergency', 'Emergency Info'],
                ].map(([tab, label]) => (
                  <button
                    key={tab}
                    onClick={() => setDrawerTab(tab)}
                    className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-colors ${
                      drawerTab === tab
                        ? 'bg-brand text-white shadow-sm'
                        : 'text-mute hover:text-ink hover:bg-brand/10'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {/* Tab Contents */}
              {drawerTab === 'overview' && (
                <div className="space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl glass border border-line">
                    <div>
                      <span className="text-mute block">Official Email</span>
                      <span className="font-bold text-ink">{selectedEmp.email}</span>
                    </div>
                    <div>
                      <span className="text-mute block">Phone Number</span>
                      <span className="font-bold text-ink">{selectedEmp.phone}</span>
                    </div>
                    <div>
                      <span className="text-mute block">Date of Joining</span>
                      <span className="font-bold text-ink">{selectedEmp.joiningDate}</span>
                    </div>
                    <div>
                      <span className="text-mute block">Employment Type</span>
                      <span className="font-bold text-ink">{selectedEmp.type || 'Full-time'}</span>
                    </div>
                    <div>
                      <span className="text-mute block">Work Location</span>
                      <span className="font-bold text-ink">{selectedEmp.location || 'Bengaluru HQ'}</span>
                    </div>
                    <div>
                      <span className="text-mute block">Assigned Shift</span>
                      <span className="font-bold text-ink">{selectedEmp.shift || 'General Shift'}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl glass border border-line">
                    <span className="text-mute block font-bold mb-2">Leave Balances</span>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="p-2 rounded-xl bg-brand/10 text-brand dark:text-mint font-bold">
                        <div>CL: {selectedEmp.leaves?.cl ?? 6}</div>
                        <span className="text-[10px] text-mute font-normal">Casual</span>
                      </div>
                      <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold">
                        <div>SL: {selectedEmp.leaves?.sl ?? 7}</div>
                        <span className="text-[10px] text-mute font-normal">Sick</span>
                      </div>
                      <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">
                        <div>EL: {selectedEmp.leaves?.el ?? 12}</div>
                        <span className="text-[10px] text-mute font-normal">Earned</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {drawerTab === 'salary' && (
                <div className="space-y-4 text-xs">
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-brand/10 to-emerald-500/10 border border-brand/20 flex justify-between items-center">
                    <div>
                      <span className="text-mute uppercase tracking-wider block text-[10px] font-bold">Annual Fixed CTC</span>
                      <span className="text-2xl font-black text-ink">₹{(selectedEmp.ctc || 0).toLocaleString('en-IN')}</span>
                    </div>
                    <button
                      onClick={() => {
                        setActivePayslipEmp(selectedEmp);
                      }}
                      className="px-3 py-1.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md hover:bg-brand transition-colors"
                    >
                      View Live Payslip
                    </button>
                  </div>

                  <div className="p-4 rounded-2xl glass border border-line space-y-2">
                    <span className="font-bold text-ink block mb-1">Monthly Salary Breakdown</span>
                    <div className="flex justify-between py-1 border-b border-line/40">
                      <span className="text-mute">Basic Salary</span>
                      <span className="font-semibold">₹{(selectedEmp.salary?.basic || 0).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-line/40">
                      <span className="text-mute">House Rent Allowance (HRA)</span>
                      <span className="font-semibold">₹{(selectedEmp.salary?.hra || 0).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-line/40">
                      <span className="text-mute">Special Allowance</span>
                      <span className="font-semibold">₹{(selectedEmp.salary?.specialAllowance || 0).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-line/40 text-emerald-600 dark:text-emerald-400 font-bold">
                      <span>Gross Monthly</span>
                      <span>₹{(selectedEmp.salary?.gross || 0).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-line/40 text-rose-500">
                      <span>Total Deductions (PF, PT, TDS)</span>
                      <span>-₹{(selectedEmp.salary?.totalDeductions || 0).toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between pt-2 text-sm font-black text-brand dark:text-mint">
                      <span>Net In-Hand Salary</span>
                      <span>₹{(selectedEmp.salary?.netSalary || 0).toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl glass border border-line space-y-1">
                    <span className="font-bold text-ink block mb-1">Bank Account & Statutory Identifiers</span>
                    <p className="text-mute"><span className="font-semibold text-ink">Bank:</span> {selectedEmp.bank?.bankName}</p>
                    <p className="text-mute"><span className="font-semibold text-ink">Account:</span> {selectedEmp.bank?.accountNumber}</p>
                    <p className="text-mute"><span className="font-semibold text-ink">IFSC:</span> <span className="font-mono">{selectedEmp.bank?.ifsc}</span></p>
                    <p className="text-mute"><span className="font-semibold text-ink">PAN:</span> <span className="font-mono">{selectedEmp.bank?.pan}</span></p>
                    <p className="text-mute"><span className="font-semibold text-ink">UAN:</span> <span className="font-mono">{selectedEmp.bank?.uan}</span></p>
                  </div>
                </div>
              )}

              {drawerTab === 'documents' && (
                <div className="space-y-3 text-xs">
                  {(selectedEmp.documents || [
                    { name: 'Aadhaar Card', status: 'Verified', date: selectedEmp.joiningDate, size: '1.2 MB' },
                    { name: 'PAN Card', status: 'Verified', date: selectedEmp.joiningDate, size: '750 KB' },
                  ]).map((doc, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl glass border border-line flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-brand/10 text-brand dark:text-mint grid place-items-center">
                          <FileText size={16} />
                        </span>
                        <div>
                          <span className="font-bold text-ink block">{doc.name}</span>
                          <span className="text-[10px] text-mute">{doc.size} · Uploaded {doc.date}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">
                          {doc.status}
                        </span>
                        <button
                          onClick={() => showToast(`Downloading ${doc.name}...`)}
                          className="w-7 h-7 rounded-lg glass grid place-items-center hover:border-brand text-mute hover:text-ink"
                          title="Download Document"
                        >
                          <Download size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {drawerTab === 'emergency' && (
                <div className="space-y-4 text-xs">
                  <div className="p-4 rounded-2xl glass border border-line space-y-2">
                    <span className="font-bold text-ink block mb-2 flex items-center gap-1.5">
                      <HeartPulse size={15} className="text-rose-500" />
                      <span>Primary Emergency Contact</span>
                    </span>
                    <p className="text-mute">
                      <span className="font-semibold text-ink">Contact Person:</span> {selectedEmp.emergencyContact?.name || 'Rajesh Sharma'}
                    </p>
                    <p className="text-mute">
                      <span className="font-semibold text-ink">Relationship:</span> {selectedEmp.emergencyContact?.relation || 'Spouse'}
                    </p>
                    <p className="text-mute">
                      <span className="font-semibold text-ink">Contact Number:</span> {selectedEmp.emergencyContact?.phone || '+91 98765 00000'}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Drawer Footer Actions */}
            <div className="pt-4 border-t border-line mt-6 flex items-center justify-between">
              <button
                onClick={() => {
                  setEditingEmp(selectedEmp);
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass hover:border-brand text-xs font-bold"
              >
                <Edit size={14} />
                <span>Edit Profile</span>
              </button>
              <button
                onClick={() => {
                  setActivePayslipEmp(selectedEmp);
                }}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand text-white font-bold text-xs shadow-md shadow-brand/20"
              >
                <span>View Full Payslip</span>
              </button>
            </div>

          </div>
        </div>
      )}

      {/* EDIT EMPLOYEE MODAL */}
      {editingEmp && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-night/70 backdrop-blur-md">
          <form
            onSubmit={handleSaveEdit}
            className="w-full max-w-lg glass glass-strong rounded-3xl p-6 border border-brand/30 shadow-2xl text-ink space-y-4 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 className="font-black text-base">Edit Employee Profile ({editingEmp.id})</h3>
              <button
                type="button"
                onClick={() => setEditingEmp(null)}
                className="w-7 h-7 rounded-full glass grid place-items-center hover:text-rose-500"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Full Name</label>
                <input
                  type="text"
                  value={editingEmp.name}
                  onChange={e => setEditingEmp({ ...editingEmp, name: e.target.value })}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Department</label>
                  <input
                    type="text"
                    value={editingEmp.department}
                    onChange={e => setEditingEmp({ ...editingEmp, department: e.target.value })}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Designation</label>
                  <input
                    type="text"
                    value={editingEmp.designation}
                    onChange={e => setEditingEmp({ ...editingEmp, designation: e.target.value })}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Status</label>
                  <select
                    value={editingEmp.status}
                    onChange={e => setEditingEmp({ ...editingEmp, status: e.target.value })}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand"
                  >
                    <option value="Active">Active</option>
                    <option value="On Leave">On Leave</option>
                    <option value="Probation">Probation</option>
                    <option value="Notice Period">Notice Period</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold block mb-1">Phone</label>
                  <input
                    type="text"
                    value={editingEmp.phone}
                    onChange={e => setEditingEmp({ ...editingEmp, phone: e.target.value })}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1">Annual CTC (₹)</label>
                <input
                  type="number"
                  value={editingEmp.ctc}
                  onChange={e => setEditingEmp({ ...editingEmp, ctc: Number(e.target.value) })}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line font-semibold outline-none focus:border-brand"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-line flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingEmp(null)}
                className="px-4 py-2 rounded-xl glass text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-brand text-white text-xs font-bold shadow-md hover:bg-brand transition-colors"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
