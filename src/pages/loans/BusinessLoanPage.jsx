// src/pages/loans/BusinessLoanPage.jsx
// Business Loan: hero dashboard + use-of-funds tabs + split "why" + who/documents + staggered journey
// + EMI calculator + borrowing tips + FAQ + final CTA. React + Tailwind + GSAP.
// Same tokens/sizes as PersonalLoanPage (Section, LoanHero, btn-p/site-button, grad-text, text-sm/base body).
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Calculator, Check, Info, Wallet, Wrench, Package, TrendingUp, Receipt, ShieldCheck, Smartphone, FileText, CalendarCheck, Eye, Activity, LifeBuoy, UserCheck, Building2, Landmark, Upload, Banknote } from 'lucide-react';
import ButtonArrow from '../../components/ButtonArrow';
import { Section } from '../../components/ui';
import { Faq } from '../../components/sections';
import { DISCLAIMER } from '../../loanData';
import { LoanHero, Disclaimer, ContactButton } from '../../components/loans/LoanKit';
import EmiCalc from '../../components/loans/EmiCalc';

gsap.registerPlugin(ScrollTrigger);

/* ───────────── content (yahin se text badlo) ───────────── */
const HILITES = [['Application', 'Fully digital'], ['Documents', 'Upload online'], ['Status', 'Track in real time'], ['Charges', 'Shown before you accept']];
const TABS = [
    ['Working capital', Wallet, 'Keep day-to-day operations running smoothly.', ['Cover salaries, rent and utilities between receivables', 'Smooth out seasonal ups and downs', 'Avoid delaying supplier payments']],
    ['Equipment and machinery', Wrench, 'Upgrade the tools your business depends on.', ['Buy or replace machinery and equipment', 'Modernise your workspace or production line', 'Spread the cost over your chosen tenure']],
    ['Inventory and stock', Package, 'Be ready when demand picks up.', ['Stock up ahead of busy seasons', 'Buy in larger quantities from suppliers', 'Keep shelves and warehouses full']],
    ['Business expansion', TrendingUp, 'Take the next step in growing your business.', ['Open a new outlet or location', 'Hire and train a bigger team', 'Add products, services or markets']],
    ['Operating expenses', Receipt, 'Handle running costs without disrupting cash flow.', ['Manage marketing and day-to-day overheads', 'Bridge payment gaps from customers', 'Plan expenses with predictable instalments']],
];
const WHY = [
    ['Digital application', 'Apply and share documents online, with no branch visits.', Smartphone],
    ['Simple documentation', 'Submit only what is needed to assess your application.', FileText],
    ['Flexible repayment', 'Choose a tenure that fits your business cash flow.', CalendarCheck],
    ['Transparent charges', 'Interest, fees and other charges are shown before you accept.', Eye],
    ['Real-time tracking', 'Follow your application status at every stage.', Activity],
    ['Support when you need it', 'Reach our team for help with your application or repayment.', LifeBuoy],
];
const WHO = ['Proprietorships', 'Partnerships', 'Private limited companies', 'Self-employed professionals', 'Traders and retailers', 'Manufacturers', 'Service providers'];
const DOCS = [
    ['Identity and KYC', 'PAN card, Aadhaar or another valid ID of the owners or directors.', UserCheck],
    ['Business proof', 'Registration, GST or Udyam certificate, as applicable.', Building2],
    ['Financial records', 'Bank statements, and income or financial statements as requested.', Landmark],
];
const JOURNEY = [
    ['Apply online', 'Share your business details and funding requirement.', Smartphone],
    ['Upload documents', 'Submit KYC and business papers digitally.', Upload],
    ['Review and offer', 'The lender reviews your application and shares an offer, with charges shown upfront.', FileText],
    ['Get funded', 'On approval and acceptance, funds are disbursed as per the agreed terms.', Banknote],
];
const TIPS = [
    ['Know your cash flow', 'Borrow an amount your business can comfortably repay from its regular income.'],
    ['Compare the full cost', 'Look at interest, processing fees and other charges, not just the instalment.'],
    ['Read the agreement', 'Check prepayment terms, penalties and what happens if a payment is missed.'],
    ['Keep records ready', 'Up-to-date bank statements and filings help the lender assess your application.'],
];
const FAQ_BL = [
    ['Who can apply for a business loan?', 'Business owners and self-employed professionals with a verifiable source of income. Eligibility criteria are set by the lender and confirmed after verification.'],
    ['What can I use a business loan for?', 'Typically working capital, equipment, inventory, expansion and operating expenses. The lender confirms the permitted end uses.'],
    ['What documents do I need?', 'Usually identity and KYC documents, business proof such as registration, GST or Udyam certificate, and bank statements. The lender confirms the exact list.'],
    ['Is approval guaranteed?', 'No. Approval, interest rate and terms are decided by the lender after reviewing your application.'],
    ['Are there any charges?', 'Applicable interest, processing fees and other charges are shown clearly before you accept an offer.'],
    ['Can I track my application?', 'Yes. You can follow your application status in real time from the Track Application page.'],
    ['Can I repay early?', 'Part-payment and foreclosure terms are set out in your loan agreement. Check them before you accept.'],
];

