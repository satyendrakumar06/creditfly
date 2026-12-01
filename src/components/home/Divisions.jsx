import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES, soon } from '../../data';
import { Section } from '../ui';

// ───────────── DIVISIONS (mobile/tablet = boxless timeline, desktop = spine) ─────────────
export function Divisions() {
  return <Section id="divisions" eyebrow="Our divisions" title="Everything Finance. One Powerful Platform." sub="Three essential financial solutions. One seamless experience.">
    {/* mobile + tablet: boxless vertical timeline (koi card nahi) */}
    <div data-stagger className="lg:hidden relative">
      <div aria-hidden="true" className="absolute left-5 md:left-6 top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-brand/40 to-transparent" />
      {SERVICES.map((s, i) => <div key={s.key} className="relative pl-16 md:pl-20 py-7 md:py-9 border-t border-line/50 first:border-t-0">
        {/* numbered outline (peeche halka) */}
        <span aria-hidden="true" className="absolute right-0 top-4 select-none text-[84px] md:text-[110px] leading-none font-extrabold text-transparent" style={{ WebkitTextStroke: '1.5px rgba(120,135,150,.22)' }}>{String(i + 1).padStart(2, '0')}</span>
        {/* spine par icon node */}
        <span className={`absolute left-0 top-7 md:top-9 w-10 h-10 md:w-12 md:h-12 rounded-full grid place-items-center text-white bg-gradient-to-br ${s.g} ring-4 ring-card shadow-lg shadow-black/10`}><s.icon size={18} strokeWidth={1.8} /></span>

        <div className="relative">
          <span className={`inline-block text-[11px] font-bold uppercase tracking-[.18em] ${s.txt}`}>{s.tag}</span>
          <h3 className="mt-1 text-2xl md:text-3xl font-extrabold tracking-tight">{s.name}</h3>
          <p className="mt-2 text-sm md:text-base text-mute leading-relaxed max-w-md">{s.desc}</p>
          <ul className="mt-4 grid gap-2 text-sm font-semibold">{s.features.map(f => <li key={f} className="flex items-center gap-2"><Check size={14} strokeWidth={3} className={`shrink-0 ${s.txt}`} />{f}</li>)}</ul>
          <Link to={soon(s.slug)} className={`group mt-5 inline-flex items-center gap-2 font-extrabold ${s.txt}`}>
            <span className="relative">{s.cta}<span aria-hidden="true" className="absolute left-0 -bottom-1 h-[2px] w-full bg-current opacity-40" /></span>
            <ArrowRight size={18} className="transition-transform duration-300 group-active:translate-x-1.5" />
          </Link>
        </div>
      </div>)}
    </div>

    {/* desktop: beech me vertical spine + numbered nodes, dono taraf alternate text / visual (koi box nahi) */}
    <div className="hidden lg:block relative">
      <div aria-hidden="true" className="absolute left-1/2 top-4 bottom-4 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-brand/40 to-transparent" />
      {SERVICES.map((s, i) => {
        const flip = i % 2 === 1;
        return <div key={s.key} data-r className="relative grid grid-cols-2 gap-x-28 items-center py-10 xl:py-12">
          {/* spine par numbered node */}
          <span className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-12 h-12 rounded-full grid place-items-center text-sm font-extrabold text-white bg-gradient-to-br ${s.g} ring-8 ring-card shadow-lg shadow-black/10`}>{String(i + 1).padStart(2, '0')}</span>

          {/* text */}
          <div className={`${flip ? 'order-2 text-left' : 'text-right'}`}>
            <span className={`inline-block text-xs font-bold uppercase tracking-[.2em] ${s.txt}`}>{s.tag}</span>
            <h3 className="mt-2 text-4xl xl:text-5xl font-extrabold tracking-tight">{s.name}</h3>
            <p className={`mt-3 text-lg text-mute leading-relaxed max-w-md ${flip ? '' : 'ml-auto'}`}>{s.desc}</p>
            <ul className={`mt-5 flex flex-wrap gap-2 ${flip ? '' : 'justify-end'}`}>{s.features.map(f => <li key={f} className="inline-flex items-center gap-1.5 rounded-full border border-line/80 px-3 py-1.5 text-[13px] font-semibold"><Check size={13} strokeWidth={3} className={s.txt} />{f}</li>)}</ul>
            <Link to={soon(s.slug)} className={`group mt-6 inline-flex items-center gap-2 font-extrabold ${s.txt}`}>
              <span className="relative">{s.cta}<span aria-hidden="true" className="absolute left-0 -bottom-1 h-[2px] w-full origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" /></span>
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1.5" />
            </Link>
          </div>

          {/* visual: bade outline number + orbit rings + gradient icon */}
          <div className={`relative h-[280px] grid place-items-center ${flip ? 'order-1' : ''}`}>
            <div aria-hidden="true" className={`absolute w-72 h-72 rounded-full blur-3xl opacity-60 ${s.blob}`} />
            <span aria-hidden="true" className="absolute select-none text-[230px] leading-none font-extrabold text-transparent" style={{ WebkitTextStroke: '1.5px rgba(120,135,150,.28)' }}>{String(i + 1).padStart(2, '0')}</span>
            <span aria-hidden="true" className="absolute w-60 h-60 rounded-full border border-brand/25" style={{ animation: 'orbit 20s linear infinite' }}><span className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-brand shadow-lg shadow-brand/50" /></span>
            <span aria-hidden="true" className="absolute w-44 h-44 rounded-full border border-dashed border-line" style={{ animation: 'orbit 30s linear infinite reverse' }}><span className="absolute top-1/2 -right-1.5 w-3 h-3 rounded-full bg-brand" /></span>
            <span data-float className={`relative w-28 h-28 rounded-[34px] grid place-items-center text-white bg-gradient-to-br ${s.g} shadow-2xl shadow-black/20`}><s.icon size={46} strokeWidth={1.6} /></span>
          </div>
        </div>
      })}
    </div>
  </Section>
}
