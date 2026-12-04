// src/pages/loans/PersonalLoanPage.jsx
// Premium Personal Loan landing page: LoanHero (phone mockup) + highlights + editorial benefits + bento use-case collage
// + scroll-driven 3-step phone journey + pay-day band + FAQ accordion + final CTA. React + Tailwind + GSAP.
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Plus, Calculator, Plane, GraduationCap, Gem, UserRound, HeartPulse, Smartphone, Upload, Banknote, Eye, Activity, CalendarCheck, ShieldCheck, LifeBuoy, Landmark } from 'lucide-react';
import ButtonArrow from '../../components/ButtonArrow';
import { Section } from '../../components/ui';
import { Faq } from '../../components/sections';
import { DISCLAIMER } from '../../loanData';
import { LoanHero, Disclaimer, ContactButton } from '../../components/loans/LoanKit';

gsap.registerPlugin(ScrollTrigger);

/* ───────────── content (yahin se text badlo) ───────────── */
const HILITES = [['Loan amount', '₹5K to 5L'], ['Tenure', '1 to 24 months'], ['Interest rate', 'from 24% p.a.'], ['Security', 'No collateral required']];
const WHY = [
    ['Digital from start to finish', 'Apply, upload documents, and complete KYC online, with no branch visits.', Smartphone],
    ['Flexible repayment', 'Choose a tenure that fits your monthly budget.', CalendarCheck],
    ['Transparent charges', 'Interest, processing fee, and other charges are shown before you accept the loan.', Eye],
    ['No collateral', 'Borrow without pledging property, gold, or other assets.', ShieldCheck],
    ['Track in real time', 'See your application status online, from submission to disbursal.', Activity],
    ['Support when you need it', 'Reach our team anytime for help with your application or repayment.', LifeBuoy],
];

// Use-case tiles. Photos: /public/images/personal-loan/<k>.jpg. Until then the green gradient shows.
// side = icon left, text right | big = larger title | to = link of the tile
const T = {
    medical: {
        k: 'medical', t: 'Medical needs', d: 'Take care of what matters most', I: HeartPulse, to: '/loans/apply', side: true, big: true,
        ov: 'bg-gradient-to-r from-[#0b6f4d]/95 via-[#0e7a56]/60 to-transparent', pos: 'object-right',
    },
    education: {
        k: 'education', t: 'Education', d: 'Invest in a brighter future', I: GraduationCap, to: '/loans/education-loan', side: true, big: true,
        ov: 'bg-gradient-to-r from-[#0b6f4d]/95 via-[#0e7a56]/60 to-transparent', pos: 'object-right',
    },
    weddings: {
        k: 'wedding', t: 'Weddings', d: 'Celebrate your special moments', I: Gem, to: '/loans/apply', side: true,
        ov: 'bg-gradient-to-r from-[#0b6f4d]/90 via-[#0e7a56]/40 to-transparent', pos: 'object-center',
    },
    personal: {
        k: 'personal', t: 'Anything personal', d: 'For all your personal needs', I: UserRound, to: '/loans/apply', side: false,
        ov: 'bg-gradient-to-r from-[#0b6f4d]/90 via-[#0e7a56]/35 to-transparent', pos: 'object-center',
    },
    travel: {
        k: 'travel', t: 'Travel', d: 'Explore more, worry less', I: Plane, to: '/loans/apply', side: false,
        ov: 'bg-gradient-to-br from-[#0b6f4d]/80 via-[#0b6f4d]/15 to-black/20', pos: 'object-center',
    },
};

const STEPS3 = [
    ['Step 01', 'Share your details.', 'Fill in a short form.'],
    ['Step 02', 'Verify online.', 'Upload documents and complete e-KYC.'],
    ['Step 03', 'Get funded.', 'After approval, money goes to your bank account.'],
];
const PAYDAY_FOR = ['Urgent bills or medical costs', 'Rent or EMI due before payday', 'Unexpected travel or repairs'];
const FAQ = [
    ['Who can apply?', 'Salaried and self-employed Indian residents aged 21–58 with a stable income. Approval depends on verification.'],
    ['What documents do I need?', 'ID and address proof, income proof, and bank statements.'],
    ['Are there any hidden charges?', 'No. Interest, processing fee, and other charges are shown before you accept.'],
    ['Can I repay early?', 'Yes. Part-payment and foreclosure terms are in your loan agreement.'],
];

