import { useEffect, useRef, useState } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { gsap, calm } from '../../animations/gsap';
import { REVIEWS } from '../../data';
import { Section } from '../ui';

export function Testimonials() {
  const [i, setI] = useState(0); const [pause, setPause] = useState(false); const x = useRef(0); const card = useRef(null); const n = REVIEWS.length; const first = useRef(true);
  useEffect(() => { if (pause || calm()) return; const t = setInterval(() => setI(v => (v + 1) % n), 6500); return () => clearInterval(t) }, [pause, n]);
  useEffect(() => { if (first.current) { first.current = false; return } if (card.current && !calm()) gsap.fromTo(card.current, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: .6, ease: 'power3.out', clearProps: 'transform,opacity' }) }, [i]);
  const [nm, co, q] = REVIEWS[i];
  return <Section id="testimonials" eyebrow="Testimonials" title="Trusted by Teams That Move Forward" sub="Names and quotes below are placeholders." className="bg-card/30"><div data-r className="max-w-3xl mx-auto" onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)} onPointerDown={e => { x.current = e.clientX }} onPointerUp={e => { const d = e.clientX - x.current; if (Math.abs(d) > 50) setI(v => (v + (d < 0 ? 1 : n - 1)) % n) }}>
    <figure ref={card} className="glass rounded-[28px] p-6 md:p-10 relative" aria-live="polite"><Quote size={34} className="text-brand/30 absolute top-5 right-6" /><div className="flex gap-1 text-amber-400">{[...Array(5)].map((_, s) => <Star key={s} size={18} fill="currentColor" />)}</div><blockquote className="mt-4 text-lg md:text-xl font-semibold leading-relaxed">“{q}”</blockquote><figcaption className="mt-6 flex items-center gap-3"><span className="w-12 h-12 rounded-full grad grid place-items-center text-white font-extrabold ring-2 ring-brand/30" title="Profile image placeholder">{nm[0]}</span><span><b className="block">{nm}</b><span className="text-sm text-mute">{co}</span></span></figcaption></figure>
    <div className="mt-5 flex items-center justify-center gap-3"><button aria-label="Previous testimonial" onClick={() => setI((i + n - 1) % n)} className="w-10 h-10 rounded-full glass grid place-items-center hover:border-brand"><ChevronLeft size={18} /></button>{REVIEWS.map((_, k) => <button key={k} aria-label={`Show testimonial ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? 'w-7 bg-brand' : 'w-2 bg-line'}`} />)}<button aria-label="Next testimonial" onClick={() => setI((i + 1) % n)} className="w-10 h-10 rounded-full glass grid place-items-center hover:border-brand"><ChevronRight size={18} /></button></div></div></Section>
}
