import { useState } from 'react';
import { Printer, ChevronRight, Search } from 'lucide-react';
import { LEGAL_COMPANY, PRIVACY_SECTIONS } from './legalContent';

export default function PrivacyPolicy() {
  const [search, setSearch] = useState('');

  const filtered = PRIVACY_SECTIONS.filter(s =>
    s.title.toLowerCase().includes(search.toLowerCase()) ||
    s.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full text-ink space-y-8">

      {/* Document Meta Header */}
      <div className="pb-6 border-b border-line">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="page-title">Privacy <span className="grad-text">Policy</span></h1>
            <p className="text-xs text-mute mt-1">
              Effective Date: {LEGAL_COMPANY.effectiveDate} · Last Revised: {LEGAL_COMPANY.lastUpdated}
            </p>
          </div>
          {/* <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl glass hover:border-brand font-bold text-xs self-start sm:self-auto text-mute hover:text-ink"
          >
            <Printer size={14} />
            <span>Print Policy</span>
          </button> */}
        </div>

        {/* Quick Search */}
        {/* <div className="mt-5 relative">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
          <input
            type="text"
            placeholder="Search within Privacy Policy sections..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-line text-xs font-semibold outline-none focus:border-brand text-ink"
          />
        </div> */}
      </div>

      {/* Table of Contents Quick Navigation */}
      {/* {!search && (
        <div className="p-4 rounded-2xl bg-card border border-line text-xs space-y-2">
          <span className="font-extrabold uppercase tracking-wider text-[11px] text-mute block">
            Table of Contents
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-mute">
            {PRIVACY_SECTIONS.map(sec => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="hover:text-brand hover:underline flex items-center gap-1.5 truncate"
              >
                <ChevronRight size={13} className="text-brand shrink-0" />
                <span className="truncate">{sec.title}</span>
              </a>
            ))}
          </div>
        </div>
      )} */}

      {/* Sections Content */}
      <div className="space-y-8">
        {filtered.map(sec => (
          <section key={sec.id} id={sec.id} className="scroll-mt-36 space-y-3">
            <h3 className="text-lg font-extrabold text-ink flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand" />
              <span>{sec.title}</span>
            </h3>
            <div className="text-xs sm:text-sm text-mute leading-relaxed whitespace-pre-line pl-4 border-l-2 border-line">
              {sec.content}
            </div>
          </section>
        ))}
      </div>

      {/* Bottom Legal Notice */}
      <div className="pt-6 border-t border-line text-xs text-mute flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <span className="font-bold text-ink block">{LEGAL_COMPANY.name}</span>
          <span className="text-[11px]">Questions? Contact {LEGAL_COMPANY.privacyEmail}</span>
        </div>
        <div className="text-right text-[11px]">
          CIN: {LEGAL_COMPANY.cin}
        </div>
      </div>

    </div>
  );
}