const css = `
@keyframes pl-ring{0%{transform:scale(.6);opacity:.45}100%{transform:scale(1.7);opacity:0}}
@keyframes pl-pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.pl-ring{animation:pl-ring 3.2s ease-out infinite}
.pl-pop{animation:pl-pop .45s ease-out both}
@media (prefers-reduced-motion:reduce){.pl-ring,.pl-pop{animation:none}}
`;
const reduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const inr = v => '₹' + Number(v).toLocaleString('en-IN');

// headline split into words so GSAP can reveal them one by one
const Split = ({ text, grad }) => text.split(' ').map((w, i) => (
    <span key={i} className="inline-block overflow-hidden align-bottom pb-[.1em] mr-[.25em]"><span className={`pl-w inline-block ${grad ? 'grad-text' : ''}`}>{w}</span></span>
));

/* ───────────── phone mockup ───────────── */
function Phone({ children, className = '' }) {
    return <div className={`relative mx-auto w-[270px] sm:w-[290px] aspect-[9/17] rounded-[42px] bg-night p-2.5 shadow-2xl shadow-brand/25 ${className}`}>
        <span aria-hidden="true" className="absolute left-1/2 -translate-x-1/2 top-3.5 w-20 h-5 rounded-full bg-black z-20" />
        <div className="relative h-full w-full rounded-[32px] bg-bg overflow-hidden flex flex-col pt-10 px-4 pb-4 text-fg">{children}</div>
    </div>;
}
const AppBar = ({ n }) => <div>
    <div className="flex items-center justify-between"><b className="flex items-center gap-1.5 text-sm"><span className="w-6 h-6 rounded-lg grad text-white grid place-items-center text-[11px] font-extrabold">C</span>Creditfly</b><span className="text-[10px] font-semibold text-mute">Step {n} of 3</span></div>
    <div className="mt-2.5 flex gap-1.5" aria-hidden="true">{[1, 2, 3].map(i => <i key={i} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${i <= n ? 'bg-brand' : 'bg-line'}`} />)}</div>
</div>;

function HeroPhone() {
    const [amt, setAmt] = useState(100000), [inc, setInc] = useState('45000'), [emp, setEmp] = useState('Salaried');
    const ph = useRef(null), tw = useRef(null);
    useEffect(() => {
        if (reduced()) return;
        const o = { v: 100000 };
        tw.current = gsap.to(o, { v: 300000, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1, onUpdate: () => setAmt(Math.round(o.v / 5000) * 5000) });
        const f = gsap.to(ph.current, { y: -12, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        return () => { tw.current?.kill(); f.kill(); };
    }, []);
    const stop = () => tw.current?.kill();
    return <div className="relative">
        <span aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-brand/25 blur-3xl" />
        <div ref={ph} className="relative"><Phone className="!aspect-auto !w-[250px] h-[450px]">
            <AppBar n={1} />
            <h3 className="mt-3 text-base font-extrabold leading-tight">Apply for Personal Loan</h3>
            <div className="mt-2.5">
                <div className="flex justify-between text-xs font-bold"><label htmlFor="pl-amt">Loan amount</label><span className="text-brand dark:text-mint tabular-nums">{inr(amt)}</span></div>
                <input id="pl-amt" type="range" min="5000" max="500000" step="5000" value={amt} onPointerDown={stop} onFocus={stop} onChange={e => setAmt(+e.target.value)} style={{ '--p': ((amt - 5000) / 495000 * 100) + '%' }} className="w-full" />
                <div className="flex justify-between text-[10px] text-mute -mt-1"><span>₹5K</span><span>₹5L</span></div>
            </div>
            <div className="mt-2">
                <label htmlFor="pl-inc" className="text-xs font-bold">Monthly income</label>
                <div className="mt-1 flex items-center gap-1.5 rounded-xl border border-line px-3 py-2 text-sm"><span className="text-mute">₹</span><input id="pl-inc" inputMode="numeric" value={inc} onFocus={stop} onChange={e => setInc(e.target.value.replace(/\D/g, '').slice(0, 7))} className="w-full bg-transparent outline-none font-semibold" /></div>
            </div>
            <div className="mt-2">
                <p className="text-xs font-bold">Employment type</p>
                <div className="mt-1 grid grid-cols-2 gap-1 rounded-xl bg-line/40 p-1 text-[11px] font-bold text-center">{['Salaried', 'Self-employed'].map(x => <button key={x} onClick={() => { stop(); setEmp(x); }} aria-pressed={emp === x} className={`rounded-lg py-1.5 transition-colors ${emp === x ? 'bg-brand text-white' : 'text-mute'}`}>{x}</button>)}</div>
            </div>
            <span className="btn-p !py-2.5 mt-auto w-full justify-center pointer-events-none" aria-hidden="true">Continue</span>
        </Phone></div>
        <p className="text-center text-[11px] text-mute mt-2">Illustration of the application flow</p>
    </div>;
}

/* ───────────── use-case bento tile ───────────── */
function Tile({ tile, className = '' }) {
    const { k, t, d, I, to, side, big, ov, pos } = tile;
    return (
        <Link
            to={to}
            data-tile
            aria-label={t}
            className={`group relative block overflow-hidden rounded-[22px] md:rounded-[28px] bg-gradient-to-br from-[#0e7a56] to-[#005B50] shadow-[0_18px_40px_-18px_rgba(0,91,80,.45)] min-h-0 ${className}`}
        >
            <img
                src={`/images/personal-loan/${k}.jpg`}
                alt=""
                loading="lazy"
                decoding="async"
                onError={e => { e.currentTarget.style.display = 'none'; }}
                className={`absolute inset-0 w-full h-full object-cover ${pos} transition-transform duration-700 group-hover:scale-105`}
            />
            <span aria-hidden="true" className={`absolute inset-0 ${ov}`} />

            {/* icon + text (top) */}
            <div className={`absolute left-4 top-4 md:left-8 md:top-8 right-4 text-white ${side ? 'flex items-start gap-3 md:gap-4' : 'flex flex-col items-start gap-3'}`}>
                {/* icon badge */}
                <span className="relative shrink-0 size-9 md:size-[44px]">
                    {/* soft glow */}
                    <span aria-hidden="true" className="absolute -inset-1.5 rounded-[20px] bg-[#34d399]/40 blur-xl opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
                    {/* glass box */}
                    <span className="relative grid place-items-center size-full overflow-hidden rounded-[11px] md:rounded-[14px] bg-gradient-to-br from-[#34d399] via-[#10b981] to-[#047857] shadow-[0_8px_18px_-8px_rgba(0,0,0,.45)] transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:rotate-[-4deg] group-hover:scale-105">
                        {/* top shine */}
                        <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent" />
                        <I aria-hidden="true" className="relative size-[18px] md:size-[22px] drop-shadow-[0_2px_3px_rgba(0,50,30,.4)]" strokeWidth={2.1} />
                    </span>
                </span>

                <div className={side ? 'pt-0 md:pt-0.5' : ''}>
                    <h3 className={`font-extrabold leading-tight ${big ? 'text-base md:text-[20px]' : 'text-base md:text-xl'}`}>{t}</h3>
                    <p className={`mt-1 text-white/90 leading-snug max-w-[20ch] md:max-w-[24ch] ${big ? 'text-xs md:text-[16px]' : 'text-xs md:text-[15px]'}`}>{d}</p>
                </div>
            </div>
        </Link>
    );
}

/* ───────────── 3-step journey ───────────── */
function Screen({ i }) {
    const bar = 'h-2.5 rounded-full bg-line';
    if (i === 0) return <div className="pl-pop flex flex-col flex-1">
        <h3 className="mt-4 text-lg font-extrabold">Share your details</h3><p className="text-xs text-mute">A short form</p>
        {['Full name', 'Mobile number', 'Loan amount'].map((l, k) => <div key={l} className="mt-3"><p className="text-xs font-bold">{l}</p><div className="mt-1 rounded-xl border border-line px-3 py-3"><div className={`${bar} ${k === 1 ? 'w-1/2' : k === 2 ? 'w-1/3' : 'w-2/3'}`} /></div></div>)}
        <span className="btn-p !py-3 mt-auto w-full justify-center pointer-events-none" aria-hidden="true">Submit</span>
    </div>;
    if (i === 1) return <div className="pl-pop flex flex-col flex-1">
        <h3 className="mt-4 text-lg font-extrabold">Verify online</h3><p className="text-xs text-mute">Upload documents and complete e-KYC</p>
        {[['ID proof', 'Uploaded'], ['Address proof', 'Uploaded'], ['Income proof', 'Uploaded'], ['e-KYC', 'Completed']].map(([l, s], k) => <div key={l} className="pl-pop mt-3 flex items-center gap-3 rounded-xl border border-line px-3 py-2.5" style={{ animationDelay: `${k * 180}ms` }}>
            <span className="w-8 h-8 rounded-lg bg-brand/10 text-brand dark:text-mint grid place-items-center"><Upload size={15} /></span><span className="flex-1 text-xs"><b className="block">{l}</b><span className="text-mute">{s}</span></span><Check size={16} className="text-brand" strokeWidth={3} />
        </div>)}
    </div>;
    return <div className="pl-pop flex flex-col flex-1 items-center text-center">
        <span className="mt-8 w-20 h-20 rounded-full grad text-white grid place-items-center"><Banknote size={34} /></span>
        <h3 className="mt-5 text-lg font-extrabold">Get funded</h3><p className="mt-1 text-xs text-mute">After approval, money goes to your bank account.</p>
        <div className="mt-6 w-full flex items-center gap-3 rounded-xl border border-line px-3 py-3 text-left"><Landmark size={18} className="text-brand dark:text-mint" /><span className="text-xs"><b className="block">Your bank account</b><span className="text-mute">Sample screen</span></span></div>
    </div>;
}
const StepPhone = ({ i, className }) => <Phone className={className}><AppBar n={i + 1} /><div key={i} className="flex flex-col flex-1"><Screen i={i} /></div></Phone>;

function MiniScreen({ i }) {
    const bar = 'h-2 rounded-full bg-line';
    if (i === 0) return <div className="mt-3 rounded-2xl border border-line bg-bg/60 p-3">
        {['Full name', 'Mobile number', 'Loan amount'].map((l, k) => <div key={l} className={k ? 'mt-2.5' : ''}>
            <p className="text-[11px] font-bold">{l}</p>
            <div className="mt-1 rounded-lg border border-line px-2.5 py-2"><div className={`${bar} ${k === 1 ? 'w-1/2' : k === 2 ? 'w-1/3' : 'w-2/3'}`} /></div>
        </div>)}
        <span className="mt-3 flex items-center justify-center rounded-lg bg-brand py-2 text-xs font-bold text-white">Submit</span>
    </div>;
    if (i === 1) return <div className="mt-3 rounded-2xl border border-line bg-bg/60 p-3 grid gap-2">
        {[['ID proof', 'Uploaded'], ['Address proof', 'Uploaded'], ['e-KYC', 'Completed']].map(([l, s]) => <div key={l} className="flex items-center gap-2.5 rounded-lg border border-line px-2.5 py-2">
            <span className="w-7 h-7 rounded-md bg-brand/10 text-brand dark:text-mint grid place-items-center"><Upload size={13} /></span>
            <span className="flex-1 text-[11px] leading-tight"><b className="block">{l}</b><span className="text-mute">{s}</span></span>
            <Check size={14} className="text-brand" strokeWidth={3} />
        </div>)}
    </div>;
    return <div className="mt-3 rounded-2xl border border-line bg-bg/60 p-3 flex items-center gap-3">
        <span className="w-11 h-11 shrink-0 rounded-full grad text-white grid place-items-center"><Banknote size={20} /></span>
        <span className="flex-1 text-[11px] leading-tight"><b className="block text-xs">Funds sent</b><span className="text-mute">To your bank account</span></span>
        <span className="w-8 h-8 rounded-lg bg-brand/10 text-brand dark:text-mint grid place-items-center"><Landmark size={16} /></span>
    </div>;
}

function Steps() {
    const wrap = useRef(null), fill = useRef(null);
    const [act, setAct] = useState(0);
    useEffect(() => {
        if (reduced()) { setAct(2); if (fill.current) fill.current.style.transform = 'scaleY(1)'; return; }
        const st = ScrollTrigger.create({ trigger: wrap.current, start: 'top 60%', end: 'bottom 70%', scrub: true, onUpdate: s => { if (fill.current) fill.current.style.transform = `scaleY(${s.progress})`; setAct(s.progress < .34 ? 0 : s.progress < .67 ? 1 : 2); } });
        return () => st.kill();
    }, []);
    return <section id="steps" className="relative overflow-hidden py-6 md:py-12 bg-card/30">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 opacity-70" style={{ backgroundImage: 'radial-gradient(rgb(var(--line) / .9) 1.2px, transparent 1.2px)', backgroundSize: '26px 26px', WebkitMaskImage: 'radial-gradient(ellipse at center,#000 35%,transparent 80%)', maskImage: 'radial-gradient(ellipse at center,#000 35%,transparent 80%)' }} />
            <div className="absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full bg-brand/15 blur-3xl" />
            <div className="absolute -bottom-28 right-0 w-[420px] h-[420px] rounded-full bg-mint/20 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.1fr_.9fr] gap-6 lg:gap-16 xl:gap-24 items-center">
            {/* LEFT */}
            <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-brand dark:text-mint">How it works</p>
                <h2 className="section-title mt-1">Funds in <span className="grad-text">3 Steps</span></h2>

                <div className="mt-5 md:mt-8">
                    <ol ref={wrap} className="relative">
                        <span aria-hidden="true" className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-line" />
                        <span ref={fill} aria-hidden="true" className="absolute left-[19px] top-6 bottom-6 w-0.5 bg-brand origin-top" style={{ transform: 'scaleY(0)' }} />
                        {STEPS3.map(([k, t, d], i) => <li key={k} className="relative pl-14 py-1.5">
                            <span className={`absolute left-0 top-5 z-10 w-10 h-10 rounded-full grid place-items-center font-extrabold text-sm transition-colors duration-500 ${i <= act ? 'grad text-white' : 'bg-bg border border-line text-mute'}`}>{i + 1}</span>
                            <div className={`rounded-2xl border px-4 py-3 md:px-5 md:py-4 transition-all duration-500 ${i === act ? 'bg-card/90 border-brand/30 shadow-lg shadow-brand/10' : 'border-line/60 bg-card/30'}`}>
                                <p className="text-[11px] font-bold text-brand dark:text-mint">{k}</p>
                                <h3 className={`mt-0.5 text-lg md:text-xl font-extrabold tracking-tight leading-snug transition-opacity duration-500 ${i <= act ? '' : 'opacity-50'}`}>{t}</h3>
                                <p className="mt-1 text-sm md:text-base leading-snug text-mute max-w-xl">{d}</p>
                                {/* mobile only: mini screen */}
                                <div className={`lg:hidden transition-opacity duration-500 ${i === act ? 'opacity-100' : 'opacity-60'}`}><MiniScreen i={i} /></div>
                            </div>
                        </li>)}
                    </ol>
                    <div className="mt-5 flex justify-center lg:justify-start lg:mt-4 lg:pl-14"><ContactButton className="btn-p site-button">Start Your Application<ButtonArrow /></ContactButton></div>
                </div>
            </div>

            {/* RIGHT: desktop phone */}
            <div className="hidden lg:flex items-center justify-center">
                <div className="w-full max-w-[460px] py-6">
                    <div className="relative mx-auto w-fit">
                        <svg aria-hidden="true" viewBox="0 0 400 400" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] max-w-none text-brand dark:text-mint opacity-40 pointer-events-none">
                            <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 9" className="animate-spin" style={{ transformOrigin: '200px 200px', animationDuration: '40s' }} />
                            <circle cx="200" cy="200" r="145" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="1 7" className="animate-spin" style={{ transformOrigin: '200px 200px', animationDuration: '28s', animationDirection: 'reverse' }} />
                        </svg>
                        <div aria-hidden="true" className="absolute inset-4 rounded-[3rem] bg-brand/25 blur-3xl" />
                        <div className="relative [zoom:.85]"><StepPhone i={act} /></div>

                        <div className={`absolute -left-20 top-16 glass rounded-2xl px-3 py-2 flex items-center gap-2 shadow-xl shadow-brand/20 transition-all duration-500 ${act >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
                            <span className="w-7 h-7 rounded-full grad text-white grid place-items-center"><Check size={14} strokeWidth={3} /></span>
                            <span className="text-xs font-bold leading-tight">e-KYC<span className="block text-[11px] font-normal text-mute">Verified</span></span>
                        </div>
                        <div className={`absolute -right-20 bottom-20 glass rounded-2xl px-3 py-2 flex items-center gap-2 shadow-xl shadow-brand/20 transition-all duration-500 ${act >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
                            <span className="w-7 h-7 rounded-full grad text-white grid place-items-center"><Banknote size={14} /></span>
                            <span className="text-xs font-bold leading-tight">Funds sent<span className="block text-[11px] font-normal text-mute">To your bank</span></span>
                        </div>
                    </div>
                    <p className="relative text-center text-[11px] text-mute mt-3">Illustration. Screens are samples.</p>
                </div>
            </div>
        </div>
    </section>;
}
/* ───────────── pay-day band ───────────── */
function PayCalendar() {
    const root = useRef(null);
    useEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            const between = gsap.utils.toArray('[data-d]').filter(el => +el.dataset.d > 12 && +el.dataset.d < 28).map(el => el.querySelector('.pd-h'));
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.6, scrollTrigger: { trigger: root.current, start: 'top 85%', toggleActions: 'play pause resume pause' } });
            tl.set(between, { opacity: 0 }).set('.pd-pay', { scale: .9 })
                .to(between, { opacity: 1, stagger: .09, duration: .25 })
                .to('.pd-pay', { scale: 1.12, yoyo: true, repeat: 1, duration: .3, ease: 'back.out(3)' }, '+=.1').to({}, { duration: 1.2 });
        }, root);
        return () => ctx.revert();
    }, []);
    return <div ref={root} className="max-w-sm mx-auto w-full">
        <div className="flex items-center justify-between text-sm"><b>Your month</b><span className="text-[11px] font-semibold text-mute border border-line/70 dark:border-white/20 rounded-full px-2 py-0.5">Illustration</span></div>
        <div className="mt-4 grid grid-cols-7 gap-1.5 text-center text-xs">
            {Array.from({ length: 30 }, (_, k) => k + 1).map(d => {
                const today = d === 12, pay = d === 28;
                return <span key={d} data-d={d} className={`relative aspect-square grid place-items-center rounded-full font-semibold ${today ? 'ring-2 ring-brand text-brand dark:ring-mint dark:text-mint' : pay ? 'pd-pay grad text-white' : 'text-ink/75 dark:text-white/70'}`}><i aria-hidden="true" className="pd-h absolute inset-0 rounded-full bg-brand/25 dark:bg-brand/40 opacity-0" /><span className="relative">{d}</span></span>;
            })}
        </div>
        <div className="mt-5 flex items-center justify-between text-xs text-mute"><span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full ring-2 ring-brand dark:ring-mint" />Cash is short</span><ArrowRight size={14} className="text-brand dark:text-mint" /><span className="flex items-center gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-brand" />Pay day</span></div>
    </div>;
}
const PayDay = () => <section id="payday" className="relative overflow-hidden bg-card text-ink border-y border-line/70 dark:bg-night dark:text-white dark:border-transparent py-10 md:py-14">
    <span aria-hidden="true" className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand/5 blur-3xl dark:bg-brand/20" />
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-12 items-center">
        <div data-pl>
            {/* <p className="text-sm font-bold text-brand dark:text-mint">Pay-day loan</p> */}
            <h2 className="mt-2 text-2xl md:text-4xl font-extrabold leading-tight capitalize">Short on cash before salary day? <span className="grad-text">There’s a smaller loan for that</span></h2>
            <p className="mt-3 text-mute md:text-lg max-w-xl">A pay-day loan covers urgent expenses until your next salary arrives. Borrow only what you need and repay on your pay date.</p>
            <p className="mt-5 text-xs font-bold uppercase tracking-wider text-mute">Best for</p>
            <ul className="mt-3 grid gap-2.5">{PAYDAY_FOR.map(x => <li key={x} className="flex gap-3 items-center text-sm font-semibold"><span className="w-6 h-6 rounded-full grad text-white grid place-items-center shrink-0"><Check size={13} strokeWidth={3} /></span>{x}</li>)}</ul>
            <Link to="/loans/payday-loan" className="btn-p site-button mt-6">Get a Pay-Day Loan<ButtonArrow /></Link>
            <p className="mt-3 text-sm text-mute">Looking for a larger amount or a longer tenure? Continue with a personal loan above.</p>
        </div>
        <div data-pl><PayCalendar /></div>
    </div>
