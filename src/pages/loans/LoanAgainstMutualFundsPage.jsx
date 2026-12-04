// src/pages/loans/LoanAgainstMutualFundsPage.jsx
// Loan Against Mutual Funds: portfolio hero + pledge flow + sell-vs-pledge comparison + eligible funds
// + market-movement explainer + scroll journey + risk details + FAQ + final CTA. React + Tailwind + GSAP.
// Same tokens/sizes as the other loan pages (Section, LoanHero, btn-p/site-button, grad-text, text-sm/base body).
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calculator, Check, Info, Lock, PieChart, Landmark, TrendingUp, Layers, Activity, ShieldCheck, AlertTriangle, Eye, FileText, CalendarCheck } from 'lucide-react';
import ButtonArrow from '../../components/ButtonArrow';
import { Section } from '../../components/ui';
import { Faq } from '../../components/sections';
import { DISCLAIMER } from '../../loanData';
import { LoanHero, Disclaimer, ContactButton } from '../../components/loans/LoanKit';

gsap.registerPlugin(ScrollTrigger);

/* ───────────── content (yahin se text badlo) ───────────── */
const HILITES = [['Collateral', 'Eligible fund units'], ['Your holdings', 'Stay invested'], ['Application', 'Fully online'], ['Charges', 'Shown before you accept']];
const FLOW = [
    { icon: PieChart, label: 'Your fund units', sub: 'Eligible units stay in your name' },
    { icon: Lock, label: 'Lien marked', sub: 'Units are pledged to the lender digitally' },
    { icon: Landmark, label: 'Funds to your bank', sub: 'Disbursed as per the lender’s process' },
];
const COMPARE = [
    ['Your holdings', 'Sold, so you exit the market', 'Pledged, so the units stay invested'],
    ['Market exposure', 'Ends for the units you sell', 'Continues. Value can rise or fall'],
    ['Repayment', 'None', 'Required, as per the lender’s terms'],
    ['If values fall', 'No further effect on sold units', 'You may need to add units or repay part of the loan'],
    ['The units', 'Gone once sold', 'Locked until the loan is repaid and units are released'],
];
const FUNDS = [
    ['Equity funds', 'Invest mainly in company shares.', TrendingUp],
    ['Debt funds', 'Invest mainly in bonds and fixed-income instruments.', Landmark],
    ['Hybrid funds', 'Mix equity and debt in one scheme.', Layers],
    ['Index funds', 'Track a market index.', Activity],
];
const JOURNEY = [
    ['Apply online', 'Share your details and the funds you wish to pledge.'],
    ['Verify digitally', 'Complete KYC and e-verification online.'],
    ['Pledge your units', 'Give consent so a lien is marked on eligible units, typically through the fund registrar.'],
    ['Get your funds', 'On approval, funds are disbursed to your bank account as per the lender’s process.'],
];
const KNOW = [
    ['Market-linked value', 'The value of pledged units moves with the market. It can fall as well as rise.', Activity],
    ['Top-up or repayment', 'If the value falls, the lender may ask you to add units or repay part of the loan, as per its terms.', AlertTriangle],
    ['Pledged units are locked', 'You cannot sell or redeem pledged units until they are released.', Lock],
    ['Interest and charges', 'Rates, processing fees and other charges are shown before you accept an offer.', Eye],
    ['Repayment structure', 'Instalments, tenure and other terms depend on the lender’s product.', CalendarCheck],
    ['If a shortfall continues', 'If you do not meet a shortfall, the lender may sell pledged units to recover dues, as per the agreement.', ShieldCheck],
];
const FAQ_MF = [
    ['What is a loan against mutual funds?', 'A loan where you pledge eligible mutual fund units as security. Your units stay invested, and the lender marks a lien on them until the loan is repaid.'],
    ['Which mutual funds can I pledge?', 'Only schemes the lender accepts. Eligible schemes and fund categories are decided by the lender and its partners.'],
    ['Do I need to sell my units?', 'No. Your units are pledged, not sold. They stay invested, and their value continues to move with the market.'],
    ['Can I sell pledged units?', 'Not while they are pledged. They are released after the loan is repaid, as per the agreement.'],
    ['How much can I borrow?', 'The amount depends on the lender’s assessment, including the eligible value of your pledged units. No amount is guaranteed before assessment.'],
    ['What happens if the market falls?', 'The value of your pledged units can fall. The lender may ask you to add units or repay part of the loan, as per its terms.'],
    ['Who can apply?', 'Investors who hold eligible mutual fund units and complete KYC and verification. Criteria are set by the lender.'],
    ['What documents are needed?', 'Usually identity and KYC documents, bank details and your mutual fund holding details. The lender confirms the exact list.'],
];

