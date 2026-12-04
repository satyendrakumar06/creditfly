// src/pages/loans/TwoWheelerLoanPage.jsx
// Two Wheeler Loan: ride estimator hero + vehicle types strip + "road" benefits + EMI calculator
// + documents checklist + scroll-driven ride journey + before-you-borrow + FAQ + final CTA. React + Tailwind + GSAP.
// Same tokens/sizes as the other loan pages (Section, LoanHero, btn-p/site-button, grad-text, text-sm/base body).
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calculator, Check, Info, Bike, Wind, Gauge, Zap, Smartphone, FileText, CalendarCheck, Eye, Activity, LifeBuoy, Upload, Banknote, Wallet, Receipt, ShieldCheck, AlertTriangle } from 'lucide-react';
import ButtonArrow from '../../components/ButtonArrow';
import { Section } from '../../components/ui';
import { Faq } from '../../components/sections';
import { DISCLAIMER } from '../../loanData';
import { LoanHero, Disclaimer, ContactButton } from '../../components/loans/LoanKit';
import EmiCalc from '../../components/loans/EmiCalc';

gsap.registerPlugin(ScrollTrigger);

/* ───────────── content (yahin se text badlo) ───────────── */
const HILITES = [['Apply', 'Fully online'], ['Repayment', 'Choose your tenure'], ['Status', 'Track in real time'], ['Charges', 'Shown before you accept']];
const RIDES = [
    ['Commuter bikes', 'For everyday rides to work and back.', Bike],
    ['Scooters', 'Easy, practical city riding.', Wind],
    ['Performance bikes', 'For riders who want more power.', Gauge],
    ['Electric two-wheelers', 'A greener way to get around.', Zap],
];
const WHY = [
    ['Digital application', 'Apply and upload documents online, with no branch visits.', Smartphone],
    ['Simple documentation', 'Submit only what is needed to assess your application.', FileText],
    ['Flexible tenure', 'Choose a repayment period that fits your monthly budget.', CalendarCheck],
    ['Transparent charges', 'Interest, fees and other charges are shown before you accept.', Eye],
    ['Real-time tracking', 'Follow your application status at every stage.', Activity],
    ['Support when you need it', 'Reach our team for help with your application or repayment.', LifeBuoy],
];
const WHO = ['Salaried individuals', 'Self-employed individuals', 'A steady, verifiable source of income', 'Valid identity and address proof'];
const DOCS = ['Identity proof (PAN, Aadhaar or another valid ID)', 'Address proof', 'Income proof, such as salary slips or ITR', 'Recent bank statements', 'Dealer quotation for the vehicle, where applicable'];
const JOURNEY = [
    ['Apply online', 'Share your details and the vehicle you want to finance.'],
    ['Upload documents', 'Submit KYC and income papers digitally.'],
    ['Review and offer', 'The lender reviews your application and shares an offer, with charges shown upfront.'],
    ['Ride away', 'On approval and acceptance, the loan is disbursed as per the lender’s process.'],
];
const KNOW = [
    ['Down payment', 'A higher down payment means a smaller amount to finance. The lender sets its requirement.', Wallet],
    ['Total cost', 'Compare interest, processing fees and other charges, not just the monthly instalment.', Receipt],
    ['Vehicle as security', 'The lender may place a charge on the vehicle until the loan is fully repaid, as per your agreement.', ShieldCheck],
    ['Missed instalments', 'Late payments can attract charges and affect your credit profile. Contact the lender early if you expect difficulty.', AlertTriangle],
];
const FAQ_TW = [
    ['Who can apply for a two-wheeler loan?', 'Salaried and self-employed individuals with a verifiable income. Eligibility criteria are set by the lender and confirmed after verification.'],
    ['Can I finance any two-wheeler?', 'The lender decides which makes, models and vehicle types are eligible.'],
    ['How much down payment is needed?', 'The down payment requirement is set by the lender and can vary by vehicle and applicant profile.'],
    ['What documents do I need?', 'Usually identity and address proof, income proof, bank statements and a dealer quotation where applicable. The lender confirms the exact list.'],
    ['Is approval guaranteed?', 'No. Approval, interest rate and terms are decided by the lender after reviewing your application.'],
    ['Are there any charges?', 'Applicable interest, processing fees and other charges are shown clearly before you accept an offer.'],
    ['Can I repay early?', 'Part-payment and foreclosure terms are set out in your loan agreement. Check them before you accept.'],
    ['Will my vehicle be pledged?', 'The lender may place a charge on the vehicle until the loan is repaid, as per your loan agreement.'],
];

