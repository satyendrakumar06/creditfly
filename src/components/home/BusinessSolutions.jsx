import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { gsap, calm } from '../../animations/gsap';
import { SERVICES, soon, SEGMENTS } from '../../data';
import { IconBox, Section } from '../ui';
import { useContact } from '../../context/ContactContext';

export function BusinessSolutions() {
  const [k, setK] = useState(SEGMENTS[0].k); const box = useRef(null); const seg = SEGMENTS.find(s => s.k === k); const first = useRef(true); const { open } = useContact();
  useEffect(() => { if (first.current) { first.current = false; return } if (box.current && !calm()) gsap.fromTo(box.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'power3.out', clearProps: 'transform,opacity' }) }, [k]);
  const rows = [[SERVICES[0], seg.l], [SERVICES[1], seg.p], [SERVICES[2], seg.r]];
  return <Section id="business" eyebrow="Business solutions" title="Built Around How You Do Business" sub="Pick your business type to see how Creditfly’s three divisions work together for you.">
    <div data-r className="flex gap-2 overflow-x-auto hide-sb pb-3 -mx-4 px-4 md:justify-center md:mx-0 md:px-0" role="tablist" aria-label="Business types">{SEGMENTS.map(s => <button key={s.k} role="tab" aria-selected={k === s.k} onClick={() => setK(s.k)} className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold whitespace-nowrap transition-all ${k === s.k ? 'grad text-white shadow-lg shadow-brand/30' : 'glass text-mute hover:text-ink'}`}><s.icon size={16} />{s.n}</button>)}</div>
    <div ref={box} role="tabpanel" className="mt-5 grid lg:grid-cols-[1fr_1.15fr] gap-5 items-stretch"><div className="glass rounded-[28px] p-6 md:p-8 flex flex-col"><IconBox icon={seg.icon} size="w-14 h-14" iconSize={26} /><h3 className="mt-5 text-2xl md:text-3xl font-extrabold tracking-tight">{seg.t}</h3><p className="mt-3 text-mute leading-relaxed flex-1">{seg.d}</p><button onClick={open} className="btn-p mt-6 self-start">Talk to us<ArrowUpRight size={16} /></button></div>
      <div className="grid gap-3">{rows.map(([s, t]) => <Link key={s.key} to={soon(s.slug)} className="group glass lift rounded-2xl p-4 md:p-5 flex items-center gap-4"><IconBox icon={s.icon} tone={s.g} /><div className="min-w-0"><p className={`text-xs font-bold uppercase tracking-wider ${s.txt}`}>{s.name}</p><p className="font-bold">{t}</p></div><ArrowRight size={18} className="ml-auto text-mute group-hover:translate-x-1 group-hover:text-brand transition-all shrink-0" /></Link>)}</div></div></Section>
}