const css = `
@keyframes mf-ring{0%{transform:scale(.7);opacity:.45}100%{transform:scale(1.6);opacity:0}}
.mf-ring{animation:mf-ring 3.2s ease-out infinite}
@media (prefers-reduced-motion:reduce){.mf-ring{animation:none}}
`;
const reduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const pos = (i, n) => `${((i + .5) / n) * 100}%`;
const money = v => v >= 1e5 ? `₹${+(v / 1e5).toFixed(2)} L` : `₹${Math.round(v).toLocaleString('en-IN')}`;
const T = (a, b) => <>{a} <span className="grad-text">{b}</span></>;
const Split = ({ text, grad, cls = 'pl-w' }) => text.split(' ').map((w, i) => (
    <span key={i} className="inline-block overflow-hidden align-bottom pb-[.1em] mr-[.25em]"><span className={`${cls} inline-block ${grad ? 'grad-text' : ''}`}>{w}</span></span>
));

/* ───────────── hero: portfolio snapshot (illustration) ───────────── */
const SERIES = [40, 46, 43, 52, 49, 58, 55, 64, 60, 70];
const ALLOC = [['Equity', 55, 'bg-brand'], ['Debt', 30, 'bg-mint'], ['Hybrid', 15, 'bg-brand/40']];
const pts = SERIES.map((v, i) => [i * (300 / (SERIES.length - 1)), 95 - (v - 35) * 1.5]);
const LINE = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
function PortfolioPanel() {
    const root = useRef(null);
    useEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            const len = root.current.querySelector('.pf-line').getTotalLength();
            gsap.set('.pf-line', { strokeDasharray: len });
            gsap.timeline({ repeat: -1, repeatDelay: 1.6 })
                .fromTo('.pf-line', { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2.2, ease: 'power1.inOut' })
                .fromTo('.pf-area', { opacity: 0 }, { opacity: 1, duration: .6 }, '-=.6')
                .fromTo('.pf-seg', { scaleX: 0 }, { scaleX: 1, duration: .7, stagger: .12, ease: 'power2.out', transformOrigin: '0% 50%' }, '-=1.2');
            gsap.to('.pf-float', { y: -8, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: .6 } });
        }, root);
        return () => ctx.revert();
    }, []);
    return <div ref={root} className="relative px-2 sm:px-6 py-4">
        <div className="glass rounded-[28px] p-5 md:p-6 shadow-2xl shadow-brand/10">
            <div className="flex items-center justify-between"><b className="text-sm">Portfolio snapshot</b><span className="chip !py-0.5">Illustration</span></div>
            <p className="mt-4 text-xs font-bold text-mute">Sample market movement</p>
            <svg viewBox="0 0 300 100" className="mt-2 w-full h-28 text-brand dark:text-mint" role="img" aria-label="Sample line chart of a portfolio value moving up and down over time" preserveAspectRatio="none">
                <path className="pf-area" d={`${LINE} L300 100 L0 100 Z`} fill="currentColor" opacity=".12" />
                <path className="pf-line" d={LINE} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <p className="mt-5 text-xs font-bold text-mute">Sample allocation</p>
            <div className="mt-2 flex gap-1 h-3 overflow-hidden rounded-full" aria-hidden="true">{ALLOC.map(([l, w, c]) => <span key={l} className={`pf-seg h-full ${c}`} style={{ width: `${w}%` }} />)}</div>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-mute">{ALLOC.map(([l, , c]) => <li key={l} className="flex items-center gap-1.5"><i className={`w-2 h-2 rounded-full ${c}`} />{l}</li>)}</ul>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-brand/10 px-4 py-3">
                <span className="w-9 h-9 rounded-xl grad text-white grid place-items-center shrink-0"><Lock size={17} /></span>
                <span className="text-sm"><b className="block">Eligible units pledged</b><span className="text-xs text-mute">The units stay invested while pledged</span></span>
            </div>
        </div>
        <span className="pf-float absolute top-0 right-0 sm:right-2 z-10 glass rounded-full pl-2 pr-3.5 py-1.5 flex items-center gap-2 text-xs font-bold shadow-lg shadow-brand/10"><span className="w-6 h-6 rounded-full grad text-white grid place-items-center"><TrendingUp size={13} /></span>Stay invested</span>
        <span className="pf-float absolute bottom-0 left-0 sm:left-2 z-10 glass rounded-full pl-2 pr-3.5 py-1.5 flex items-center gap-2 text-xs font-bold shadow-lg shadow-brand/10"><span className="w-6 h-6 rounded-full grad text-white grid place-items-center"><Lock size={13} /></span>Digital pledge</span>
    </div>;
}

