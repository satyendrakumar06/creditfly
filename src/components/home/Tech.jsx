import { SERVICES, TECH } from '../../data';
import { IconBox, Section, Mark } from '../ui';
import { Deco3D } from './Deco3D';

export function Tech() {
  return <Section id="technology" eyebrow="Technology & innovation" title="Engineered for the Way Finance Is Heading" className="bg-card/30"><div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
    <div data-stagger className="grid sm:grid-cols-2 gap-4">{TECH.map(([t, d, I], i) => <div key={t} className="glass lift group rounded-3xl p-5"><IconBox icon={I} tone={['from-brand to-mint', 'from-brand to-mint', 'from-brand to-mint', 'from-amber-400 to-orange-500'][i]} /><h3 className="mt-4 font-extrabold text-lg">{t}</h3><p className="mt-1 text-sm text-mute leading-relaxed">{d}</p></div>)}</div>
    <div data-r className="relative glass rounded-[32px] aspect-[4/3] sm:aspect-[16/10] lg:aspect-square max-h-[480px] w-full overflow-hidden"><div className="absolute inset-0 grid-bg opacity-70" /><div className="absolute inset-0 opacity-25"><Deco3D variant="financeCore" count={5} /></div>
      <div className="absolute inset-0 grid place-items-center"><div className="relative"><div className="absolute -inset-10 rounded-full border border-brand/30" style={{ animation: 'orbit 18s linear infinite' }}><span className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-brand shadow-lg shadow-brand/50" /></div><div className="absolute -inset-20 rounded-full border border-dashed border-line" style={{ animation: 'orbit 28s linear infinite reverse' }}><span className="absolute top-1/2 -right-1.5 w-3 h-3 rounded-full bg-brand" /><span className="absolute -bottom-1.5 left-1/3 w-3 h-3 rounded-full bg-brand" /></div><div data-float className="relative w-24 h-24 md:w-28 md:h-28 rounded-[30px] bg-white grid place-items-center shadow-2xl shadow-brand/30"><Mark className="h-14 md:h-16" /></div></div></div>
      {SERVICES.map((s, i) => <span key={s.key} data-float className={`absolute glass glass-strong rounded-full px-3 py-1.5 text-xs font-bold flex items-center gap-1.5 ${['left-4 top-5', 'right-4 top-1/3', 'left-6 bottom-6'][i]}`}><s.icon size={13} className={s.txt} />{s.short}</span>)}</div></div></Section>
}
