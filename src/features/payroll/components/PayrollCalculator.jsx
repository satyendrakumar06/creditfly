import { useState, useMemo } from 'react';
import { Calculator, ArrowRight, RefreshCw, Info, ShieldCheck, Sparkles } from 'lucide-react';

export default function PayrollCalculator({ isModal = false, onClose }) {
  // Configurable inputs
  const [basic, setBasic] = useState(50000);
  const [hra, setHra] = useState(25000);
  const [allowances, setAllowances] = useState(20000);
  const [bonus, setBonus] = useState(5000);
  const [taxRegime, setTaxRegime] = useState('new'); // 'new' or 'old'
  const [voluntaryDeductions, setVoluntaryDeductions] = useState(0);

  // Calculations
  const calc = useMemo(() => {
    const gross = Number(basic) + Number(hra) + Number(allowances) + Number(bonus);
    
    // Statutory Deductions (Configurable Indian Payroll model)
    const pfEmployee = Math.round(Number(basic) * 0.12);
    const pfEmployer = Math.round(Number(basic) * 0.12);
    
    // ESI applies if gross <= 21,000
    const isEsiEligible = gross <= 21000;
    const esiEmployee = isEsiEligible ? Math.round(gross * 0.0075) : 0;
    const esiEmployer = isEsiEligible ? Math.round(gross * 0.0325) : 0;

    const professionalTax = 200;

    // Approximate Monthly TDS estimation based on regime
    const annualGross = gross * 12;
    let annualTds = 0;
    if (taxRegime === 'new') {
      // FY 2024-25 / 2025-26 New Tax Regime standard rebate up to 7L
      if (annualGross > 700000) {
        const taxable = Math.max(0, annualGross - 75000); // Standard deduction 75,000
        if (taxable <= 300000) annualTds = 0;
        else if (taxable <= 700000) annualTds = (taxable - 300000) * 0.05;
        else if (taxable <= 1000000) annualTds = 20000 + (taxable - 700000) * 0.10;
        else if (taxable <= 1200000) annualTds = 50000 + (taxable - 1000000) * 0.15;
        else if (taxable <= 1500000) annualTds = 80000 + (taxable - 1200000) * 0.20;
        else annualTds = 140000 + (taxable - 1500000) * 0.30;
        annualTds = annualTds * 1.04; // 4% Health & Education cess
      }
    } else {
      // Old Tax Regime with standard deduction & basic slabs
      const taxable = Math.max(0, annualGross - 50000);
      if (taxable > 500000) {
        if (taxable <= 500000) annualTds = (taxable - 250000) * 0.05;
        else if (taxable <= 1000000) annualTds = 12500 + (taxable - 500000) * 0.20;
        else annualTds = 112500 + (taxable - 1000000) * 0.30;
        annualTds = annualTds * 1.04;
      }
    }
    const monthlyTds = Math.round(annualTds / 12);

    const totalDeductions = pfEmployee + esiEmployee + professionalTax + monthlyTds + Number(voluntaryDeductions);
    const netSalary = Math.max(0, gross - totalDeductions);
    const employerContributions = pfEmployer + esiEmployer;
    const totalCtc = gross + employerContributions;

    return {
      gross,
      pfEmployee,
      pfEmployer,
      esiEmployee,
      esiEmployer,
      professionalTax,
      monthlyTds,
      totalDeductions,
      netSalary,
      employerContributions,
      totalCtc,
    };
  }, [basic, hra, allowances, bonus, taxRegime, voluntaryDeductions]);

  const resetDefaults = () => {
    setBasic(50000);
    setHra(25000);
    setAllowances(20000);
    setBonus(5000);
    setTaxRegime('new');
    setVoluntaryDeductions(0);
  };

  return (
    <div className={`glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl ${isModal ? 'max-w-3xl w-full' : ''}`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-line">
        <div className="flex items-center gap-3">
          <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand to-emerald-500 text-white grid place-items-center shadow-lg shadow-brand/20">
            <Calculator size={22} />
          </span>
          <div>
            <h3 className="text-xl font-extrabold tracking-tight">Interactive Salary & Tax Calculator</h3>
            <p className="text-xs text-mute">Instant calculation for Gross, Deductions, Net In-Hand & Employer CTC</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={resetDefaults}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass hover:border-brand text-xs font-semibold text-mute hover:text-ink transition-colors"
          >
            <RefreshCw size={13} /> Reset
          </button>
          {isModal && onClose && (
            <button onClick={onClose} className="btn-secondary !py-1.5 !px-3 text-xs">
              Close
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
        {/* Input Parameters (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs uppercase font-extrabold tracking-wider text-brand dark:text-mint">
              Salary Components (Monthly)
            </span>
            <div className="flex items-center gap-1 bg-night/5 dark:bg-white/5 p-1 rounded-xl text-xs">
              <button
                onClick={() => setTaxRegime('new')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${taxRegime === 'new' ? 'bg-brand text-white shadow-sm' : 'text-mute hover:text-ink'}`}
              >
                New Regime
              </button>
              <button
                onClick={() => setTaxRegime('old')}
                className={`px-2.5 py-1 rounded-lg font-bold transition-colors ${taxRegime === 'old' ? 'bg-brand text-white shadow-sm' : 'text-mute hover:text-ink'}`}
              >
                Old Regime
              </button>
            </div>
          </div>

          {/* Basic */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <label className="font-bold text-ink">Basic Salary (₹)</label>
              <span className="font-mono text-mute">₹{Number(basic).toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="10000"
              max="250000"
              step="1000"
              value={basic}
              onChange={e => setBasic(e.target.value)}
              className="w-full accent-brand"
            />
            <input
              type="number"
              value={basic}
              onChange={e => setBasic(e.target.value)}
              className="mt-1 w-full bg-card px-3 py-1.5 rounded-xl border border-line text-sm font-semibold outline-none focus:border-brand"
            />
          </div>

          {/* HRA */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <label className="font-bold text-ink">House Rent Allowance (HRA) (₹)</label>
              <span className="font-mono text-mute">₹{Number(hra).toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="0"
              max="150000"
              step="1000"
              value={hra}
              onChange={e => setHra(e.target.value)}
              className="w-full accent-brand"
            />
            <input
              type="number"
              value={hra}
              onChange={e => setHra(e.target.value)}
              className="mt-1 w-full bg-card px-3 py-1.5 rounded-xl border border-line text-sm font-semibold outline-none focus:border-brand"
            />
          </div>

          {/* Other Allowances */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-xs text-ink block mb-1">Special / Other Allowances</label>
              <input
                type="number"
                value={allowances}
                onChange={e => setAllowances(e.target.value)}
                className="w-full bg-card px-3 py-2 rounded-xl border border-line text-sm font-semibold outline-none focus:border-brand"
              />
            </div>
            <div>
              <label className="font-bold text-xs text-ink block mb-1">Monthly Bonus / Incentive</label>
              <input
                type="number"
                value={bonus}
                onChange={e => setBonus(e.target.value)}
                className="w-full bg-card px-3 py-2 rounded-xl border border-line text-sm font-semibold outline-none focus:border-brand"
              />
            </div>
          </div>

          {/* Voluntary Deductions */}
          <div>
            <label className="font-bold text-xs text-ink block mb-1">Other Voluntary Deductions (Advance/Loan EMI)</label>
            <input
              type="number"
              value={voluntaryDeductions}
              onChange={e => setVoluntaryDeductions(e.target.value)}
              placeholder="0"
              className="w-full bg-card px-3 py-2 rounded-xl border border-line text-sm font-semibold outline-none focus:border-brand"
            />
          </div>

          <div className="p-3 rounded-xl bg-brand/10 border border-brand/20 text-xs text-brand dark:text-mint flex items-start gap-2">
            <Info size={16} className="shrink-0 mt-0.5" />
            <span>Configurable rules apply: Standard PF at 12% of basic, Professional Tax at ₹200, and Tax slabs dynamically computed under the {taxRegime === 'new' ? 'New Tax Regime (Section 115BAC)' : 'Old Tax Regime'}.</span>
          </div>
        </div>

        {/* Calculated Results Summary Card (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-5 rounded-2xl bg-gradient-to-br from-brand/10 via-emerald-500/5 to-brand/10 border border-brand/30">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-line">
              <span className="text-xs uppercase font-extrabold tracking-wider text-mute">Monthly Summary</span>
              <span className="chip text-[10px] !bg-emerald-500/10 !text-emerald-600 dark:!text-emerald-400">Live Breakdown</span>
            </div>

            <div className="space-y-3 mt-4 text-xs">
              <div className="flex justify-between py-1">
                <span className="text-mute">Gross Monthly Salary</span>
                <span className="font-bold text-ink text-sm">₹{calc.gross.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 text-rose-500">
                <span>Employee PF (12%)</span>
                <span>-₹{calc.pfEmployee.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 text-rose-500">
                <span>Professional Tax (PT)</span>
                <span>-₹{calc.professionalTax.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between py-1 text-rose-500">
                <span>Estimated Monthly TDS</span>
                <span>-₹{calc.monthlyTds.toLocaleString('en-IN')}</span>
              </div>
              {calc.voluntaryDeductions > 0 && (
                <div className="flex justify-between py-1 text-rose-500">
                  <span>Other Deductions</span>
                  <span>-₹{Number(voluntaryDeductions).toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between py-1.5 border-t border-line font-bold text-rose-600 dark:text-rose-400">
                <span>Total Deductions</span>
                <span>-₹{calc.totalDeductions.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-line space-y-3">
            <div className="p-4 rounded-2xl bg-card border border-emerald-500/40 shadow-md">
              <span className="text-[11px] font-extrabold text-mute uppercase tracking-wider block">Net Take-Home Salary</span>
              <span className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight block mt-0.5">
                ₹{calc.netSalary.toLocaleString('en-IN')}
                <span className="text-xs font-normal text-mute ml-1">/ month</span>
              </span>
            </div>

            <div className="flex justify-between text-xs p-2.5 rounded-xl glass border border-line">
              <span className="text-mute">Employer EPF + ESI</span>
              <span className="font-bold text-ink">₹{calc.employerContributions.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between text-xs p-2.5 rounded-xl glass border border-line">
              <span className="text-mute">Annual CTC</span>
              <span className="font-extrabold text-brand dark:text-mint">
                ₹{(calc.totalCtc * 12).toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