const css = `
@keyframes bl-ring{0%{transform:scale(.7);opacity:.45}100%{transform:scale(1.6);opacity:0}}
@keyframes bl-pop{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes bl-prog{from{width:0}to{width:100%}}
.bl-pop{animation:bl-pop .4s ease-out both}
.bl-prog{animation:bl-prog 5s linear forwards}
.bl-ring{animation:bl-ring 3.2s ease-out infinite}
@media (prefers-reduced-motion:reduce){.bl-pop,.bl-prog,.bl-ring{animation:none}.bl-prog{width:100%}}
`;
const reduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const T = (a, b) => <>{a} <span className="grad-text">{b}</span></>;
const Split = ({ text, grad, cls = 'pl-w' }) => text.split(' ').map((w, i) => (
    <span key={i} className="inline-block overflow-hidden align-bottom pb-[.1em] mr-[.25em]"><span className={`${cls} inline-block ${grad ? 'grad-text' : ''}`}>{w}</span></span>
));

/* ───────────── hero dashboard (illustration) ───────────── */
const BARS = [38, 52, 44, 66, 58, 80, 72];
const USES = [['Working capital', 45, 'bg-brand'], ['Equipment', 30, 'bg-mint'], ['Inventory', 25, 'bg-brand/40']];
const STATUS = ['Submitted', 'Documents', 'Review', 'Funds'];
function BizDash() {
    const root = useRef(null);
    const [st, setSt] = useState(1);
    useEffect(() => {
        if (reduced()) return;
        const iv = setInterval(() => setSt(x => (x === 1 ? 2 : 1)), 2400);
        const ctx = gsap.context(() => {
            gsap.timeline({ repeat: -1, repeatDelay: 1.8 })
                .fromTo('.bd-bar', { scaleY: 0 }, { scaleY: 1, duration: .7, stagger: .09, ease: 'power3.out', transformOrigin: '50% 100%' })
                .fromTo('.bd-seg', { scaleX: 0 }, { scaleX: 1, duration: .8, stagger: .15, ease: 'power2.out', transformOrigin: '0% 50%' }, '-=.3')
                .to({}, { duration: 2 });
            gsap.to('.bd-float', { y: -8, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: .6 } });
        }, root);
        return () => { clearInterval(iv); ctx.revert(); };
    }, []);
    return <div ref={root} className="relative px-2 sm:px-6 py-4">
        <div className="glass rounded-[28px] p-5 md:p-6 shadow-2xl shadow-brand/10">
            <div className="flex items-center justify-between"><b className="text-sm">Business overview</b><span className="chip !py-0.5">Illustration</span></div>
            <p className="mt-4 text-xs font-bold text-mute">Cash flow</p>
            <div className="mt-2 flex items-end gap-2 h-24" aria-hidden="true">{BARS.map((h, i) => <span key={i} className={`bd-bar flex-1 rounded-t-lg ${i === BARS.length - 1 ? 'grad' : 'bg-brand/25'}`} style={{ height: `${h}%` }} />)}</div>
            <p className="mt-5 text-xs font-bold text-mute">Planned use of funds</p>
            <div className="mt-2 flex gap-1 h-3 overflow-hidden rounded-full" aria-hidden="true">{USES.map(([l, w, c]) => <span key={l} className={`bd-seg h-full ${c}`} style={{ width: `${w}%` }} />)}</div>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-mute">{USES.map(([l, , c]) => <li key={l} className="flex items-center gap-1.5"><i className={`w-2 h-2 rounded-full ${c}`} />{l}</li>)}</ul>
            <p className="mt-5 text-xs font-bold text-mute">Application status</p>
            <ol className="mt-3 relative grid grid-cols-4 gap-1">
                <span aria-hidden="true" className="absolute top-3.5 left-[12.5%] right-[12.5%] h-0.5 bg-line" />
                <span aria-hidden="true" className="absolute top-3.5 left-[12.5%] h-0.5 bg-brand transition-[width] duration-700" style={{ width: `${(st / 3) * 75}%` }} />
                {STATUS.map((s, i) => <li key={s} className="relative text-center">
                    <span className={`mx-auto w-7 h-7 rounded-full grid place-items-center text-[11px] font-extrabold transition-colors duration-500 ${i < st ? 'grad text-white' : i === st ? 'bg-bg border-2 border-brand text-brand' : 'bg-bg border border-line text-mute'}`}>{i < st ? <Check size={13} strokeWidth={3} /> : i + 1}</span>
                    <span className="block mt-1 text-[10px] font-semibold text-mute">{s}</span>
                </li>)}
            </ol>
        </div>
        <span className="bd-float absolute top-0 right-0 sm:right-2 z-10 glass rounded-full pl-2 pr-3.5 py-1.5 flex items-center gap-2 text-xs font-bold shadow-lg shadow-brand/10"><span className="w-6 h-6 rounded-full grad text-white grid place-items-center"><Smartphone size={13} /></span>Digital application</span>
        <span className="bd-float absolute bottom-0 left-0 sm:left-2 z-10 glass rounded-full pl-2 pr-3.5 py-1.5 flex items-center gap-2 text-xs font-bold shadow-lg shadow-brand/10"><span className="w-6 h-6 rounded-full grad text-white grid place-items-center"><Eye size={13} /></span>Charges shown upfront</span>
    </div>;
}

