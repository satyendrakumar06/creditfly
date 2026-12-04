// src/pages/loans/LoanAgainstPropertyPage.jsx
// Loan Against Property: hero visual + value panel + editorial benefits + bento collage + image-led property panels
// + eligibility infographic + 5-step timeline + "before you borrow" + FAQ + final CTA. React + Tailwind + GSAP.
// Same tokens/sizes as PersonalLoanPage (Section, LoanHero, btn-p/site-button, grad-text, text-sm/base body).
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Home, Building2, Banknote, Stethoscope, GraduationCap, Heart, Wallet, Store, Hammer, Info, ArrowRight, ShieldCheck, FileText, MapPin, Landmark, TrendingUp, Layers } from 'lucide-react';
import ButtonArrow from '../../components/ButtonArrow';
import { Section } from '../../components/ui';
import { Faq } from '../../components/sections';
import { DISCLAIMER } from '../../loanData';
import { LoanHero, Disclaimer, ContactButton } from '../../components/loans/LoanKit';

gsap.registerPlugin(ScrollTrigger);

/* ───────────── content (yahin se text badlo) ───────────── */
// Photos: put files at /public/images/loan-against-property/<key>.jpg  (keys used below). Gradient + icon shows until then.
const IMG = '/images/loan-against-property';
const HERO_CHIPS = [['Residential & commercial', Building2, 'top-4 -left-3 sm:-left-6'], ['Ownership retained', ShieldCheck, 'top-1/2 -right-3 sm:-right-6'], ['Lender terms apply', FileText, 'bottom-4 left-4 sm:left-8']];
const VALUE_POINTS = [
    ['Property value', 'The worth of your property, as assessed by the lender.', TrendingUp],
    ['Requested amount', 'The funding you need, within what the lender offers.', Banknote],
    ['Property type', 'Residential or commercial, each assessed on its own terms.', Home],
];
const WHY = [
    ['Property-backed borrowing', 'Pledge a residential or commercial property you own as security for the loan.', Landmark],
    ['Potential access to substantial funding', 'Property-backed loans can support larger needs than unsecured borrowing, subject to the lender’s assessment.', TrendingUp],
    ['Multiple permitted end uses', 'Use the funds for business, education, medical needs, renovation or other purposes the lender permits.', Layers],
    ['Repayment planning', 'Choose a tenure and instalment that suit your budget, within the lender’s offer.', FileText],
    ['Ownership and collateral responsibilities', 'You retain ownership, while the property stays pledged until the loan is repaid. Understand the obligations before you borrow.', ShieldCheck],
];
const BENTO = [
    ['Business expansion', Store, 'business', 'col-span-2 row-span-2 md:col-start-1 md:col-end-4 md:row-start-1 md:row-end-4', 'from-brand to-mint'],
    ['Education', GraduationCap, 'education', 'col-span-2 md:col-start-4 md:col-end-7 md:row-start-1 md:row-end-3', 'from-night to-brand'],
    ['Medical expenses', Stethoscope, 'medical', 'md:col-start-4 md:col-end-6 md:row-start-3 md:row-end-5', 'from-brand to-night'],
    ['Home renovation', Hammer, 'home', 'md:col-start-6 md:col-end-7 md:row-start-3 md:row-end-5', 'from-mint to-brand'],
    ['Wedding', Heart, 'wedding', 'md:col-start-1 md:col-end-3 md:row-start-4 md:row-end-5', 'from-brand to-night'],
    ['Debt consolidation', Wallet, 'debt', 'md:col-start-3 md:col-end-4 md:row-start-4 md:row-end-5', 'from-night to-brand'],
];
const PROPS = [
    ['Residential property', Home, 'residential', ['Independent house', 'Apartment', 'Other eligible residential properties']],
    ['Commercial property', Building2, 'commercial', ['Office space', 'Commercial building', 'Other eligible commercial properties']],
];
const FACTORS = [
    ['Property market value', 'The assessed value of the property.'],
    ['Property location', 'Where the property is situated.'],
    ['Ownership and documentation', 'Clear ownership and complete papers.'],
    ['Income and repayment capacity', 'Your ability to repay in instalments.'],
    ['Existing financial obligations', 'Current loans and commitments.'],
    ['Lender eligibility policies', 'Each lender sets its own criteria.'],
];
const JOURNEY = [
    ['Submit Application', 'Share your details and funding requirement.'],
    ['Share Required Documents', 'Provide identity, income and property papers.'],
    ['Property Valuation', 'The lender assesses the property.'],
    ['Lender Assessment', 'Your profile, documents and property are reviewed.'],
    ['Approval and Disbursal', 'On approval, funds are disbursed as per the agreed terms.'],
];
const KNOW = [
    ['Interest rates', 'Rates vary by lender and borrower profile. The applicable rate is shown before you accept an offer.'],
    ['Processing charges', 'Processing and other fees, where applicable, are disclosed in your offer.'],
    ['Repayment tenure', 'The tenure is chosen within the range the lender offers, and it affects your instalment.'],
    ['Prepayment conditions', 'Part-payment and foreclosure terms, and any charges, are set out in your loan agreement.'],
    ['Property collateral', 'Your property is pledged as security. You retain ownership, and the lender holds a charge on it until the loan is repaid.'],
    ['Repayment default risks', 'Missed repayments can lead to charges and affect your credit profile. If default continues, the lender may take action on the pledged property as per the agreement.'],
];
const FAQ_LAP = [
    ['What is a Loan Against Property?', 'A loan where you pledge a residential or commercial property you own as security. You repay in instalments, and the lender holds a charge on the property until the loan is repaid.'],
    ['Who can apply?', 'Salaried and self-employed individuals and businesses who own an eligible property. Eligibility criteria are set by the lender and confirmed after verification.'],
    ['Which properties are accepted?', 'Residential properties such as houses and apartments, and commercial properties such as offices and commercial buildings, may qualify. The lender decides which properties are acceptable.'],
    ['How is the loan amount decided?', 'The lender considers factors such as the property’s assessed value, your income and repayment capacity, and existing obligations. No amount is guaranteed before assessment.'],
    ['Can I continue using my property?', 'In many cases yes, but it depends on the property type and the lender’s terms. Check your loan agreement for any conditions.'],
    ['What documents are needed?', 'Typically identity and address proof, income documents, bank statements and property documents such as ownership papers. The lender confirms the exact list.'],
    ['How does property valuation work?', 'The lender arranges an assessment of the property’s value and checks its documents. The outcome influences the terms offered.'],
    ['What happens if I miss repayments?', 'Missed payments can lead to late charges and affect your credit score. Continued default can allow the lender to take action on the pledged property as per the agreement. Contact the lender early if you expect difficulty.'],
];