/* ───────────── pledge flow ───────────── */
function PledgeFlow() {
    const pk = useRef(null);
    const [a, setA] = useState(0);
    const n = FLOW.length;
    useEffect(() => {
        if (reduced()) { setA(n - 1); gsap.set(pk.current, { left: pos(n - 1, n) }); return; }
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
        tl.call(() => setA(0)).set(pk.current, { left: pos(0, n) }).to({}, { duration: 1.1 });
        for (let i = 1; i < n; i++) { tl.to(pk.current, { left: pos(i, n), duration: 1, ease: 'power2.inOut' }).call(() => setA(i)).to({}, { duration: 1.2 }); }
        return () => tl.kill();
    }, [n]);
    return <div className="relative max-w-4xl mx-auto">
        <div className="absolute top-6 h-0.5 bg-line" style={{ left: pos(0, n), right: pos(0, n) }} />
        <div className="absolute top-6 h-0.5 bg-brand transition-[width] duration-700" style={{ left: pos(0, n), width: `${a / n * 100}%` }} />
        <span ref={pk} aria-hidden="true" className="absolute top-[18px] z-20 w-3 h-3 -ml-1.5 rounded-full bg-mint shadow-[0_0_0_4px_rgba(0,200,140,.2)]" style={{ left: pos(0, n) }} />
        <ol className="relative z-10 grid grid-cols-3">
            {FLOW.map(({ icon: I, label, sub }, i) => <li key={label} className="text-center px-1">
                <span className={`mx-auto w-12 h-12 rounded-2xl border grid place-items-center transition-colors duration-300 ${i <= a ? 'grad border-transparent text-white' : 'bg-bg border-line text-mute'}`}><I size={22} /></span>
                <b className="block mt-2 text-sm md:text-base">{label}</b>
                <span className="block mt-0.5 text-xs md:text-sm text-mute">{sub}</span>
            </li>)}
        </ol>
    </div>;
}

/* ───────────── market movement explainer ───────────── */
function MarketSim() {
    const [c, setC] = useState(0);
    const base = 1000000, loan = 300000, val = base * (1 + c / 100);
    return <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-12 items-center">
        <div data-pl>
            <p className="text-sm md:text-base text-mute max-w-md">Pledged units stay invested, so their value follows the market. Move the slider to see how a change in value affects the cushion behind your loan.</p>
            <p className="mt-4 flex gap-2 items-start text-sm text-mute max-w-md"><Info size={16} className="mt-0.5 shrink-0 text-brand dark:text-mint" />Hypothetical example with sample numbers. Actual terms are set by the lender.</p>
        </div>
        <div data-pl className="glass rounded-[28px] p-5 md:p-6 shadow-2xl shadow-brand/10">
            <div className="flex items-center justify-between"><b className="text-sm">If the market moves</b><span className="chip !py-0.5">Illustration</span></div>
            <div className="mt-4">
                <div className="flex justify-between text-sm font-bold"><label htmlFor="mf-c">Change in value of pledged units</label><span className={`tabular-nums ${c < 0 ? 'text-rose-500' : 'text-brand dark:text-mint'}`}>{c > 0 ? '+' : ''}{c}%</span></div>
                <input id="mf-c" type="range" min="-40" max="20" step="5" value={c} onChange={e => setC(+e.target.value)} style={{ '--p': ((c + 40) / 60 * 100) + '%' }} className="w-full" />
            </div>
            <div className="mt-4 grid gap-4">
                <div><div className="flex justify-between text-xs font-semibold text-mute"><span>Value of pledged units</span><b className="text-fg tabular-nums">{money(val)}</b></div>
                    <div className="mt-1.5 h-3 rounded-full bg-line/50 overflow-hidden"><div className="h-full rounded-full grad transition-[width] duration-500" style={{ width: `${Math.min(100, val / (base * 1.2) * 100)}%` }} /></div></div>
                <div><div className="flex justify-between text-xs font-semibold text-mute"><span>Loan outstanding</span><b className="text-fg tabular-nums">{money(loan)}</b></div>
                    <div className="mt-1.5 h-3 rounded-full bg-line/50 overflow-hidden"><div className="h-full rounded-full bg-brand/40" style={{ width: `${loan / (base * 1.2) * 100}%` }} /></div></div>
            </div>
            <p key={c < 0} className="mt-4 text-sm font-semibold">{c < 0 ? 'A fall in value shrinks the cushion. The lender may ask you to add units or repay part of the loan, as per its terms.' : 'Value can rise, but gains are not guaranteed and can reverse.'}</p>
        </div>
    </div>;
}

