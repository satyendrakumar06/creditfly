import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS } from '../../data';
import { Section } from '../ui';

export function Faq({ items = FAQS, id = 'faq', title = 'Frequently Asked Questions', bg = false }) {
  const [o, setO] = useState(0); return <Section id={id} eyebrow="FAQ" title={title} className={bg ? 'bg-card/30' : ''}><div data-stagger className="max-w-3xl mx-auto grid gap-3">{items.map(([q, a], k) => <div key={q} className="glass rounded-2xl"><h3><button id={`${id}q${k}`} aria-expanded={o === k} aria-controls={`${id}a${k}`} onClick={() => setO(o === k ? -1 : k)} className="w-full flex items-center justify-between gap-4 text-left p-4 md:p-5 font-bold">{q}<ChevronDown size={20} className={`shrink-0 text-brand transition-transform duration-300 ${o === k ? 'rotate-180' : ''}`} /></button></h3>
    <div id={`${id}a${k}`} role="region" aria-labelledby={`${id}q${k}`} className={`grid transition-all duration-300 ${o === k ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="overflow-hidden"><p className="px-4 md:px-5 pb-5 text-mute text-sm md:text-base leading-relaxed">{a}</p></div></div></div>)}</div></Section>
}
