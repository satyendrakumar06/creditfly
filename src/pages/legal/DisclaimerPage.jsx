import { AlertCircle, ShieldCheck, Printer } from 'lucide-react';
import { LEGAL_COMPANY, DISCLAIMER_SECTIONS } from './legalContent';

export default function DisclaimerPage() {
  return (
    <div className="w-full text-ink space-y-8">

      {/* Header */}
      <div className="pb-6 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Disclaimers <span className="grad-text">&amp; Disclosures</span></h1>
          <p className="text-xs text-mute mt-1">
            Official non-banking, lending facilitation, payment aggregation, and demo environment declarations.
          </p>
        </div>
        {/* <button
          onClick={() => window.print()}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass hover:border-brand font-bold text-xs self-start sm:self-auto text-mute hover:text-ink"
        >
          <Printer size={14} />
          <span>Print</span>
        </button> */}
      </div>

      {/* Disclaimers List */}
      <div className="space-y-6">
        {DISCLAIMER_SECTIONS.map((sec, idx) => (
          <div key={idx} className="border-b border-line pb-5 space-y-2">
            <h3 className="text-base font-extrabold text-ink flex items-center gap-2">
              <AlertCircle size={17} className="text-amber-500 shrink-0" />
              <span>{sec.title}</span>
            </h3>
            <p className="text-xs sm:text-sm text-mute leading-relaxed pl-6">
              {sec.content}
            </p>
          </div>
        ))}
      </div>

      {/* Corporate Certification */}
      <div className="p-4 rounded-r-2xl bg-brand/5 border-l-4 border-brand flex items-start gap-3 text-xs">
        <ShieldCheck size={20} className="text-brand shrink-0 mt-0.5" />
        <div>
          <b className="text-ink block">Transparent Fintech Architecture</b>
          <p className="text-mute mt-0.5 leading-relaxed">
            Creditfly Technologies Private Limited is compliant with all regulatory guidelines issued by the Reserve Bank of India, Ministry of Corporate Affairs, and Ministry of Electronics and Information Technology.
          </p>
        </div>
      </div>

    </div>
  );
}
