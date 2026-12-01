import { Activity, HandCoins, Users, CheckCircle2, TrendingUp, CreditCard } from 'lucide-react';
import { Counter } from '../../animations/gsap';
import { ACTIVITY } from '../../data';
import { Mark, DemoTag } from '../ui';
import { Stat, AreaTrend } from '../widgets';

export function HeroDash() {
  return <div className="relative"><div className="glass rounded-[28px] p-4 md:p-5">
    <div className="flex items-center justify-between mb-3"><div className="flex items-center gap-2.5"><Mark className="h-8" /><div><p className="text-[11px] text-mute font-semibold leading-none">Unified platform</p><p className="font-extrabold leading-tight">Creditfly</p></div></div><div className="flex items-center gap-2"><DemoTag /><span className="chip !py-0.5"><span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />Live</span></div></div>
    <div className="grid grid-cols-2 gap-2.5"><Stat icon={Activity} label="Total Transactions" tone="from-brand to-mint"><Counter to={128450} /></Stat><Stat icon={HandCoins} label="Loan Disbursement" tone="from-brand to-mint"><Counter to={2.4} prefix="₹" suffix="Cr" dec={1} /></Stat><Stat icon={Users} label="Payroll Processed" tone="from-brand to-mint"><Counter to={86.5} prefix="₹" suffix="L" dec={1} /></Stat><Stat icon={CheckCircle2} label="Payment Success Rate" tone="from-emerald-500 to-teal-500"><Counter to={98.7} suffix="%" dec={1} /></Stat></div>
    <div className="glass rounded-2xl p-3 mt-2.5"><div className="flex justify-between text-xs mb-1"><b>Revenue analytics</b><span className="text-brand font-bold flex items-center gap-1"><TrendingUp size={13} />+18.4%</span></div><AreaTrend data={ACTIVITY} h="h-28 md:h-36" /></div></div>
    <div data-float className="hidden sm:flex absolute -left-6 top-20 glass glass-strong rounded-2xl p-3 items-center gap-3"><span className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-mint grid place-items-center text-white"><CreditCard size={16} /></span><div><p className="text-xs text-mute">Payment received</p><p className="font-extrabold text-sm">₹1,250 · UPI</p></div></div>
    <div data-float className="hidden sm:flex absolute -right-4 -bottom-5 glass glass-strong rounded-2xl p-3 items-center gap-3"><span className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-mint grid place-items-center text-white"><Users size={16} /></span><div><p className="text-xs text-mute">Payroll run</p><p className="font-extrabold text-sm">Ready to review</p></div></div></div>
}