/* ───────────── journey: sticky headline + scroll-filled steps ───────────── */
function Steps() {
    const wrap = useRef(null), fill = useRef(null);
    const [act, setAct] = useState(0);
    useEffect(() => {
        const set = p => { fill.current.style.transform = `scaleY(${p})`; setAct(Math.min(3, Math.floor(p * 4))); };
        if (reduced()) { set(1); return; }
        set(0);
        const st = ScrollTrigger.create({ trigger: wrap.current, start: 'top 65%', end: 'bottom 65%', scrub: true, onUpdate: s => set(s.progress) });
        return () => st.kill();
    }, []);
    return <ol ref={wrap} className="relative">
        <span aria-hidden="true" className="absolute left-5 top-5 bottom-5 w-0.5 bg-line" />
        <span ref={fill} aria-hidden="true" className="absolute left-5 top-5 bottom-5 w-0.5 bg-brand origin-top" style={{ transform: 'scaleY(0)' }} />
        {JOURNEY.map(([t, d], i) => <li key={t} className="relative pl-16 py-5 md:py-7">
            <span className={`absolute left-0 top-5 md:top-7 w-10 h-10 rounded-full grid place-items-center font-extrabold text-sm transition-colors duration-500 ${i <= act ? 'grad text-white' : 'bg-bg border border-line text-mute'}`}>{i + 1}</span>
            <h3 className={`text-xl md:text-2xl font-extrabold transition-opacity duration-500 ${i <= act ? '' : 'opacity-50'}`}>{t}</h3>
            <p className="mt-1.5 text-sm md:text-base text-mute">{d}</p>
        </li>)}
    </ol>;
}

