import { ShieldCheck } from 'lucide-react';
import { TRUST } from '../../data';
import { IconBox, Section } from '../ui';

export function Security() {
  return <Section id="security" eyebrow="Trust & security" title="Your Financial Operations Deserve Confidence." sub="Security and privacy are part of how every division is designed."><div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 items-center"><div data-r className="relative grid place-items-center py-8"><div className="absolute w-64 h-64 rounded-full border border-brand/30 animate-ping [animation-duration:3.5s]" /><div className="absolute w-48 h-48 rounded-full border border-brand/40" /><div className="absolute w-80 h-80 max-w-full rounded-full border border-brand/15" /><div data-float className="relative w-28 h-28 rounded-[32px] grad grid place-items-center text-white shadow-2xl shadow-brand/40"><ShieldCheck size={52} /></div></div>
    <div data-stagger className="grid sm:grid-cols-2 gap-4">{TRUST.map(([t, d, I], i) => <div key={t} className={`glass lift group rounded-3xl p-5 flex gap-4 items-start ${i === 4 ? 'sm:col-span-2' : ''}`}><IconBox icon={I} tone={['from-emerald-500 to-teal-600', 'from-brand to-mint', 'from-brand to-mint', 'from-amber-400 to-orange-500', 'from-brand to-mint'][i]} /><div><h3 className="font-extrabold">{t}</h3><p className="mt-1 text-sm text-mute">{d}</p></div></div>)}</div></div><p className="text-xs text-mute text-center mt-6">No compliance certifications are claimed here. Verified credentials will be listed once independently confirmed.</p></Section>
}