const css = `
@keyframes lp-ring{0%{transform:scale(.7);opacity:.45}100%{transform:scale(1.6);opacity:0}}
.lp-ring{animation:lp-ring 3.2s ease-out infinite}
@media (prefers-reduced-motion:reduce){.lp-ring{animation:none}}
`;
const reduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const money = v => v >= 1e7 ? `₹${+(v / 1e7).toFixed(2)} Cr` : `₹${+(v / 1e5).toFixed(1)} L`;
const T = (a, b) => <>{a} <span className="grad-text">{b}</span></>;

// headline split into words so GSAP can reveal them one by one
const Split = ({ text, grad, cls = 'pl-w' }) => text.split(' ').map((w, i) => (
    <span key={i} className="inline-block overflow-hidden align-bottom pb-[.1em] mr-[.25em]"><span className={`${cls} inline-block ${grad ? 'grad-text' : ''}`}>{w}</span></span>
));

// image with brand-gradient + icon fallback until the real photo exists
function Pic({ k, alt, icon: I, g = 'from-brand to-mint', className = '', eager, children, ...rest }) {
    return <div {...rest} className={`group relative overflow-hidden bg-gradient-to-br ${g} ${className}`}>
        <I aria-hidden="true" size={120} strokeWidth={1.1} className="absolute -right-5 -bottom-5 text-white/15" />
        <img src={`${IMG}/${k}.jpg`} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={e => { e.currentTarget.style.display = 'none'; }} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        {children}
    </div>;
}