/* ───────────── page ───────────── */
export default function LoanAgainstMutualFundsPage() {
    const root = useRef(null);
    useEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            gsap.from('.pl-w', { yPercent: 115, duration: .85, stagger: .05, ease: 'power3.out', delay: .1 });
            gsap.from('.pl-in', { y: 24, opacity: 0, duration: .7, stagger: .12, delay: .55, ease: 'power3.out' });
            gsap.set('[data-pl]', { opacity: 0, y: 28 });
            ScrollTrigger.batch('[data-pl]', { start: 'top 90%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .7, stagger: .1, ease: 'power3.out', overwrite: true }) });
            gsap.from('.cta-w', { yPercent: 115, duration: .8, stagger: .05, ease: 'power3.out', scrollTrigger: { trigger: '.mf-cta', start: 'top 85%', once: true } });
        }, root);
        const t = setTimeout(() => ScrollTrigger.refresh(), 400);
        return () => { clearTimeout(t); ctx.revert(); };
    }, []);

    return <div ref={root} className="overflow-x-clip">
        <style>{css}</style>

        {/* 01 hero */}
        <LoanHero chip="Loan Against Mutual Funds"
            title={<><Split text="Access Funds" /> <Split text="Without Selling Your Investments." grad /></>}
            sub="Pledge eligible mutual fund units as security and borrow against them. Apply online, complete digital verification, and track your application at every step."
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
            <PortfolioPanel />
        </LoanHero>

        {/* 02 pledge flow */}
        <Section id="pledge" eyebrow="How pledging works" title={T('Pledge Your Units,', 'Don’t Sell Them')} sub="Your units are pledged as security, not sold. They stay invested while the loan is active." className="bg-card/30">
            <PledgeFlow />
            <p className="mt-8 text-center text-sm text-mute">Pledged units cannot be sold or redeemed until they are released after the loan is repaid.</p>
        </Section>

        {/* 03 compare */}
        <Section id="compare" eyebrow="Why borrow against funds" title={T('Selling Units', 'or Pledging Them?')} sub="Two ways to raise money from your mutual funds, and what each means for you.">
            <div className="border-t border-line">
                <div className="hidden sm:grid sm:grid-cols-[170px_1fr_1fr] gap-x-6 py-3 text-xs font-bold uppercase tracking-wider">
                    <span />
                    <span className="text-mute">Selling units</span>
                    <span className="grad-text">Loan against mutual funds</span>
                </div>
                {COMPARE.map(([l, a, b]) => <div key={l} data-pl className="grid grid-cols-2 sm:grid-cols-[170px_1fr_1fr] gap-x-6 gap-y-2 py-4 md:py-5 border-t border-line">
                    <b className="col-span-2 sm:col-span-1 text-lg font-extrabold">{l}</b>
                    <p className="text-sm md:text-base text-mute"><span className="sm:hidden block mb-1 text-[10px] font-bold uppercase tracking-wider">Selling units</span>{a}</p>
                    <p className="text-sm md:text-base font-semibold"><span className="sm:hidden block mb-1 text-[10px] font-bold uppercase tracking-wider text-brand dark:text-mint">Pledging</span>{b}</p>
                </div>)}
            </div>
        </Section>

        {/* 04 eligible funds */}
        <Section id="funds" eyebrow="Eligible funds" title={T('Which Funds', 'Can You Pledge?')} className="bg-card/30">
            <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-14 items-start">
                <div data-pl>
                    <p className="text-sm md:text-base text-mute max-w-md">Not every scheme can be pledged. The lender decides which schemes it accepts, and the amount depends on the lender’s assessment of the eligible value of your units.</p>
                    <ContactButton className="btn-p site-button mt-5">Check With Our Team<ButtonArrow /></ContactButton>
                </div>
                <div className="border-b border-line">{FUNDS.map(([t, d, I]) => <div key={t} data-pl className="group flex gap-4 items-center border-t border-line py-4 md:py-5 transition-colors duration-300 hover:bg-brand/5 md:px-3">
                    <span className="w-11 h-11 rounded-2xl bg-brand/10 text-brand dark:text-mint grid place-items-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"><I size={20} /></span>
                    <div className="flex-1"><h3 className="text-lg font-extrabold">{t}</h3><p className="text-sm text-mute">{d}</p></div>
                    <span className="hidden sm:inline text-[11px] font-bold text-mute border border-line rounded-full px-2.5 py-1 whitespace-nowrap">Lender decides</span>
                </div>)}</div>
            </div>
        </Section>

        {/* 05 market explainer */}
        <Section id="market" eyebrow="Understand the risk" title={T('When the Market', 'Moves')}>
            <MarketSim />
        </Section>

        {/* 06 journey */}
        <Section id="how" eyebrow="How it works" title={T('From Application', 'to Funds')} sub="Timelines depend on the lender and your verification." className="bg-card/30">
            <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6 lg:gap-14 items-start">
                <div className="lg:sticky lg:top-28">
                    <p className="text-sm md:text-base text-mute max-w-md">Four steps, all online. Your units stay in your name, and a lien is marked while the loan is active.</p>
                    <ContactButton className="btn-p site-button mt-5">Start Your Application<ButtonArrow /></ContactButton>
                </div>
                <Steps />
            </div>
        </Section>

        {/* 07 know the details */}
        <Section id="know" eyebrow="Before you borrow" title={T('Know the Details,', 'Borrow with Confidence')}>
            <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
                {KNOW.map(([t, d, I]) => <div key={t} data-pl className="border-t border-line py-5">
                    <I size={22} strokeWidth={1.8} className="text-brand dark:text-mint" />
                    <dt className="mt-3 text-lg font-extrabold">{t}</dt>
                    <dd className="mt-1 text-sm text-mute">{d}</dd>
                </div>)}
            </dl>
            <p className="mt-2 flex gap-2 items-start text-sm text-mute max-w-3xl"><Info size={16} className="mt-0.5 shrink-0 text-brand dark:text-mint" />Mutual fund investments are subject to market risks. Read your loan agreement and scheme documents carefully.</p>
        </Section>

        {/* 08 faq */}
        <Faq items={FAQ_MF} id="mffaq" title="Loan Against Mutual Funds FAQs" bg />
        {/* <div className="max-w-3xl mx-auto px-4 pb-4"><Disclaimer>{DISCLAIMER}</Disclaimer></div> */}

        {/* 09 final CTA */}
        {/* <section className="py-6 md:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="mf-cta relative overflow-hidden rounded-[28px] bg-night text-white text-center px-6 py-12 md:py-16">
                    {[0, 1].map(i => <span key={i} aria-hidden="true" className="mf-ring absolute left-1/2 top-1/2 -ml-36 -mt-36 w-72 h-72 rounded-full border border-mint/40" style={{ animationDelay: `${i * 1.6}s` }} />)}
                    <div className="relative">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight"><Split cls="cta-w" text="Ready to Borrow Against" /> <Split cls="cta-w" grad text="Your Mutual Funds?" /></h2>
                        <p className="mt-3 text-white/75 md:text-lg">Talk to our team about eligible schemes and your next steps.</p>
                        <ContactButton className="btn-p site-button mt-6">Apply Now<ButtonArrow /></ContactButton>
                    </div>
                </div>
            </div>
        </section> */}
    </div>;
}