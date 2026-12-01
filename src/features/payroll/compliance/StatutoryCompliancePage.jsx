import { useState } from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, FileText, Download, Building2 } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

const ACTS = [
  { act: 'Payment of Wages Act, 1936', status: 'Compliant', desc: 'Timely disbursement of wages on or before the 7th/10th day following wage period.' },
  { act: 'Minimum Wages Act, 1948', status: 'Compliant', desc: 'All employee basic + DA compensation exceeds scheduled state minimum wage rates.' },
  { act: 'Employees Provident Funds Act, 1952', status: 'Compliant', desc: '12% EPF + matching contribution with digital ECR filing before the 15th of each month.' },
  { act: 'Employees State Insurance Act, 1948', status: 'Compliant', desc: '0.75% / 3.25% contributions for covered employees under statutory wage threshold.' },
  { act: 'Payment of Gratuity Act, 1972', status: 'Compliant', desc: '15 days basic salary per completed year of service provisioned on actuarial basis.' },
  { act: 'Maternity Benefit (Amendment) Act, 2017', status: 'Compliant', desc: '26 weeks paid maternity leave with full wages and creche facility compliance.' },
  { act: 'Professional Tax (PT Karnataka & MH)', status: 'Compliant', desc: 'Monthly professional tax collected and state challans deposited before 20th.' },
  { act: 'Labour Welfare Fund (LWF)', status: 'Compliant', desc: 'Half-yearly employer & employee LWF contributions remitted to state board.' },
];

export default function StatutoryCompliancePage() {
  const { showToast } = usePayroll();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Statutory Governance</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Labor Law & Statutory Audit Checklist</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Complete compliance registry across Indian federal labor enactments, social security mandates, and state tax rules.
          </p>
        </div>
        <button
          onClick={() => showToast('Generating statutory audit dossier (PDF)...')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all self-start sm:self-auto"
        >
          <Download size={15} />
          <span>Export Audit Readiness Pack</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ACTS.map(item => (
          <div key={item.act} className="glass glass-strong rounded-3xl p-5 border border-line flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="font-extrabold text-ink text-sm">{item.act}</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 font-extrabold text-[10px] flex items-center gap-1">
                  <CheckCircle2 size={11} /> {item.status}
                </span>
              </div>
              <p className="text-xs text-mute leading-relaxed">{item.desc}</p>
            </div>
            <div className="mt-4 pt-3 border-t border-line/60 flex items-center justify-between text-[11px]">
              <span className="text-mute">Verified by Legal & HR</span>
              <button
                onClick={() => showToast(`Viewing compliance certificates for ${item.act}...`)}
                className="font-bold text-brand dark:text-mint hover:underline"
              >
                View Evidence
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
