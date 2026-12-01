import { WHY } from '../../data';
import { Section } from '../ui';

export function Why() {
  // bina boxes ke: patli lines se bante rows/columns, hover par upar gradient line bharti hai aur icon gradient ho jata hai
  return <Section id="why" eyebrow="Why Creditfly" title="Why Choose Creditfly" sub="One ecosystem built around simplicity, speed and trust." className="bg-card/30">
    <div data-stagger className="grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-12 xl:gap-x-16 border-b border-line/70">
      {WHY.map(([t, d, I], i) => <div key={t} className="group relative flex items-start gap-4 md:block py-6 md:py-10 border-t border-line/70">
        <span aria-hidden="true" className="absolute left-0 -top-px h-[2px] w-0 bg-gradient-to-r from-brand to-mint transition-all duration-700 group-hover:w-full" />
        <div className="flex items-center justify-between md:mb-6 shrink-0">
          <span className="w-12 h-12 md:w-14 md:h-14 rounded-full grid place-items-center border border-line text-brand transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-mint group-hover:text-white group-hover:border-transparent group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand/30"><I size={22} strokeWidth={1.7} /></span>
          <span aria-hidden="true" className="hidden md:block text-5xl font-extrabold tabular-nums text-transparent transition-colors duration-300 group-hover:text-brand/10" style={{ WebkitTextStroke: '1.5px rgba(120,135,150,.28)' }}>{String(i + 1).padStart(2, '0')}</span>
        </div>
        <div className="min-w-0">
          <h3 className="text-lg md:text-xl font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-1">{t}</h3>
          <p className="mt-1.5 text-sm md:text-[15px] text-mute leading-relaxed">{d}</p>
        </div>
      </div>)}
    </div>
  </Section>
}
