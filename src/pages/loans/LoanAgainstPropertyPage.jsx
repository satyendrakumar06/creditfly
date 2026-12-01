// src/pages/loans/LoanAgainstPropertyPage.jsx
// LoansHome / PersonalLoanPage jaisi hi structure: LoanHero + Section + glass cards + EmiCalc + Faq + Disclaimer + LoanCTA.
import { Calculator, BadgeCheck, Check, ClipboardList, Briefcase, GraduationCap, Wallet, Sparkles, Banknote, CalendarCheck, BadgePercent, Home, Building2, Smartphone, Eye, UserCheck, Landmark, FileText } from 'lucide-react';
import ButtonArrow from '../../components/ButtonArrow';
import { Section, IconBox } from '../../components/ui';
import { Faq } from '../../components/sections';
import { inr0, DISCLAIMER } from '../../loanData';
import { LoanHero, LoanCTA, Disclaimer, ContactButton } from '../../components/loans/LoanKit';
import EmiCalc, { useEmi } from '../../components/loans/EmiCalc';

// ── content (yahin se text badlo) ──
const TONE = 'from-brand to-mint';
const USES = [
    ['Business expansion', 'Fund new stock, equipment, space or a new branch.', Briefcase],
    ['Education', 'Pay for higher studies for yourself or your children.', GraduationCap],
    ['Large expenses', 'Cover big, planned expenses without selling your property.', Wallet],
    ['Any large need', 'A larger loan amount for the goals that need more funding.', Sparkles],
];
const BENEFITS = [
    ['High loan amount', 'Access a larger amount than most unsecured loans.', Banknote],
    ['Longer repayment tenure', 'Spread repayment over a longer period for easier EMIs.', CalendarCheck],
    ['Competitive rates', 'Security against your property supports a competitive rate.', BadgePercent],
    ['Keep using your property', 'You continue to live in or use your property.', Home],
    ['Digital process', 'Apply and upload documents online.', Smartphone],
    ['Transparent charges', 'Know the charges before you accept an offer.', Eye],
];
const PROPS = [
    ['Residential property', 'Use your home or flat as security while you continue to live in it.', Home],
    ['Commercial property', 'Use your shop, office or commercial space while you continue to run it.', Building2],
];
const STEPS = [
    ['Share property details', 'Residential or commercial.'],
    ['Property valuation', 'Know your eligible amount.'],
    ['Get your offer', 'A large loan at a competitive rate.'],
    ['Receive funds', 'You keep using the property.'],
];
const WHO = ['Owner of a residential or commercial property', 'Clear title and complete property documents', 'A steady and verifiable income or business income', 'A healthy credit profile, assessed by the lender'];
const DOCS = [
    ['Identity proof', 'PAN card, Aadhaar or another valid ID', UserCheck],
    ['Address proof', 'Aadhaar, utility bill or similar', Home],
    ['Income proof', 'Salary slips, ITR or bank statements', Landmark],
    ['Property documents', 'Title deed, sale agreement, tax receipts', FileText],
];
const FAQ_LAP = [
    ['What is a loan against property?', 'It is a loan where you use your residential or commercial property as security to get a larger amount at a competitive interest rate.'],
    ['Can I keep using my property?', 'Yes. You continue to live in or use your property while the loan is active.'],
    ['What can I use the loan for?', 'Business expansion, education, large expenses or other major financial needs.'],
    ['How much can I borrow?', 'The amount depends on your property’s valuation, your income and your credit profile, as assessed by the lender.'],
    ['Is loan approval guaranteed?', 'No. Approval, interest rate and terms are always decided by the lender after reviewing your application and the property.'],
    ['What if I am unable to repay?', 'This is a secured loan, so the lender may take action on the pledged property as per the loan agreement. Plan your EMIs carefully with the calculator before you apply.'],
];

// hero ke right me EMI preview (property loan ke hisaab se bade amount + lambi tenure)
function PropertyEmi() {
    const e = useEmi({ amount: 2500000, rate: 10, tenure: 120 });
    return <div data-float className="glass rounded-[28px] p-5 md:p-6 shadow-2xl shadow-brand/10">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2.5"><IconBox icon={Calculator} size="w-10 h-10" iconSize={18} /><b>EMI preview</b></div><span className="chip !py-0.5">Illustrative</span></div>
        <div className="mt-4"><div className="flex justify-between text-sm font-bold"><label htmlFor="lap-a">Loan amount</label><span className="text-brand">{inr0(e.A)}</span></div>
            <input id="lap-a" type="range" min="500000" max="10000000" step="50000" value={Math.min(10000000, Math.max(500000, e.A))} onChange={x => e.setAmt(+x.target.value)} style={{ '--p': ((Math.min(10000000, Math.max(500000, e.A)) - 500000) / 9500000 * 100) + '%' }} /></div>
        <div className="mt-1 flex flex-wrap gap-2">{[60, 120, 180, 240].map(m => <button key={m} onClick={() => { e.setUnit('months'); e.setTen(m) }} aria-pressed={e.M === m} className={`px-3 py-1.5 rounded-full text-xs font-bold ${e.M === m ? 'bg-brand text-white' : 'glass text-mute'}`}>{m / 12} yr</button>)}</div>
        <div className="mt-4 rounded-3xl grad text-white p-5"><p className="text-xs text-white/80">Estimated monthly EMI</p><p className="text-4xl font-extrabold tracking-tight" aria-live="polite">{inr0(e.res.emi)}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs"><div className="rounded-xl bg-white/15 p-2.5"><p className="text-white/75">Total interest</p><b className="text-sm">{inr0(e.res.interest)}</b></div><div className="rounded-xl bg-white/15 p-2.5"><p className="text-white/75">Total repayment</p><b className="text-sm">{inr0(e.res.total)}</b></div></div></div>
        <p className="text-[11px] text-mute mt-3">Example at {e.R}% p.a. — not a Creditfly or lender rate.</p>
        <a href="#emi" className="btn-p site-button w-full mt-3">Adjust EMI below<ButtonArrow /></a>
    </div>;
}

