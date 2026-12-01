import { Link } from 'react-router-dom';
import { ArrowRight, HandCoins, Users, TrendingUp, CreditCard } from 'lucide-react';
import { Counter } from '../../animations/gsap';
import { SERVICES, soon, ACTIVITY } from '../../data';
import { DemoTag } from '../ui';

const SPARK = (() => { const v = ACTIVITY.map(a => a.revenue), mx = Math.max(...v), mn = Math.min(...v); return v.map((y, i) => `${(i / (v.length - 1)) * 100},${34 - ((y - mn) / (mx - mn)) * 30}`).join(' ') })();
// Phone-only: app-home style (balance card + quick actions + recent activity list)
export function MobileHome() {
  const rows = [
    { I: CreditCard, t: 'Payment received', s: 'UPI · Just now', a: '+₹1,250' },
    { I: Users, t: 'Payroll run', s: 'Ready to review', a: '₹86.5L' },
    { I: HandCoins, t: 'Loan disbursed', s: 'Today', a: '₹2.4Cr' },
  ];
  return <div className="hs md:hidden mt-6 text-left">
    <div className="relative overflow-hidden rounded-[28px] grad text-white p-5 shadow-2xl shadow-brand/30">
      <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/15 blur-2xl" />
      <div className="relative flex items-start justify-between">
        <div><p className="text-xs text-white/80 font-semibold">Total financial activity</p>
          <p className="text-3xl font-extrabold tracking-tight mt-1"><Counter to={4.82} prefix="₹" suffix="Cr" dec={2} /></p></div>
        <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold flex items-center gap-1"><TrendingUp size={12} />+18.4%</span>
      </div>
      <svg viewBox="0 0 100 38" className="relative w-full h-14 mt-3" preserveAspectRatio="none" aria-hidden="true"><polyline points={SPARK} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
      <p className="relative text-[10px] text-white/70 font-semibold uppercase tracking-wider">Demo data</p>
    </div>

    <div className="mt-5 px-1 flex items-center justify-between"><p className="text-sm font-extrabold">Quick actions</p><span className="text-[11px] text-mute font-semibold">Swipe →</span></div>
    {/* horizontal scroller: card 46% chaudi hai, isliye teesra card aadha dikhta hai aur swipe ka hint milta hai */}
    <div className="flex gap-3 mt-2.5 overflow-x-auto snap-x snap-mandatory hide-sb -mx-4 px-4 pb-1">{SERVICES.map(s =>
      <Link key={s.key} to={soon(s.slug)} className="snap-start shrink-0 w-[46%] glass rounded-2xl p-3.5 flex flex-col gap-3 active:scale-95 transition-transform">
        <span className={`w-11 h-11 rounded-2xl grid place-items-center text-white bg-gradient-to-br ${s.g} shadow-lg shadow-black/10`}><s.icon size={20} /></span>
        <div className="min-w-0"><b className="block text-sm leading-tight">{s.short}</b><span className={`mt-1.5 inline-block text-[10px] font-bold rounded-full px-2 py-0.5 ${s.tint}`}>{s.tag}</span></div>
        <span className="flex items-center gap-1 text-xs font-bold text-brand">Open <ArrowRight size={13} /></span>
      </Link>)}
    </div>

    <div className="mt-5 px-1 flex items-center justify-between"><p className="text-sm font-extrabold">Recent activity</p><DemoTag /></div>
    <div className="glass rounded-3xl mt-2.5 divide-y divide-line/60">{rows.map(({ I, t, s, a }) =>
      <div key={t} className="flex items-center gap-3 p-3.5">
        <span className="w-10 h-10 rounded-2xl grid place-items-center text-white bg-gradient-to-br from-brand to-mint"><I size={18} /></span>
        <div className="min-w-0 flex-1"><p className="text-sm font-bold leading-tight">{t}</p><p className="text-xs text-mute">{s}</p></div>
        <b className="text-sm">{a}</b>
      </div>)}
    </div>
  </div>
}