/* ───────────── use-of-funds tabs ───────────── */
function Uses() {
    const [i, setI] = useState(0);
    const [auto, setAuto] = useState(true);
    useEffect(() => {
        if (!auto || reduced()) return;
        const t = setTimeout(() => setI(x => (x + 1) % TABS.length), 5000);
        return () => clearTimeout(t);
    }, [i, auto]);
    const [t, I, lead, pts] = TABS[i];
    return <div className="grid md:grid-cols-[280px_1fr] gap-4 md:gap-8 items-stretch">
        <div role="tablist" aria-label="Uses of a business loan" className="flex md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-1 -mx-4 px-4 md:mx-0 md:px-0">
            {TABS.map(([n, Ic], k) => <button key={n} role="tab" id={`bl-t${k}`} aria-selected={i === k} aria-controls="bl-panel" onClick={() => { setAuto(false); setI(k); }} className={`relative overflow-hidden shrink-0 flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition-colors ${i === k ? 'grad text-white' : 'border border-line text-mute hover:text-fg'}`}>
                <Ic size={18} />{n}
                {i === k && auto && !reduced() && <span key={i} aria-hidden="true" className="bl-prog absolute left-0 bottom-0 h-0.5 bg-white/80" />}
            </button>)}
        </div>
        <div key={i} id="bl-panel" role="tabpanel" aria-labelledby={`bl-t${i}`} className="bl-pop relative overflow-hidden glass rounded-[28px] p-6 md:p-8">
            <I aria-hidden="true" size={170} strokeWidth={1} className="absolute -right-6 -bottom-6 text-brand/10" />
            <div className="relative">
                <span className="w-14 h-14 rounded-2xl grad text-white grid place-items-center"><I size={26} /></span>
                <h3 className="mt-4 text-xl md:text-2xl font-extrabold">{t}</h3>
                <p className="mt-1.5 text-sm md:text-base text-mute">{lead}</p>
                <ul className="mt-5 grid gap-2.5 border-t border-line pt-5">{pts.map(x => <li key={x} className="flex gap-3 items-start text-sm md:text-base font-semibold"><span className="mt-0.5 w-5 h-5 rounded-full grad text-white grid place-items-center shrink-0"><Check size={12} strokeWidth={3} /></span>{x}</li>)}</ul>
                <p className="mt-5 text-xs text-mute">Permitted end uses are decided by the lender.</p>
            </div>
        </div>
    </div>;
}

