// src/pages/loans/TwoWheelerLoanPage.jsx
// BusinessLoanPage jaisi hi structure: LoanHero + Section + glass cards + EmiCalc + Faq + Disclaimer + LoanCTA.
import { Calculator, BadgeCheck, Check, ClipboardList, Bike, Tag, Briefcase, Zap, FileText, CalendarCheck, Smartphone, Eye, Layers, Building2, UserCheck, Landmark, Home } from 'lucide-react';
import ButtonArrow from '../../components/ButtonArrow';
import { Section, IconBox } from '../../components/ui';
import { Faq } from '../../components/sections';
import { inr0, DISCLAIMER } from '../../loanData';
import { LoanHero, LoanCTA, Disclaimer, ContactButton } from '../../components/loans/LoanKit';
import EmiCalc, { useEmi } from '../../components/loans/EmiCalc';

// ── content (yahin se text badlo) ──
const TONE = 'from-brand to-mint';
const USES = [
    ['New two-wheeler', 'Finance a brand-new bike or scooter with easy monthly EMIs.', Bike],
    ['Used two-wheeler', 'Buy a pre-owned ride without paying the full amount upfront.', Tag],
    ['Daily commute', 'Get to work, college or errands on your own ride.', Home],
    ['Work and deliveries', 'A reliable two-wheeler for your job or small business.', Briefcase],
];
const BENEFITS = [
    ['Easy EMIs', 'Choose a monthly payment that fits your budget.', CalendarCheck],
    ['Quick approval', 'A fast process so you can bring your ride home sooner.', Zap],
    ['Minimal paperwork', 'Submit only the documents that are needed.', FileText],
    ['New or used', 'Finance a new or a pre-owned two-wheeler.', Layers],
    ['Digital process', 'Apply and upload documents online.', Smartphone],
    ['Transparent charges', 'Know the charges before you accept an offer.', Eye],
];
const STEPS = [
    ['Pick your ride', 'New or used two-wheeler.'],
    ['Choose your EMI', 'Easy monthly payments.'],
    ['Quick approval', 'Minimal paperwork.'],
    ['Ride home', 'Finance your ride, not your stress.'],
];
const WHO = ['An Indian resident, as per the lender’s age criteria', 'A regular source of income, as required by the lender', 'Valid KYC documents', 'A healthy credit profile, assessed by the lender'];
const DOCS = [
    ['Identity proof', 'PAN card, Aadhaar or another valid ID', UserCheck],
    ['Address proof', 'Aadhaar, utility bill or another valid proof', Building2],
    ['Income proof', 'Salary slips or income documents, as required', FileText],
    ['Bank statements', 'Recent statements of your bank account', Landmark],
];
const FAQ_TW = [
    ['Who offers the two-wheeler loan?', 'This loan is offered through our subsidiary. Approval, interest rate and terms are decided by the lender after reviewing your application.'],
    ['Can I get a loan for a used two-wheeler?', 'Yes. The loan helps you buy a new or a used two-wheeler. Exact eligibility depends on the lender and the vehicle.'],
    ['How are EMIs decided?', 'Your EMI depends on the loan amount, interest rate and tenure. Use the EMI calculator on this page to estimate it before you apply.'],
    ['How long does approval take?', 'The process is designed to be quick, with minimal paperwork. The exact timeline depends on your application and the lender’s checks.'],
    ['Is loan approval guaranteed?', 'No. Approval, interest rate and terms are always decided by the lender after reviewing your application.'],
    ['Can I track my application?', 'Yes. You can follow your application status in real time from the Track Application page.'],
];

// hero ke right me EMI preview (two-wheeler loan ke hisaab se amount aur tenure)
function TwoWheelerEmi() {
    const e = useEmi({ amount: 90000, rate: 13, tenure: 24 });
    const MIN = 20000, MAX = 500000, a = Math.min(MAX, Math.max(MIN, e.A));
    return <div data-float className="glass rounded-[28px] p-5 md:p-6 shadow-2xl shadow-brand/10">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2.5"><IconBox icon={Calculator} size="w-10 h-10" iconSize={18} /><b>EMI preview</b></div><span className="chip !py-0.5">Illustrative</span></div>
        <div className="mt-4"><div className="flex justify-between text-sm font-bold"><label htmlFor="tw-a">Loan amount</label><span className="text-brand">{inr0(e.A)}</span></div>
            <input id="tw-a" type="range" min={MIN} max={MAX} step="5000" value={a} onChange={x => e.setAmt(+x.target.value)} style={{ '--p': ((a - MIN) / (MAX - MIN) * 100) + '%' }} /></div>
        <div className="mt-1 flex flex-wrap gap-2">{[6, 12, 18, 24, 36].map(m => <button key={m} onClick={() => { e.setUnit('months'); e.setTen(m) }} aria-pressed={e.M === m} className={`px-3 py-1.5 rounded-full text-xs font-bold ${e.M === m ? 'bg-brand text-white' : 'glass text-mute'}`}>{m} mo</button>)}</div>
        <div className="mt-4 rounded-3xl grad text-white p-5"><p className="text-xs text-white/80">Estimated monthly EMI</p><p className="text-4xl font-extrabold tracking-tight" aria-live="polite">{inr0(e.res.emi)}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs"><div className="rounded-xl bg-white/15 p-2.5"><p className="text-white/75">Total interest</p><b className="text-sm">{inr0(e.res.interest)}</b></div><div className="rounded-xl bg-white/15 p-2.5"><p className="text-white/75">Total repayment</p><b className="text-sm">{inr0(e.res.total)}</b></div></div></div>
        <p className="text-[11px] text-mute mt-3">Example at {e.R}% p.a. — not a Creditfly or lender rate.</p>
        <a href="#emi" className="btn-p site-button w-full mt-3">Adjust EMI below<ButtonArrow /></a>
    </div>;
}