const css = `
@keyframes tw-ring{0%{transform:scale(.7);opacity:.45}100%{transform:scale(1.6);opacity:0}}
.tw-ring{animation:tw-ring 3.2s ease-out infinite}
@media (prefers-reduced-motion:reduce){.tw-ring{animation:none}}
`;
const reduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const inr = v => '₹' + Number(v).toLocaleString('en-IN');
const T = (a, b) => <>{a} <span className="grad-text">{b}</span></>;
const Split = ({ text, grad, cls = 'pl-w' }) => text.split(' ').map((w, i) => (
    <span key={i} className="inline-block overflow-hidden align-bottom pb-[.1em] mr-[.25em]"><span className={`${cls} inline-block ${grad ? 'grad-text' : ''}`}>{w}</span></span>
));

/* ───────────── hero: ride estimator (illustration) ───────────── */
function RideEstimator() {
    const [price, setPrice] = useState(120000), [down, setDown] = useState(20000), [ten, setTen] = useState(36);
    const root = useRef(null);
    const d = Math.min(down, price), fin = price - d;
    useEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            gsap.fromTo('.rd-bike', { left: '0%' }, { left: '88%', duration: 4.2, ease: 'power1.inOut', repeat: -1, repeatDelay: .5 });
            gsap.to('.rd-float', { y: -8, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
        }, root);
        return () => ctx.revert();
    }, []);
    return <div ref={root} className="relative px-2 sm:px-6 py-4">
        <div className="glass rounded-[28px] p-5 md:p-6 shadow-2xl shadow-brand/10">
            <div className="flex items-center justify-between"><b className="text-sm">Ride estimator</b><span className="chip !py-0.5">Illustration</span></div>
            <div className="relative mt-4 h-12" aria-hidden="true">
                <span className="absolute left-0 right-0 top-1/2 border-t-2 border-dashed border-line" />
                <span className="rd-bike absolute top-1/2 -translate-y-1/2 w-10 h-10 rounded-full grad text-white grid place-items-center shadow-lg shadow-brand/30"><Bike size={20} /></span>
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full border-2 border-brand text-brand grid place-items-center"><Check size={14} strokeWidth={3} /></span>
            </div>
            <div className="mt-2">
                <div className="flex justify-between text-sm font-bold"><label htmlFor="tw-price">Vehicle price</label><span className="text-brand dark:text-mint tabular-nums">{inr(price)}</span></div>
                <input id="tw-price" type="range" min="30000" max="1500000" step="5000" value={price} onChange={e => setPrice(+e.target.value)} style={{ '--p': ((price - 3e4) / 147e4 * 100) + '%' }} className="w-full" />
            </div>
            <div className="mt-1">
                <div className="flex justify-between text-sm font-bold"><label htmlFor="tw-down">Down payment</label><span className="text-brand dark:text-mint tabular-nums">{inr(d)}</span></div>
                <input id="tw-down" type="range" min="0" max={price} step="5000" value={d} onChange={e => setDown(+e.target.value)} style={{ '--p': (d / price * 100) + '%' }} className="w-full" />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2"><span className="text-xs font-bold text-mute">Preferred tenure</span>
                {[12, 24, 36, 48].map(m => <button key={m} onClick={() => setTen(m)} aria-pressed={ten === m} className={`px-3 py-1.5 rounded-full text-xs font-bold ${ten === m ? 'bg-brand text-white' : 'glass text-mute'}`}>{m} mo</button>)}</div>
            <div className="mt-4 rounded-3xl grad text-white p-5">
                <p className="text-xs text-white/80">Amount to finance</p>
                <p className="text-4xl font-extrabold tracking-tight tabular-nums" aria-live="polite">{inr(fin)}</p>
                <p className="mt-1 text-xs text-white/80">Vehicle price minus down payment, over {ten} months</p>
            </div>
            <p className="mt-3 text-[11px] text-mute">Illustration only. The amount, rate and tenure offered are decided by the lender.</p>
        </div>
        <span className="rd-float absolute top-0 right-0 sm:right-2 z-10 glass rounded-full pl-2 pr-3.5 py-1.5 flex items-center gap-2 text-xs font-bold shadow-lg shadow-brand/10"><span className="w-6 h-6 rounded-full grad text-white grid place-items-center"><Smartphone size={13} /></span>Apply online</span>
    </div>;
}

