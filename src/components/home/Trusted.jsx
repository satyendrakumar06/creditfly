import { TRUSTED } from '../../data';

export function Trusted() {
  const L = [...TRUSTED, ...TRUSTED]; return <section className="py-9 md:py-12 border-y border-line/70 bg-card/30" aria-label="Trusted businesses"><p data-r className="text-center text-xs md:text-sm font-bold text-mute px-4">Trusted by businesses that move forward <span className="font-medium opacity-70">(sample brand names)</span></p>
    <div className="mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"><div className="marquee gap-10 md:gap-16 pr-10 md:pr-16">{L.map(([n, I], i) => <span key={i} aria-hidden={i >= TRUSTED.length} className="flex items-center gap-2 text-lg md:text-xl font-extrabold text-mute/70 grayscale hover:grayscale-0 hover:text-brand transition-colors duration-300 cursor-default"><I size={22} />{n}</span>)}</div></div></section>
}