export default function TwoWheelerLoanPage() {
    return <>
        <LoanHero chip="Two-Wheeler Loan"
            title={<>Finance Your Ride,<br /><span className="grad-text">Not Your Stress.</span></>}
            sub="Offered through our subsidiary, this loan helps you buy a new or used two-wheeler with easy EMIs and a quick approval process."
            ctas={<><ContactButton className="btn-p !py-3.5"><ClipboardList size={16} />Contact Us About a Two-Wheeler Loan</ContactButton><a href="#eligibility" className="btn-g !py-3.5"><BadgeCheck size={16} />Check Eligibility</a></>}>
            <TwoWheelerEmi />
        </LoanHero>

        <Section id="uses" eyebrow="Use cases" title="A Ride for Every Need" sub="New or used, for work or for everyday life." tight>
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-4 md:gap-5">
                {USES.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 md:p-6 h-full"><IconBox icon={I} tone={TONE} size="w-14 h-14" iconSize={26} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Section id="benefits" eyebrow="Why Creditfly" title="Why Choose a Creditfly Two-Wheeler Loan" className="bg-card/30">
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-3 md:gap-5">
                {BENEFITS.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 md:p-6 h-full"><IconBox icon={I} tone={TONE} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Section id="how" eyebrow="How it works" title="How Your Application Works">
            <ol data-stagger className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                {STEPS.map(([t, d], i) => <li key={t} className="glass rounded-2xl p-4 flex gap-3.5 items-start"><span className="w-10 h-10 rounded-full grad text-white font-extrabold grid place-items-center shrink-0">{i + 1}</span><div><h3 className="font-extrabold">{t}</h3><p className="text-sm text-mute mt-0.5">{d}</p></div></li>)}
            </ol>
            <div className="mt-8 text-center"><ContactButton className="btn-p"><ClipboardList size={16} />Contact Us to Get Started</ContactButton></div>
        </Section>

        <Section id="emi" eyebrow="EMI calculator" title="Plan Your Repayments" sub="Adjust amount, rate and tenure — results update instantly." className="bg-card/30">
            <div data-r><EmiCalc /></div>
        </Section>

        <Section id="eligibility" eyebrow="Eligibility information" title="Who Can Apply" sub="Criteria vary by lending partner and are set by the lender.">
            <div className="grid lg:grid-cols-2 gap-5 items-center">
                <div data-stagger className="grid gap-3">
                    {WHO.map(x => <div key={x} className="glass rounded-2xl p-4 flex gap-3 font-semibold text-sm"><span className="w-6 h-6 rounded-full grad text-white grid place-items-center shrink-0"><Check size={13} strokeWidth={3} /></span>{x}</div>)}
                </div>
                <div data-r className="glass rounded-[28px] p-6 md:p-8"><IconBox icon={BadgeCheck} size="w-14 h-14" iconSize={26} /><h3 className="mt-4 text-xl font-extrabold">Eligibility guidance</h3><p className="mt-2 text-mute text-sm">A preliminary assessment is not available on this page. Contact our team for guidance; final decisions are made by the lender.</p><ContactButton className="btn-p site-button mt-5">Contact Us<ButtonArrow /></ContactButton></div>
            </div>
        </Section>

        <Section id="documents" eyebrow="Required documents" title="Documents You May Need" sub="Typical documents for a two-wheeler loan. The lender confirms the exact list." className="bg-card/30">
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-4 md:gap-5">
                {DOCS.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 h-full"><IconBox icon={I} tone={TONE} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Faq items={FAQ_TW} id="twfaq" title="Two-Wheeler Loan FAQs" />
        <div className="max-w-3xl mx-auto px-4 pb-4"><Disclaimer>{DISCLAIMER}</Disclaimer></div>
        <LoanCTA title="Ready to Ride Home?" sub="Contact our team to learn about your options and next steps." />
    </>;
}