/* ───────────── page ───────────── */
export default function BusinessLoanPage() {
    const root = useRef(null);
    useEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            gsap.from('.pl-w', { yPercent: 115, duration: .85, stagger: .05, ease: 'power3.out', delay: .1 });
            gsap.from('.pl-in', { y: 24, opacity: 0, duration: .7, stagger: .12, delay: .55, ease: 'power3.out' });
            gsap.set('[data-pl]', { opacity: 0, y: 28 });
            ScrollTrigger.batch('[data-pl]', { start: 'top 90%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .7, stagger: .1, ease: 'power3.out', overwrite: true }) });
            gsap.from('.bl-line', { scaleX: 0, duration: .9, stagger: .3, ease: 'power2.out', scrollTrigger: { trigger: '#how', start: 'top 70%', once: true } });
            gsap.from('.cta-w', { yPercent: 115, duration: .8, stagger: .05, ease: 'power3.out', scrollTrigger: { trigger: '.bl-cta', start: 'top 85%', once: true } });
        }, root);
        const t = setTimeout(() => ScrollTrigger.refresh(), 400);
        return () => { clearTimeout(t); ctx.revert(); };
    }, []);

    return <div ref={root} className="overflow-x-clip">
        <style>{css}</style>

        {/* 01 hero */}
        <LoanHero chip="Business Loan"
            title={<><Split text="Funding That Keeps" /> <Split text="Your Business Moving." grad /></>}
            sub="Get a business loan for working capital, equipment, inventory or expansion. Apply online, upload documents digitally, and track your application at every step."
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
            <BizDash />
        </LoanHero>

        {/* 02 uses: tabs */}
        <Section id="uses" eyebrow="Use of funds" title={T('What Will You', 'Grow Next?')} sub="One loan, many ways to move your business forward." className="bg-card/30"><Uses /></Section>

        {/* 03 why: gradient panel + plain items */}
        <Section id="why" eyebrow="Why Creditfly" title={T('Built Around', 'How Businesses Run')}>
            <div className="grid lg:grid-cols-[5fr_8fr] gap-6 lg:gap-12 items-stretch">
                <div data-pl className="relative overflow-hidden rounded-[28px] grad text-white p-6 md:p-8 flex flex-col justify-end min-h-[220px]">
                    {[0, 1].map(k => <span key={k} aria-hidden="true" className="bl-ring absolute -right-10 -top-10 w-56 h-56 rounded-full border border-white/30" style={{ animationDelay: `${k * 1.6}s` }} />)}
                    <Building2 aria-hidden="true" size={110} strokeWidth={1.2} className="absolute right-5 top-5 text-white/25" />
                    <p className="relative text-xs font-bold uppercase tracking-wider text-white/80">Business Loan</p>
                    <p className="relative mt-2 text-2xl md:text-3xl font-extrabold leading-tight">Less paperwork. More time for your business.</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-x-8">
                    {WHY.map(([t, d, I]) => <div key={t} data-pl className="group flex gap-4 items-start border-t border-line py-4 md:py-5 transition-colors duration-300 hover:bg-brand/5 md:px-2">
                        <span className="w-10 h-10 rounded-xl bg-brand/10 text-brand dark:text-mint grid place-items-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"><I size={19} /></span>
                        <div><h3 className="text-lg font-extrabold">{t}</h3><p className="mt-0.5 text-sm text-mute">{d}</p></div>
                    </div>)}
                </div>
            </div>
        </Section>

        {/* 04 who + documents */}
        <Section id="eligibility" eyebrow="Eligibility information" title={T('Who Can Apply', 'and What You Need')} sub="Criteria vary by lending partner and are set by the lender." className="bg-card/30">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
                <div data-pl>
                    <h3 className="text-lg font-extrabold">Businesses that may apply</h3>
                    <ul className="mt-4 flex flex-wrap gap-2">{WHO.map(x => <li key={x} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm font-semibold"><Check size={14} strokeWidth={3} className="text-brand dark:text-mint" />{x}</li>)}</ul>
                    <p className="mt-4 text-sm text-mute">A steady, verifiable source of business income and a healthy repayment history are assessed by the lender. Approval is not guaranteed.</p>
                    <ContactButton className="btn-p site-button mt-5">Contact Us<ButtonArrow /></ContactButton>
                </div>
                <div>
                    <h3 className="text-lg font-extrabold">Documents you may need</h3>
                    <div className="mt-4">{DOCS.map(([t, d, I]) => <div key={t} data-pl className="flex gap-4 items-start border-t border-line py-4">
                        <span className="w-10 h-10 rounded-xl bg-brand/10 text-brand dark:text-mint grid place-items-center shrink-0"><I size={19} /></span>
                        <div><h4 className="font-extrabold">{t}</h4><p className="mt-0.5 text-sm text-mute">{d}</p></div>
                    </div>)}</div>
                    <p className="border-t border-line pt-3 text-xs text-mute">The lender confirms the exact list.</p>
                </div>
            </div>
        </Section>

        {/* 05 journey: staircase */}
        <Section id="how" eyebrow="How it works" title={T('From Application', 'to Funds')} sub="Four steps. Timelines depend on the lender and your documents.">
            <ol className="grid md:grid-cols-4 gap-x-6 gap-y-8 md:pb-24">
                {JOURNEY.map(([t, d, I], i) => <li key={t} data-pl className={`relative pt-5 ${['md:mt-0', 'md:mt-8', 'md:mt-16', 'md:mt-24'][i]}`}>
                    <span aria-hidden="true" className="absolute top-0 left-0 right-0 h-0.5 bg-line" />
                    <span aria-hidden="true" className="bl-line absolute top-0 left-0 right-0 h-0.5 bg-brand origin-left" />
                    <div className="flex items-center gap-3">
                        <span className="w-11 h-11 rounded-2xl grad text-white grid place-items-center shrink-0"><I size={20} /></span>
                        <span className="text-xs font-bold uppercase tracking-wider text-brand dark:text-mint">Step 0{i + 1}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-extrabold">{t}</h3>
                    <p className="mt-1 text-sm text-mute">{d}</p>
                </li>)}
            </ol>
            <div className="mt-2"><ContactButton className="btn-p site-button">Start Your Application<ButtonArrow /></ContactButton></div>
        </Section>

        {/* 06 emi */}
        <Section id="emi" eyebrow="EMI calculator" title={T('Plan Your', 'Repayments')} sub="Adjust amount, rate and tenure. Results update instantly." className="bg-card/30">
            <div data-r><EmiCalc /></div>
        </Section>

        {/* 07 tips */}
        <Section id="tips" eyebrow="Before you borrow" title={T('Borrow What Your', 'Business Can Repay')}>
            <div className="grid lg:grid-cols-[1fr_2fr] gap-6 lg:gap-12">
                <div data-pl className="border-l-2 border-brand pl-5 self-start">
                    <Info size={22} className="text-brand dark:text-mint" />
                    <p className="mt-2 text-sm md:text-base text-mute">Rates, charges and terms are set by the lender and shown to you before you accept. Read your loan agreement carefully.</p>
                </div>
                <div className="border-b border-line">{TIPS.map(([t, d], i) => <div key={t} data-pl className="flex gap-5 items-start border-t border-line py-4 md:py-5">
                    <span className="text-2xl md:text-3xl font-extrabold text-brand/30 w-9 shrink-0">{i + 1}</span>
                    <div><h3 className="text-lg font-extrabold">{t}</h3><p className="mt-1 text-sm md:text-base text-mute">{d}</p></div>
                </div>)}</div>
            </div>
        </Section>

        {/* 08 faq */}
        <Faq items={FAQ_BL} id="blfaq" title="Business Loan FAQs" bg />
        {/* <div className="max-w-3xl mx-auto px-4 pb-4"><Disclaimer>{DISCLAIMER}</Disclaimer></div> */}

        {/* 09 final CTA */}
        {/* <section className="py-6 md:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="bl-cta relative overflow-hidden rounded-[28px] bg-night text-white text-center px-6 py-12 md:py-16">
                    <span aria-hidden="true" className="absolute -top-24 left-1/2 -translate-x-1/2 w-[28rem] h-56 rounded-full bg-brand/30 blur-3xl" />
                    <div className="relative">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight"><Split cls="cta-w" text="Ready to Grow" /> <Split cls="cta-w" grad text="Your Business?" /></h2>
                        <p className="mt-3 text-white/75 md:text-lg">Talk to our team about your funding needs and next steps.</p>
                        <ContactButton className="btn-p site-button mt-6">Apply Now<ButtonArrow /></ContactButton>
                    </div>
                </div>
            </div>
        </section> */}
    </div>;
}