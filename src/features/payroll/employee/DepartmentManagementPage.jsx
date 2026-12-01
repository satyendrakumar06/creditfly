import { useState } from 'react';
import { Building2, Users, Wallet, Plus, Edit, X, CheckCircle2, ChevronRight } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function DepartmentManagementPage() {
  const { departments, employees, showToast } = usePayroll();
  const [modalOpen, setModalOpen] = useState(false);
  const [newDept, setNewDept] = useState({ name: '', code: '', head: '', budget: '₹15,00,000' });

  const handleAddDept = (e) => {
    e.preventDefault();
    if (!newDept.name || !newDept.code) return;
    showToast(`Department "${newDept.name}" created successfully!`);
    setModalOpen(false);
    setNewDept({ name: '', code: '', head: '', budget: '₹15,00,000' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Organizational Structure</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Department Management</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Oversee departmental headcount, operational budgets, department leads, and payroll cost centers.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all self-start sm:self-auto"
        >
          <Plus size={16} />
          <span>Add Department</span>
        </button>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map(dept => {
          // Calculate actual employees in this department from live list
          const deptEmployees = employees.filter(e => e.department === dept.name);
          const count = deptEmployees.length || dept.count;

          return (
            <div
              key={dept.id || dept.name}
              className="glass glass-strong rounded-3xl p-6 border border-line hover:border-brand/40 transition-all shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${dept.color || 'from-brand to-mint'} text-white font-black text-sm grid place-items-center shadow-md`}>
                    {dept.code}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-brand/10 text-brand dark:text-mint font-extrabold text-[10px]">
                    Cost Center: {dept.code}-2026
                  </span>
                </div>

                <h3 className="text-lg font-black text-ink">{dept.name}</h3>
                <p className="text-xs text-mute mt-1">
                  Department Head: <b className="text-ink">{dept.head}</b>
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl glass border border-line">
                    <span className="text-mute block text-[10.5px]">Headcount</span>
                    <span className="text-base font-black text-ink mt-0.5 block flex items-center gap-1.5">
                      <Users size={14} className="text-brand" />
                      {count} Staff
                    </span>
                  </div>
                  <div className="p-3 rounded-xl glass border border-line">
                    <span className="text-mute block text-[10.5px]">Monthly Budget</span>
                    <span className="text-base font-black text-emerald-600 dark:text-emerald-400 mt-0.5 block flex items-center gap-1.5">
                      <Wallet size={14} />
                      {dept.budget}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-line flex items-center justify-between text-xs">
                <span className="text-mute font-semibold">Active Cost Center</span>
                <button
                  onClick={() => showToast(`Opening department view for ${dept.name}...`)}
                  className="font-bold text-brand dark:text-mint hover:underline flex items-center gap-1"
                >
                  <span>Department Roster</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Department Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-night/70 backdrop-blur-md">
          <form
            onSubmit={handleAddDept}
            className="w-full max-w-md glass glass-strong rounded-3xl p-6 border border-brand/30 shadow-2xl text-ink space-y-4"
          >
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <h3 className="font-black text-base">Add New Department</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="w-7 h-7 rounded-full glass grid place-items-center hover:text-rose-500"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold block mb-1">Department Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Legal & Compliance"
                  value={newDept.name}
                  onChange={e => setNewDept({ ...newDept, name: e.target.value })}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line outline-none focus:border-brand font-semibold"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">Department Code *</label>
                  <input
                    type="text"
                    placeholder="e.g. LEG"
                    value={newDept.code}
                    onChange={e => setNewDept({ ...newDept, code: e.target.value.toUpperCase() })}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line outline-none focus:border-brand font-mono font-bold"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">Monthly Budget</label>
                  <input
                    type="text"
                    value={newDept.budget}
                    onChange={e => setNewDept({ ...newDept, budget: e.target.value })}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1">Department Head / Lead</label>
                <input
                  type="text"
                  placeholder="e.g. Neha Singhal"
                  value={newDept.head}
                  onChange={e => setNewDept({ ...newDept, head: e.target.value })}
                  className="w-full bg-card px-3 py-2 rounded-xl border border-line outline-none focus:border-brand"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-line flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-xl glass text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-brand text-white text-xs font-bold shadow-md hover:bg-brand transition-colors"
              >
                Create Department
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