/* ───────────── journey: bike rides down the line as you scroll ───────────── */
function Ride() {
    const wrap = useRef(null), bike = useRef(null), fill = useRef(null);
    const [act, setAct] = useState(0);
    useEffect(() => {
        const set = p => { bike.current.style.top = `calc(20px + (100% - 40px) * ${p})`; fill.current.style.transform = `scaleY(${p})`; setAct(Math.min(3, Math.floor(p * 4))); };
        if (reduced()) { set(1); return; }
        set(0);
        const st = ScrollTrigger.create({ trigger: wrap.current, start: 'top 65%', end: 'bottom 65%', scrub: true, onUpdate: s => set(s.progress) });
        return () => st.kill();
    }, []);
    return <div ref={wrap} className="relative max-w-3xl">
        <span aria-hidden="true" className="absolute left-5 top-5 bottom-5 w-0.5 bg-line" />
        <span ref={fill} aria-hidden="true" className="absolute left-5 top-5 bottom-5 w-0.5 bg-brand origin-top" style={{ transform: 'scaleY(0)' }} />
        <span ref={bike} aria-hidden="true" className="absolute left-0 z-10 w-10 h-10 -translate-y-1/2 rounded-full grad text-white grid place-items-center shadow-lg shadow-brand/30" style={{ top: '20px' }}><Bike size={20} /></span>
        <ol>
            {JOURNEY.map(([t, d], i) => <li key={t} className="relative pl-16 py-5 md:py-7">
                <span aria-hidden="true" className={`absolute left-[14px] top-[34px] md:top-[42px] w-3 h-3 rounded-full border-2 transition-colors duration-500 ${i <= act ? 'bg-brand border-brand' : 'bg-bg border-line'}`} />
                <p className="text-xs font-bold text-brand dark:text-mint">Step 0{i + 1}</p>
                <h3 className={`mt-1 text-xl md:text-2xl font-extrabold transition-opacity duration-500 ${i <= act ? '' : 'opacity-50'}`}>{t}</h3>
                <p className="mt-1.5 text-sm md:text-base text-mute">{d}</p>
            </li>)}
        </ol>
    </div>;
}