</section>;

/* ───────────── FAQ accordion (one open at a time) ───────────── */
function Faqs() {
    const [o, setO] = useState(0);
    return <div className="max-w-4xl divide-y divide-line border-y border-line">
        {FAQ.map(([q, a], i) => {
            const on = o === i;
            return <div key={q}>
                <h3><button id={`plq-${i}`} onClick={() => setO(on ? -1 : i)} aria-expanded={on} aria-controls={`pla-${i}`} className="w-full flex items-center justify-between gap-4 py-4 md:py-5 text-left text-base md:text-lg font-extrabold">
                    <span className={`transition-colors ${on ? 'text-brand dark:text-mint' : ''}`}>{q}</span>
                    <Plus size={20} className={`shrink-0 text-brand dark:text-mint transition-transform duration-300 ${on ? 'rotate-45' : ''}`} />
                </button></h3>
                <div id={`pla-${i}`} role="region" aria-labelledby={`plq-${i}`} className={`grid transition-[grid-template-rows] duration-300 ease-out ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden"><p className="pb-5 text-sm md:text-base text-mute max-w-2xl">{a}</p></div>
                </div>
            </div>;
        })}
    </div>;
}

/* ───────────── page ───────────── */
export default function PersonalLoanPage() {
    const root = useRef(null);
    useEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            gsap.from('.pl-w', { yPercent: 115, duration: .85, stagger: .05, ease: 'power3.out', delay: .1 });
            gsap.from('.pl-in', { y: 24, opacity: 0, duration: .7, stagger: .12, delay: .55, ease: 'power3.out' });
            gsap.set('[data-pl]', { opacity: 0, y: 28 });
            ScrollTrigger.batch('[data-pl]', { start: 'top 90%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .7, stagger: .1, ease: 'power3.out', overwrite: true }) });
            gsap.from('[data-tile]', { clipPath: 'inset(100% 0% 0% 0%)', duration: .9, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '#uses', start: 'top 70%', once: true } });
            gsap.from('.pl-cta', { y: 40, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: '.pl-cta', start: 'top 88%', once: true } });
        }, root);
        const t = setTimeout(() => ScrollTrigger.refresh(), 400);
        return () => { clearTimeout(t); ctx.revert(); };
    }, []);

    return <div ref={root} className="overflow-x-clip">
        <style>{css}</style>

        <LoanHero chip="Personal Loan"
            title={<><Split text="Funds for the things that matter," /> <Split text="without the paperwork pile." grad /></>}
            sub="Get a collateral-free personal loan for medical needs, weddings, travel, or home upgrades. Apply online, verify digitally, and track your application at every step."
            ctas={<div className="w-full pl-in">
                <div className="flex flex-wrap gap-3">
                    <ContactButton className="btn-p site-button !py-3.5">Apply Now<ButtonArrow /></ContactButton>
                    <Link to="/loans/emi-calculator" className="btn-g !py-3.5"><Calculator size={16} />Calculate Your EMI</Link>
                </div>
                <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-4">
                    {HILITES.map(([l, v]) => <div key={l} className="sm:border-l border-line sm:pl-4 sm:first:border-0 sm:first:pl-0">
                        <dt className="text-[11px] font-semibold uppercase tracking-wider text-mute">{l}</dt>
                        <dd className="mt-0.5 text-base md:text-[15px] font-extrabold leading-tight grad-text">{v}</dd>
                    </div>)}
                </dl>
            </div>}>
            <HeroPhone />
        </LoanHero>

        {/* why borrow: editorial list, no cards */}
        <Section id="benefits" eyebrow="Why Creditfly" title={<>Why Borrow <span className="grad-text">With Creditfly</span></>}>
            <div className="border-t border-line">
                {WHY.map(([t, d, I], i) => <div key={t} data-pl className="group grid md:grid-cols-[56px_1fr_1.2fr] gap-x-6 gap-y-1.5 items-center py-4 md:py-5 border-b border-line md:px-3 transition-colors duration-300 hover:bg-brand/5">
                    <span className="text-2xl md:text-3xl font-extrabold text-brand/30 transition-colors duration-300 group-hover:text-brand">0{i + 1}</span>
                    <h3 className="flex items-center gap-3 text-lg md:text-xl font-extrabold"><I size={20} strokeWidth={1.8} className="shrink-0 text-brand dark:text-mint transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6" />{t}</h3>
                    <p className="text-sm md:text-base text-mute">{d}</p>
                </div>)}
            </div>
        </Section>

        {/* use it for what matters: bento collage */}
        <section id="uses" className="relative py-8 md:py-14 bg-card/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="max-w-2xl">
                    <h2 className="section-title">Use It for <span className="grad-text">What Matters</span></h2>
                    <p className="mt-2 md:mt-3 text-sm md:text-lg text-mute">From everyday needs to bigger plans, Creditfly is there for you.</p>
                </div>

                <div className="mt-6 md:mt-10 grid grid-cols-2 auto-rows-[165px] gap-3 md:flex md:gap-4 md:h-[580px] lg:h-[600px]">
                    {/* left column */}
                    <div className="contents md:flex md:flex-col md:gap-4 md:flex-[747] md:min-w-0">
                        <Tile tile={T.medical} className="col-span-2 md:flex-[310]" />
                        <Tile tile={T.education} className="col-span-2 md:flex-[262]" />
                    </div>

                    {/* middle column */}
                    <div className="contents md:flex md:flex-col md:gap-4 md:flex-[387] md:min-w-0">
                        <Tile tile={T.weddings} className="md:flex-[270]" />
                        <Tile tile={T.personal} className="md:flex-[306]" />
                    </div>

                    {/* right column */}
                    <div className="contents md:flex md:flex-col md:flex-[341] md:min-w-0">
                        <Tile tile={T.travel} className="col-span-2 md:flex-1" />
                    </div>
                </div>
            </div>
        </section>

        <Steps />
        <PayDay />

        <Faq items={FAQ} id="plfaq" title="Quick Answers" sub="Quick answers to what people ask most about Personal Loans." bg />

        {/* <div className="max-w-3xl mx-auto px-4 pb-4"><Disclaimer>{DISCLAIMER}</Disclaimer></div> */}

        {/* final CTA */}
        {/* <section className="py-6 md:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="pl-cta relative overflow-hidden rounded-[28px] bg-night text-white text-center px-6 py-12 md:py-16">
                    {[0, 1, 2].map(i => <span key={i} aria-hidden="true" className="pl-ring absolute left-1/2 top-1/2 -ml-44 -mt-44 w-[22rem] h-[22rem] rounded-full border border-mint/40" style={{ animationDelay: `${i * 1.05}s` }} />)}
                    <div className="relative">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Ready <span className="grad-text">when you are.</span></h2>
                        <p className="mt-3 text-white/75 md:text-lg">Check your offer in minutes. No obligation until you accept.</p>
                        <ContactButton className="btn-p site-button mt-6">Apply Now<ButtonArrow /></ContactButton>
                    </div>
                </div>
            </div>
        </section> */}
    </div>;
}