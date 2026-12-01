import { useState, useMemo } from 'react';
import { Layers, Calculator, UserCheck, ShieldCheck, CheckCircle2, RefreshCw } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function SalaryStructurePage() {
  const { employees, showToast } = usePayroll();
  const [selectedEmpId, setSelectedEmpId] = useState(employees[0]?.id || 'CF-EMP-1001');

  const selectedEmp = useMemo(() => {
    return employees.find(e => e.id === selectedEmpId) || employees[0];
  }, [employees, selectedEmpId]);

  // Editable configuration fields for the selected employee
  const [basic, setBasic] = useState(selectedEmp.salary?.basic || 100000);
  const [hra, setHra] = useState(selectedEmp.salary?.hra || 50000);
  const [special, setSpecial] = useState(selectedEmp.salary?.specialAllowance || 43400);
  const [conveyance, setConveyance] = useState(selectedEmp.salary?.conveyance || 1600);
  const [medical, setMedical] = useState(selectedEmp.salary?.medicalAllowance || 5000);

  // When selected employee changes, update local fields
  const handleSelectEmployee = (empId) => {
    setSelectedEmpId(empId);
    const emp = employees.find(e => e.id === empId);
    if (emp && emp.salary) {
      setBasic(emp.salary.basic || 50000);
      setHra(emp.salary.hra || 25000);
      setSpecial(emp.salary.specialAllowance || 20000);
      setConveyance(emp.salary.conveyance || 1600);
      setMedical(emp.salary.medicalAllowance || 5000);
    }
  };

  // Instant calculation preview
  const calc = useMemo(() => {
    const gross = Number(basic) + Number(hra) + Number(special) + Number(conveyance) + Number(medical);
    const pfEmployee = Math.round(Number(basic) * 0.12);
    const pfEmployer = Math.round(Number(basic) * 0.12);
    const isEsi = gross <= 21000;
    const esiEmployee = isEsi ? Math.round(gross * 0.0075) : 0;
    const esiEmployer = isEsi ? Math.round(gross * 0.0325) : 0;
    const pt = 200;
    const annual = gross * 12;
    const approxTds = Math.round((annual > 700000 ? (annual - 700000) * 0.15 : 0) / 12);
    const totalDeductions = pfEmployee + esiEmployee + pt + approxTds;
    const netSalary = Math.max(0, gross - totalDeductions);
    const totalCtc = gross + pfEmployer + esiEmployer;

    return {
      gross,
      pfEmployee,
      pfEmployer,
      esiEmployee,
      esiEmployer,
      pt,
      approxTds,
      totalDeductions,
      netSalary,
      totalCtc,
    };
  }, [basic, hra, special, conveyance, medical]);

  const handleSaveStructure = () => {
    showToast(`Salary structure updated for ${selectedEmp.name} (${selectedEmp.id}).`);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Compensation Engineering</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Salary Structure Management</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Configure granular earnings components, statutory employer liabilities, and examine live net in-hand previews.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Configuration Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="glass glass-strong rounded-3xl p-6 border border-brand/20 shadow-xl space-y-5">
            {/* Employee Selection */}
            <div>
              <label className="font-extrabold text-xs text-ink block mb-1">Select Employee Profile</label>
              <select
                value={selectedEmpId}
                onChange={e => handleSelectEmployee(e.target.value)}
                className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line text-xs font-bold text-ink outline-none focus:border-brand"
              >
                {employees.map(e => (
                  <option key={e.id} value={e.id}>
                    {e.name} ({e.id}) · {e.designation} - {e.department}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-4 pt-2">
              <span className="text-xs uppercase font-extrabold text-brand dark:text-mint tracking-wider block">
                Earnings Components (Monthly)
              </span>

              {/* Basic Salary */}
              <div>
                <div className="flex justify-between text-xs mb-1 font-bold">
                  <span>Basic Salary (40% - 50% of CTC)</span>
                  <span className="font-mono text-brand dark:text-mint">₹{Number(basic).toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="number"
                  value={basic}
                  onChange={e => setBasic(e.target.value)}
                  className="w-full bg-card px-3.5 py-2 rounded-xl border border-line text-xs font-semibold outline-none focus:border-brand text-ink"
                />
              </div>

              {/* HRA */}
              <div>
                <div className="flex justify-between text-xs mb-1 font-bold">
                  <span>House Rent Allowance (HRA) (50% of Basic)</span>
                  <span className="font-mono text-brand dark:text-mint">₹{Number(hra).toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="number"
                  value={hra}
                  onChange={e => setHra(e.target.value)}
                  className="w-full bg-card px-3.5 py-2 rounded-xl border border-line text-xs font-semibold outline-none focus:border-brand text-ink"
                />
              </div>

              {/* Special Allowance */}
              <div>
                <div className="flex justify-between text-xs mb-1 font-bold">
                  <span>Special Allowance</span>
                  <span className="font-mono text-brand dark:text-mint">₹{Number(special).toLocaleString('en-IN')}</span>
                </div>
                <input
                  type="number"
                  value={special}
                  onChange={e => setSpecial(e.target.value)}
                  className="w-full bg-card px-3.5 py-2 rounded-xl border border-line text-xs font-semibold outline-none focus:border-brand text-ink"
                />
              </div>

              {/* Conveyance & Medical */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-ink block mb-1">Conveyance Allowance</label>
                  <input
                    type="number"
                    value={conveyance}
                    onChange={e => setConveyance(e.target.value)}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line text-xs font-semibold outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-ink block mb-1">Medical Allowance</label>
                  <input
                    type="number"
                    value={medical}
                    onChange={e => setMedical(e.target.value)}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line text-xs font-semibold outline-none focus:border-brand"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleSaveStructure}
              className="w-full py-2.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md hover:bg-brand transition-colors"
            >
              Save Structure for {selectedEmp.name}
            </button>
          </div>
        </div>

        {/* Live Calculation Preview Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-brand/10 via-emerald-500/5 to-brand/10 border border-brand/30 text-xs space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <span className="font-bold text-mute uppercase tracking-wider text-[10.5px]">Live Preview Dossier</span>
              <span className="chip !bg-emerald-500/10 !text-emerald-500 text-[10px]">Instant Update</span>
            </div>

            <div className="space-y-2.5">
              <div className="flex justify-between py-1 border-b border-line/40">
                <span className="text-mute">Gross Monthly Earnings:</span>
                <span className="font-bold text-ink text-sm">₹{calc.gross.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 text-rose-500">
                <span>Employee PF (12% of Basic):</span>
                <span>-₹{calc.pfEmployee.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 text-rose-500">
                <span>Professional Tax (PT):</span>
                <span>-₹{calc.pt.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 text-rose-500">
                <span>Estimated Monthly TDS:</span>
                <span>-₹{calc.approxTds.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1.5 border-t border-line font-bold text-rose-600 dark:text-rose-400">
                <span>Total Monthly Deductions:</span>
                <span>-₹{calc.totalDeductions.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-emerald-500/40 shadow-md">
              <span className="text-[10.5px] uppercase font-extrabold text-mute tracking-wider block">
                Net Take-Home Monthly
              </span>
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight block mt-1">
                ₹{calc.netSalary.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="p-3.5 rounded-xl glass border border-line space-y-1">
              <span className="font-bold text-ink block">Employer Contribution Liability</span>
              <div className="flex justify-between text-mute">
                <span>Employer EPF (12% Match):</span>
                <span className="font-bold text-ink">₹{calc.pfEmployer.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-brand dark:text-mint font-bold pt-1 border-t border-line/40">
                <span>Annual Company CTC:</span>
                <span>₹{(calc.totalCtc * 12).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