/* ───────────── page ───────────── */
export default function TwoWheelerLoanPage() {
    const root = useRef(null);
    useEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            gsap.from('.pl-w', { yPercent: 115, duration: .85, stagger: .05, ease: 'power3.out', delay: .1 });
            gsap.from('.pl-in', { y: 24, opacity: 0, duration: .7, stagger: .12, delay: .55, ease: 'power3.out' });
            gsap.set('[data-pl]', { opacity: 0, y: 28 });
            ScrollTrigger.batch('[data-pl]', { start: 'top 90%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .7, stagger: .1, ease: 'power3.out', overwrite: true }) });
            gsap.fromTo('.tw-roadfill', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#road', start: 'top 70%', end: 'bottom 70%', scrub: true } });
            gsap.from('.tw-tick', { scale: 0, duration: .4, stagger: .25, ease: 'back.out(3)', scrollTrigger: { trigger: '#docs', start: 'top 70%', once: true } });
            gsap.from('.cta-w', { yPercent: 115, duration: .8, stagger: .05, ease: 'power3.out', scrollTrigger: { trigger: '.tw-cta', start: 'top 85%', once: true } });
        }, root);
        const t = setTimeout(() => ScrollTrigger.refresh(), 400);
        return () => { clearTimeout(t); ctx.revert(); };
    }, []);

    return <div ref={root} className="overflow-x-clip">
        <style>{css}</style>

        {/* 01 hero */}
        <LoanHero chip="Two Wheeler Loan"
            title={<><Split text="Your Next Ride," /> <Split text="Within Easy Reach." grad /></>}
            sub="Finance your next two-wheeler with a simple digital application. Choose a tenure that fits your budget, upload documents online, and track your application at every step."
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
            <RideEstimator />
        </LoanHero>

        {/* 02 rides */}
        <Section id="rides" eyebrow="Choose your ride" title={T('Whatever You', 'Ride, We Fund.')} sub="Eligible vehicles are decided by the lender." className="bg-card/30">
            <div className="flex md:grid md:grid-cols-4 gap-3 md:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-2 -mx-4 px-4 md:mx-0 md:px-0">
                {RIDES.map(([t, d, I], i) => <div key={t} data-pl className={`group relative overflow-hidden snap-start shrink-0 w-[70%] sm:w-[45%] md:w-auto rounded-3xl p-5 md:p-6 min-h-[220px] md:min-h-[260px] flex flex-col justify-end text-white bg-gradient-to-br ${['from-brand to-mint', 'from-night to-brand', 'from-brand to-night', 'from-mint to-brand'][i]} transition-transform duration-500 md:hover:-translate-y-2`}>
                    <I aria-hidden="true" size={150} strokeWidth={1.1} className="absolute -right-8 -top-6 text-white/20 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-6" />
                    <span className="relative w-11 h-11 rounded-2xl bg-white/20 backdrop-blur grid place-items-center"><I size={22} /></span>
                    <h3 className="relative mt-3 text-lg md:text-xl font-extrabold">{t}</h3>
                    <p className="relative mt-1 text-sm text-white/85">{d}</p>
                </div>)}
            </div>
        </Section>

        {/* 03 why: road with alternating benefits */}
        <Section id="why" eyebrow="Why Creditfly" title={T('From Showroom', 'to Road, Smoothly')}>
            <ol id="road" className="relative max-w-4xl mx-auto">
                <span aria-hidden="true" className="absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 border-l-2 border-dashed border-line" />
                <span aria-hidden="true" className="tw-roadfill absolute left-5 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-brand origin-top" />
                {WHY.map(([t, d, I], i) => {
                    const left = i % 2 === 0;
                    return <li key={t} data-pl className={`relative pl-16 md:pl-0 md:w-1/2 pb-8 last:pb-0 ${left ? 'md:pr-12 md:text-right' : 'md:ml-auto md:pl-12'}`}>
                        <span className={`absolute left-0 top-0 w-10 h-10 rounded-full grad text-white grid place-items-center shadow-lg shadow-brand/20 ${left ? 'md:left-auto md:-right-5' : 'md:-left-5'}`}><I size={19} /></span>
                        <h3 className="text-lg md:text-xl font-extrabold pt-1.5">{t}</h3>
                        <p className="mt-1 text-sm md:text-base text-mute">{d}</p>
                    </li>;
                })}
            </ol>
        </Section>

        {/* 04 emi */}
        <Section id="emi" eyebrow="EMI calculator" title={T('Plan Your', 'Repayments')} sub="Adjust amount, rate and tenure. Results update instantly." className="bg-card/30">
            <div data-r><EmiCalc /></div>
        </Section>

        {/* 05 who + documents checklist */}
        <Section id="docs" eyebrow="Eligibility and documents" title={T('Get Your Papers', 'Ready Before You Ride')} sub="Criteria vary by lending partner and are set by the lender.">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-start">
                <div data-pl>
                    <h3 className="text-lg font-extrabold">Who can apply</h3>
                    <ul className="mt-4 grid gap-3">{WHO.map(x => <li key={x} className="flex gap-3 items-center text-sm md:text-base font-semibold"><span className="w-6 h-6 rounded-full grad text-white grid place-items-center shrink-0"><Check size={13} strokeWidth={3} /></span>{x}</li>)}</ul>
                    <p className="mt-4 text-sm text-mute">A healthy repayment history is assessed by the lender. Approval is not guaranteed.</p>
                    <ContactButton className="btn-p site-button mt-5">Contact Us<ButtonArrow /></ContactButton>
                </div>
                <div data-pl className="rounded-[28px] border border-dashed border-line p-5 md:p-7">
                    <div className="flex items-center justify-between"><h3 className="text-lg font-extrabold">Documents checklist</h3><FileText size={20} className="text-brand dark:text-mint" /></div>
                    <ul className="mt-4 divide-y divide-line">{DOCS.map(x => <li key={x} className="flex gap-3 items-center py-3 text-sm md:text-base"><span className="tw-tick w-6 h-6 rounded-md grad text-white grid place-items-center shrink-0"><Check size={14} strokeWidth={3} /></span>{x}</li>)}</ul>
                    <p className="mt-3 text-xs text-mute">The lender confirms the exact list.</p>
                </div>
            </div>
        </Section>

        {/* 06 journey */}
        <Section id="how" eyebrow="How it works" title={T('Four Steps to', 'Ride Away')} sub="Timelines depend on the lender and your documents." className="bg-card/30">
            <Ride />
            <div className="mt-4"><ContactButton className="btn-p site-button">Start Your Application<ButtonArrow /></ContactButton></div>
        </Section>

        {/* 07 before you borrow */}
        <Section id="tips" eyebrow="Before you borrow" title={T('Know Before', 'You Borrow')}>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 lg:divide-x divide-line border-y border-line">
                {KNOW.map(([t, d, I]) => <div key={t} data-pl className="py-5 lg:py-6 lg:px-6 first:lg:pl-0 last:lg:pr-0 border-b sm:border-b-0 border-line last:border-b-0">
                    <I size={24} strokeWidth={1.8} className="text-brand dark:text-mint" />
                    <h3 className="mt-3 text-lg font-extrabold">{t}</h3>
                    <p className="mt-1 text-sm text-mute">{d}</p>
                </div>)}
            </div>
            <p className="mt-4 flex gap-2 items-start text-sm text-mute max-w-3xl"><Info size={16} className="mt-0.5 shrink-0 text-brand dark:text-mint" />Rates, charges and terms are set by the lender and shown before you accept. Read your loan agreement carefully.</p>
        </Section>

        {/* 08 faq */}
        <Faq items={FAQ_TW} id="twfaq" title="Two Wheeler Loan FAQs" bg />
        {/* <div className="max-w-3xl mx-auto px-4 pb-4"><Disclaimer>{DISCLAIMER}</Disclaimer></div> */}

        {/* 09 final CTA */}
        {/* <section className="py-6 md:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="tw-cta relative overflow-hidden rounded-[28px] bg-night text-white text-center px-6 py-12 md:py-16">
                    {[0, 1].map(i => <span key={i} aria-hidden="true" className="tw-ring absolute left-1/2 top-1/2 -ml-36 -mt-36 w-72 h-72 rounded-full border border-mint/40" style={{ animationDelay: `${i * 1.6}s` }} />)}
                    <div className="relative">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight"><Split cls="cta-w" text="Ready to" /> <Split cls="cta-w" grad text="Ride?" /></h2>
                        <p className="mt-3 text-white/75 md:text-lg">Talk to our team about your two-wheeler loan and next steps.</p>
                        <ContactButton className="btn-p site-button mt-6">Apply Now<ButtonArrow /></ContactButton>
                    </div>
                </div>
            </div>
        </section> */}
    </div>;
}