export default function LoanAgainstPropertyPage() {
    return <>
        <LoanHero chip="Loan Against Property"
            title={<>Higher Value.<br /><span className="grad-text">Lower Rate.</span></>}
            sub="Use your residential or commercial property as security to access a larger loan amount at a competitive interest rate, while you continue to use the property. Suitable for business expansion, education, or large expenses."
            ctas={<><a href="#eligibility" className="btn-p !py-3.5"><BadgeCheck size={16} />Check Property Loan Eligibility</a><ContactButton className="btn-g !py-3.5"><ClipboardList size={16} />Contact Us to Get Started</ContactButton></>}>
            <PropertyEmi />
        </LoanHero>

        <Section id="uses" eyebrow="Use cases" title="Fund What Needs More" sub="A larger loan for your bigger goals." tight>
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-4 md:gap-5">
                {USES.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 md:p-6 h-full"><IconBox icon={I} tone={TONE} size="w-14 h-14" iconSize={26} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Section id="benefits" eyebrow="Why Creditfly" title="Why Choose a Loan Against Property" className="bg-card/30">
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-3 md:gap-5">
                {BENEFITS.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 md:p-6 h-full"><IconBox icon={I} tone={TONE} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Section id="property" eyebrow="Property types" title="Pledge Your Property, Keep Using It" sub="Residential or commercial, your property stays with you.">
            <div data-stagger className="grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
                {PROPS.map(([t, d, I]) => <div key={t} className="glass lift rounded-[28px] p-6 md:p-8"><IconBox icon={I} tone={TONE} size="w-14 h-14" iconSize={26} /><h3 className="mt-4 text-xl font-extrabold">{t}</h3><p className="mt-2 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Section id="how" eyebrow="How it works" title="How Your Application Works" className="bg-card/30">
            <ol data-stagger className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                {STEPS.map(([t, d], i) => <li key={t} className="glass rounded-2xl p-4 flex gap-3.5 items-start"><span className="w-10 h-10 rounded-full grad text-white font-extrabold grid place-items-center shrink-0">{i + 1}</span><div><h3 className="font-extrabold">{t}</h3><p className="text-sm text-mute mt-0.5">{d}</p></div></li>)}
            </ol>
            <div className="mt-8 text-center"><ContactButton className="btn-p"><ClipboardList size={16} />Contact Us to Get Started</ContactButton></div>
        </Section>

        <Section id="emi" eyebrow="EMI calculator" title="Plan Your Repayments" sub="Adjust amount, rate and tenure — results update instantly.">
            <div data-r><EmiCalc /></div>
        </Section>

        <Section id="eligibility" eyebrow="Eligibility information" title="Who Can Apply" sub="Criteria vary by lending partner and are set by the lender." className="bg-card/30">
            <div className="grid lg:grid-cols-2 gap-5 items-center">
                <div data-stagger className="grid gap-3">
                    {WHO.map(x => <div key={x} className="glass rounded-2xl p-4 flex gap-3 font-semibold text-sm"><span className="w-6 h-6 rounded-full grad text-white grid place-items-center shrink-0"><Check size={13} strokeWidth={3} /></span>{x}</div>)}
                </div>
                <div data-r className="glass rounded-[28px] p-6 md:p-8"><IconBox icon={BadgeCheck} size="w-14 h-14" iconSize={26} /><h3 className="mt-4 text-xl font-extrabold">Eligibility guidance</h3><p className="mt-2 text-mute text-sm">A preliminary assessment is not available on this page. Contact our team for guidance; final decisions are made by the lender.</p><ContactButton className="btn-p site-button mt-5">Contact Us<ButtonArrow /></ContactButton></div>
            </div>
        </Section>

        <Section id="documents" eyebrow="Required documents" title="Documents You May Need" sub="Typical documents for a loan against property. The lender confirms the exact list.">
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-4 md:gap-5">
                {DOCS.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 h-full"><IconBox icon={I} tone={TONE} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Faq items={FAQ_LAP} id="lapfaq" title="Loan Against Property FAQs" bg />
        <div className="max-w-3xl mx-auto px-4 pb-4"><Disclaimer>{DISCLAIMER}</Disclaimer></div>
        <LoanCTA title="Ready to Unlock Your Property’s Value?" sub="Contact our team to learn about your options and next steps." />
    </>;
}