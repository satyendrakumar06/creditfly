import { ShieldCheck, Mail, Phone, MapPin, Printer, Clock } from 'lucide-react';
import { LEGAL_COMPANY, GRIEVANCE_SECTIONS } from './legalContent';

export default function GrievancePage() {
  const g = LEGAL_COMPANY.grievanceOfficer;

  return (
    <div className="w-full text-ink space-y-8">

      {/* Header */}
      <div className="pb-6 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Grievance<br /><span className="grad-text">Redressal Mechanism</span></h1>
          <p className="text-xs text-mute mt-1">
            Structured escalation tiers and dedicated Nodal Grievance Officer particulars.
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

      {/* Nodal Officer Dossier Card */}
      <div className="p-5 rounded-2xl bg-brand/5 border border-line space-y-4">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-brand text-white grid place-items-center shadow-lg">
            <ShieldCheck size={24} />
          </span>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand block">
              Designated Regulatory Authority
            </span>
            <h3 className="text-lg font-black text-ink">{g.name}</h3>
            <p className="text-xs text-mute font-medium">{g.designation}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-line/60">
          <div className="p-3 rounded-xl glass border border-line flex items-center gap-2.5">
            <Mail size={16} className="text-brand shrink-0" />
            <div>
              <span className="text-mute block text-[10px]">Email Address</span>
              <a href={`mailto:${g.email}`} className="font-bold text-ink hover:underline">{g.email}</a>
            </div>
          </div>

          <div className="p-3 rounded-xl glass border border-line flex items-center gap-2.5">
            <Phone size={16} className="text-brand shrink-0" />
            <div>
              <span className="text-mute block text-[10px]">Helpline Phone</span>
              <span className="font-bold text-ink">{g.phone}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl glass border border-line flex items-center gap-2.5 sm:col-span-2">
            <Clock size={16} className="text-brand shrink-0" />
            <div>
              <span className="text-mute block text-[10px]">Working Hours</span>
              <span className="font-bold text-ink">{g.workingHours}</span>
            </div>
          </div>

          <div className="p-3 rounded-xl glass border border-line flex items-start gap-2.5 sm:col-span-2">
            <MapPin size={16} className="text-brand shrink-0 mt-0.5" />
            <div>
              <span className="text-mute block text-[10px]">Office Address</span>
              <span className="font-semibold text-ink leading-relaxed">{g.address}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Tier Escalation Framework Content */}
      <div className="space-y-6">
        {GRIEVANCE_SECTIONS.map((sec, idx) => (
          <div key={idx} className="space-y-2">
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

    </div>
  );
}
