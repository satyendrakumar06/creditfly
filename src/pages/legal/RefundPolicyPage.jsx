import { Printer } from 'lucide-react';
import { LEGAL_COMPANY, REFUND_SECTIONS } from './legalContent';

export default function RefundPolicyPage() {
  return (
    <div className="w-full text-ink space-y-8">

      {/* Header */}
      <div className="pb-6 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Refund, Cancellation<br /><span className="grad-text">&amp; Chargeback Policy</span></h1>
          <p className="text-xs text-mute mt-1">
            Rules governing transaction chargebacks, failed payment reversals, and SaaS subscription cancellations.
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

      {/* Sections */}
      <div className="space-y-6">
        {REFUND_SECTIONS.map((sec, idx) => (
          <div key={idx} className="border-b border-line pb-5 space-y-2">
            <h3 className="text-base font-extrabold text-ink flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand" />
              <span>{sec.title}</span>
            </h3>
            <div className="text-xs sm:text-sm text-mute leading-relaxed whitespace-pre-line pl-4 border-l-2 border-line">
              {sec.content}
            </div>
          </div>
        ))}
      </div>

      {/* RBI TAT Box */}
      <div className="p-4 rounded-r-2xl bg-brand/5 border-l-4 border-brand text-xs space-y-1">
        <b className="text-ink block">Failed Transaction Turnaround Time (RBI Mandate):</b>
        <p className="text-mute leading-relaxed">
          In line with RBI circular DPSS.CO.PD No.629/02.01.014/2019-20, failed customer transactions are credited back to the source bank account within T + 5 calendar days. For any delayed reversal queries, contact <span className="font-bold text-ink">support@creditfly.in</span>.
        </p>
      </div>

    </div>
  );
}