/* ───────────── 02 value panel ───────────── */
function ValuePanel() {
    const [type, setType] = useState('Residential'), [val, setVal] = useState(10000000), [req, setReq] = useState(2500000);
    const r = Math.min(req, val), TI = type === 'Residential' ? Home : Building2;
    return <div className="glass rounded-[28px] p-5 md:p-6 shadow-2xl shadow-brand/10">
        <div className="flex items-center justify-between gap-3 flex-wrap">
            <div role="group" aria-label="Property type" className="inline-flex rounded-full bg-line/40 p-1 text-xs font-bold">
                {['Residential', 'Commercial'].map(x => <button key={x} onClick={() => setType(x)} aria-pressed={type === x} className={`px-4 py-1.5 rounded-full transition-colors ${type === x ? 'bg-brand text-white' : 'text-mute'}`}>{x}</button>)}
            </div>
            <span className="chip !py-0.5">Illustration</span>
        </div>
        <div className="mt-5">
            <div className="flex justify-between text-sm font-bold"><label htmlFor="lp-val">Property value</label><span className="text-brand dark:text-mint tabular-nums">{money(val)}</span></div>
            <input id="lp-val" type="range" min="1000000" max="100000000" step="500000" value={val} onChange={e => setVal(+e.target.value)} style={{ '--p': ((val - 1e6) / 99e6 * 100) + '%' }} className="w-full" />
        </div>
        <div className="mt-2">
            <div className="flex justify-between text-sm font-bold"><label htmlFor="lp-req">Requested loan amount</label><span className="text-brand dark:text-mint tabular-nums">{money(r)}</span></div>
            <input id="lp-req" type="range" min="100000" max={val} step="100000" value={r} onChange={e => setReq(+e.target.value)} style={{ '--p': ((r - 1e5) / (val - 1e5) * 100) + '%' }} className="w-full" />
        </div>
        <div className="mt-5 flex items-center gap-3">
            <span className="w-12 h-12 rounded-2xl grad text-white grid place-items-center shrink-0"><TI size={22} /></span>
            <div className="flex-1 min-w-0">
                <div className="flex justify-between text-[11px] font-semibold text-mute"><span>Requested amount</span><span>Property value entered</span></div>
                <div className="mt-1.5 h-3 rounded-full bg-line/50 overflow-hidden"><div className="h-full rounded-full grad transition-[width] duration-500" style={{ width: `${Math.max(r / val * 100, 2)}%` }} /></div>
            </div>
            <ArrowRight size={18} className="text-mute shrink-0" />
            <span className="w-12 h-12 rounded-2xl bg-brand/10 text-brand dark:text-mint grid place-items-center shrink-0"><Banknote size={22} /></span>
        </div>
        <p className="mt-4 text-[11px] text-mute">Illustration only. Any amount offered is decided by the lender after valuation and verification.</p>
    </div>;
}

/* ───────────── 07 journey timeline ───────────── */
function Journey() {
    const wrap = useRef(null), fillH = useRef(null), fillV = useRef(null);
    const [act, setAct] = useState(0);
    useEffect(() => {
        if (reduced()) { setAct(4); fillH.current.style.transform = 'scaleX(1)'; fillV.current.style.transform = 'scaleY(1)'; return; }
        const st = ScrollTrigger.create({
            trigger: wrap.current, start: 'top 75%', end: 'bottom 65%', scrub: true,
            onUpdate: s => { fillH.current.style.transform = `scaleX(${s.progress})`; fillV.current.style.transform = `scaleY(${s.progress})`; setAct(Math.min(4, Math.floor(s.progress * 5))); },
        });
        return () => st.kill();
    }, []);
    return <div ref={wrap} className="relative">
        <span aria-hidden="true" className="hidden md:block absolute top-5 h-0.5 bg-line left-[10%] right-[10%]" />
        <span ref={fillH} aria-hidden="true" className="hidden md:block absolute top-5 h-0.5 bg-brand origin-left left-[10%] right-[10%]" style={{ transform: 'scaleX(0)' }} />
        <span aria-hidden="true" className="md:hidden absolute left-5 top-5 bottom-5 w-0.5 bg-line" />
        <span ref={fillV} aria-hidden="true" className="md:hidden absolute left-5 top-5 bottom-5 w-0.5 bg-brand origin-top" style={{ transform: 'scaleY(0)' }} />
        <ol className="relative grid md:grid-cols-5 gap-y-8">
            {JOURNEY.map(([t, d], i) => <li key={t} className="relative pl-14 md:pl-0 md:px-3 md:text-center">
                <span className={`absolute left-0 top-0 md:static md:mx-auto w-10 h-10 rounded-full grid place-items-center font-extrabold text-sm transition-colors duration-500 ${i <= act ? 'grad text-white' : 'bg-bg border border-line text-mute'}`}>{i + 1}</span>
                <h3 className="md:mt-4 text-lg font-extrabold">{t}</h3>
                <p className="mt-1 text-sm text-mute">{d}</p>
            </li>)}
        </ol>
    </div>;
}

/* ───────────── 06 eligibility factor ───────────── */
const Factor = ({ i, t, d, side }) => <div data-pl className={`relative flex gap-3 items-start ${side === 'l' ? 'md:flex-row-reverse md:text-right' : ''}`}>
    <span className="w-8 h-8 shrink-0 rounded-full grad text-white grid place-items-center text-xs font-extrabold">{i + 1}</span>
    <div><h3 className="text-lg font-extrabold">{t}</h3><p className="mt-0.5 text-sm text-mute">{d}</p></div>
    <span aria-hidden="true" className={`hidden md:block absolute top-4 h-px w-8 bg-line ${side === 'l' ? '-right-8' : '-left-8'}`} />
</div>;

/* ───────────── page ───────────── */
export default function LoanAgainstPropertyPage() {
    const root = useRef(null);
    useEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            gsap.from('.pl-w', { yPercent: 115, duration: .85, stagger: .05, ease: 'power3.out', delay: .1 });
            gsap.from('.pl-in', { y: 24, opacity: 0, duration: .7, stagger: .12, delay: .55, ease: 'power3.out' });
            gsap.to('.lp-float', { y: -8, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: .5 } });
            gsap.set('[data-pl]', { opacity: 0, y: 28 });
            ScrollTrigger.batch('[data-pl]', { start: 'top 90%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .7, stagger: .1, ease: 'power3.out', overwrite: true }) });
            gsap.from('[data-tile]', { clipPath: 'inset(100% 0% 0% 0%)', duration: .9, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '#funds', start: 'top 70%', once: true } });
            gsap.from('[data-panel]', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1, stagger: .15, ease: 'power3.out', scrollTrigger: { trigger: '#properties', start: 'top 70%', once: true } });
            gsap.from('.cta-w', { yPercent: 115, duration: .8, stagger: .05, ease: 'power3.out', scrollTrigger: { trigger: '.lp-cta', start: 'top 85%', once: true } });
        }, root);
        const t = setTimeout(() => ScrollTrigger.refresh(), 400);
        return () => { clearTimeout(t); ctx.revert(); };
    }, []);

    return <div ref={root} className="overflow-x-clip">
        <style>{css}</style>

        {/* 01 hero */}
        <LoanHero chip="Loan Against Property"
            title={<><Split text="Your Property." /> <Split text="Your Financial Possibilities." grad /></>}
            sub="Unlock the value of your residential or commercial property with a Loan Against Property. Access funds for important financial goals while retaining ownership, subject to applicable lender terms."
            ctas={<div className="w-full pl-in flex flex-wrap gap-3">
                <ContactButton className="btn-p site-button !py-3.5">Apply Now<ButtonArrow /></ContactButton>
                <Link to="/loans" className="btn-g !py-3.5">Explore Loan Options</Link>
            </div>}>
            <div className="relative px-3 sm:px-6 py-4">
                <Pic k="hero" alt="Residential and commercial properties" icon={Building2} eager className="h-[340px] md:h-[400px] rounded-[28px] shadow-2xl shadow-brand/15">
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                </Pic>
                {HERO_CHIPS.map(([t, I, pos]) => <span key={t} className={`lp-float absolute ${pos} z-10 glass rounded-full pl-2 pr-3.5 py-1.5 flex items-center gap-2 text-xs font-bold shadow-lg shadow-brand/10`}><span className="w-6 h-6 rounded-full grad text-white grid place-items-center"><I size={13} /></span>{t}</span>)}
            </div>
        </LoanHero>

        {/* 02 value */}
        <Section id="value" eyebrow="Value" title={T('Your Property Can Do', 'More Than You Think.')} sub="Understand how your property value and the amount you need fit together." className="bg-card/30">
            <div className="grid lg:grid-cols-[1fr_1.25fr] gap-8 lg:gap-12 items-center">
                <ul className="grid gap-5">
                    {VALUE_POINTS.map(([t, d, I]) => <li key={t} data-pl className="flex gap-4 items-start">
                        <span className="w-11 h-11 rounded-2xl bg-brand/10 text-brand dark:text-mint grid place-items-center shrink-0"><I size={20} /></span>
                        <div><h3 className="text-lg font-extrabold">{t}</h3><p className="mt-0.5 text-sm md:text-base text-mute">{d}</p></div>
                    </li>)}
                </ul>
                <div data-pl><ValuePanel /></div>
            </div>
        </Section>

        {/* 03 why */}
        <Section id="why" eyebrow="Why Loan Against Property" title={T('Unlock Funds', 'Without Selling Your Property.')} sub="Borrow against what you own, and keep ownership of it.">
            <div className="grid lg:grid-cols-[5fr_6fr] gap-8 lg:gap-12 items-stretch">
                <Pic k="why" alt="A home owner reviewing property papers" icon={Home} className="min-h-[300px] lg:min-h-0 rounded-[28px]" >
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
                    <p className="absolute left-5 bottom-5 right-5 text-white text-xl md:text-2xl font-extrabold leading-tight">Property-backed. <span className="text-mint">Ownership stays with you.</span></p>
                </Pic>
                <div className="border-t border-line">
                    {WHY.map(([t, d, I]) => <div key={t} data-pl className="group flex gap-4 items-start py-4 md:py-5 border-b border-line transition-colors duration-300 hover:bg-brand/5 md:px-3">
                        <I size={22} strokeWidth={1.8} className="mt-0.5 shrink-0 text-brand dark:text-mint transition-transform duration-300 group-hover:-translate-y-0.5" />
                        <div><h3 className="text-lg font-extrabold">{t}</h3><p className="mt-1 text-sm md:text-base text-mute">{d}</p></div>
                    </div>)}
                </div>
            </div>
        </Section>

        {/* 04 bento */}
        <Section id="funds" eyebrow="Use of funds" title={T('Make Your', 'Bigger Plans Happen.')} sub="Where could your funds take you? Uses are subject to what the lender permits." className="bg-card/30">
            <div className="grid grid-cols-2 md:grid-cols-6 auto-rows-[140px] md:auto-rows-[120px] gap-3 md:gap-4">
                {BENEFIT_TILES()}
            </div>
        </Section>

        {/* 05 properties */}
        <Section id="properties" eyebrow="Properties" title={T('Your Property Could Be', 'Your Next Opportunity.')} sub="Properties that may qualify.">
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
                {PROPS.map(([t, I, k, list]) => <div key={k} data-panel>
                    <Pic k={k} alt={t} icon={I} g={k === 'residential' ? 'from-brand to-mint' : 'from-night to-brand'} className="h-[340px] md:h-[400px] rounded-[28px]">
                        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                        <div className="absolute left-5 right-5 bottom-5 md:left-7 md:right-7 md:bottom-7 text-white">
                            <h3 className="flex items-center gap-2 text-xl md:text-2xl font-extrabold"><I size={22} />{t}</h3>
                            <ul className="mt-3 flex flex-wrap gap-2">{list.map(x => <li key={x} className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-semibold"><Check size={12} strokeWidth={3} />{x}</li>)}</ul>
                        </div>
                    </Pic>
                </div>)}
            </div>
            <p className="mt-4 text-xs text-mute max-w-3xl">Eligible property types, locations and documentation requirements are decided by the lender. A property being listed here does not guarantee eligibility.</p>
        </Section>

        {/* 06 eligibility */}
        <Section id="eligibility" eyebrow="Eligibility" title={T('More Than', 'Just Property Value.')} sub="What shapes your loan eligibility. Final decisions are made by the lender." className="bg-card/30">
            <div className="grid md:grid-cols-[1fr_auto_1fr] gap-x-10 gap-y-6 items-center">
                <div className="grid gap-6">{FACTORS.slice(0, 3).map(([t, d], i) => <Factor key={t} i={i} t={t} d={d} side="l" />)}</div>
                <div className="relative mx-auto order-first md:order-none w-40 h-40 md:w-48 md:h-48 rounded-full grad text-white grid place-items-center text-center p-6">
                    {[0, 1].map(i => <span key={i} aria-hidden="true" className="lp-ring absolute inset-0 rounded-full border border-brand/50" style={{ animationDelay: `${i * 1.4}s` }} />)}
                    <span className="relative"><b className="block text-lg font-extrabold leading-tight">Your eligibility</b><span className="block mt-1 text-xs text-white/80">assessed by the lender</span></span>
                </div>
                <div className="grid gap-6">{FACTORS.slice(3).map(([t, d], i) => <Factor key={t} i={i + 3} t={t} d={d} side="r" />)}</div>
            </div>
        </Section>

        {/* 07 journey */}
        <Section id="journey" eyebrow="Your loan journey" title={T('From Application', 'to Disbursal.')} sub="Five steps from application to funds. Timelines depend on the lender and your documents.">
            <Journey />
            <div className="mt-8 md:text-center"><ContactButton className="btn-p site-button">Apply Now<ButtonArrow /></ContactButton></div>
        </Section>

        {/* 08 before you borrow */}
        <Section id="know" eyebrow="Before you borrow" title={T('Know the Details.', 'Borrow with Confidence.')} className="bg-card/30">
            <div className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-12">
                <div data-pl className="border-l-2 border-brand pl-5 self-start">
                    <Info size={22} className="text-brand dark:text-mint" />
                    <h3 className="mt-2 text-lg font-extrabold">Read before you sign</h3>
                    <p className="mt-1 text-sm md:text-base text-mute">Rates, charges and terms are set by the lender and shown to you before you accept. Your property is pledged as security, so review your loan agreement carefully.</p>
                </div>
                <dl className="grid sm:grid-cols-2 gap-x-8">
                    {KNOW.map(([t, d]) => <div key={t} data-pl className="border-t border-line py-4 md:py-5">
                        <dt className="text-lg font-extrabold">{t}</dt>
                        <dd className="mt-1 text-sm md:text-base text-mute">{d}</dd>
                    </div>)}
                </dl>
            </div>
        </Section>

        {/* 09 faq */}
        <Faq items={FAQ_LAP} id="lapfaq" title="Loan Against Property FAQs" />
        {/* <div className="max-w-3xl mx-auto px-4 pb-4"><Disclaimer>{DISCLAIMER}</Disclaimer></div> */}

        {/* 10 final CTA */}
        {/* <section className="py-6 md:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="lp-cta relative overflow-hidden rounded-[28px] bg-night text-white text-center px-6 py-12 md:py-16">
                    <span aria-hidden="true" className="absolute -top-24 left-1/2 -translate-x-1/2 w-[28rem] h-56 rounded-full bg-brand/30 blur-3xl" />
                    <div className="relative">
                        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight"><Split cls="cta-w" text="Ready to Unlock" /> <Split cls="cta-w" grad text="Your Property’s Potential?" /></h2>
                        <p className="mt-3 text-white/75 md:text-lg">Take the next step towards your financial goals with Creditfly.</p>
                        <ContactButton className="btn-p site-button mt-6">Apply Now<ButtonArrow /></ContactButton>
                    </div>
                </div>
            </div>
        </section> */}
    </div>;
}

// bento tiles: different sizes on desktop (see BENTO), 2-column on mobile
function BENEFIT_TILES() {
    return BENTO.map(([t, I, k, place, g]) => <Pic key={k} k={k} alt={t} icon={I} g={g} className={`rounded-3xl ${place}`} data-tile>
        <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
        <span className="absolute left-4 bottom-4 right-4 flex items-center gap-2 text-white font-extrabold text-base md:text-lg"><I size={18} className="shrink-0" />{t}</span>
    </Pic>);
}