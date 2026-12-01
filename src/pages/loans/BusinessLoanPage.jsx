// src/pages/loans/BusinessLoanPage.jsx
// LoansHome / PersonalLoanPage jaisi hi structure: LoanHero + Section + glass cards + EmiCalc + Faq + Disclaimer + LoanCTA.
import { Calculator, BadgeCheck, Check, ClipboardList, Wallet, Package, Wrench, TrendingUp, Store, Briefcase, Building2, Layers, Banknote, FileText, CalendarCheck, Smartphone, Eye, UserCheck, Landmark } from 'lucide-react';
import ButtonArrow from '../../components/ButtonArrow';
import { Section, IconBox } from '../../components/ui';
import { Faq } from '../../components/sections';
import { inr0, DISCLAIMER } from '../../loanData';
import { LoanHero, LoanCTA, Disclaimer, ContactButton } from '../../components/loans/LoanKit';
import EmiCalc, { useEmi } from '../../components/loans/EmiCalc';

// ── content (yahin se text badlo) ──
const TONE = 'from-brand to-mint';
const USES = [
    ['Working capital', 'Keep day-to-day operations and cash flow running smoothly.', Wallet],
    ['Inventory', 'Stock up ahead of demand without stretching your cash.', Package],
    ['Equipment', 'Buy or upgrade the machinery and tools your business needs.', Wrench],
    ['Expansion', 'Open a new branch, enter a new market or scale up.', TrendingUp],
];
const SIZES = [
    ['MSMEs', 'Flexible funding for micro, small and medium enterprises.', Store],
    ['Small businesses', 'Support for growing shops, traders and service businesses.', Briefcase],
    ['Large enterprises', 'Structures built for larger ticket sizes and bigger plans.', Building2],
];
const BENEFITS = [
    ['MSME, small and large options', 'Structures designed around your business size.', Layers],
    ['Flexible ticket sizes', 'Borrow an amount that matches your plan.', Banknote],
    ['Built around cash flow', 'Repayment structures that respect how your business earns.', CalendarCheck],
    ['Simple documentation', 'Submit only what is needed.', FileText],
    ['Digital process', 'Apply and upload documents online.', Smartphone],
    ['Transparent charges', 'Know the charges before you accept an offer.', Eye],
];
const STEPS = [
    ['Tell us your business', 'MSME, small or large.'],
    ['Pick a structure', 'Built around your cash flow.'],
    ['Simple documentation', 'Submit only what is needed.'],
    ['Fund your growth', 'Working capital, stock or equipment.'],
];
const WHO = ['An operating business: MSME, small or large', 'Business vintage and turnover as required by the lender', 'Valid KYC of the business and its owners', 'A healthy banking and credit profile, assessed by the lender'];
const DOCS = [
    ['Owner KYC', 'PAN card, Aadhaar or another valid ID', UserCheck],
    ['Business proof', 'Registration, GST or Udyam certificate', Building2],
    ['Bank statements', 'Recent statements of your business account', Landmark],
    ['Financials', 'ITR, balance sheet or profit & loss statement', FileText],
];
const FAQ_BL = [
    ['Who can apply for a business loan?', 'MSMEs, small businesses and large enterprises. Exact eligibility depends on the product and the lending partner.'],
    ['What can I use a business loan for?', 'Working capital, inventory, equipment or expansion.'],
    ['How much can I borrow?', 'Ticket sizes are flexible. The amount depends on your business size, cash flow and credit profile, as assessed by the lender.'],
    ['Do I need to provide collateral?', 'It depends on the loan structure and the lender. Any security requirement is shown clearly in your offer before you accept.'],
    ['Is loan approval guaranteed?', 'No. Approval, interest rate and terms are always decided by the lender after reviewing your application.'],
    ['Can I track my application?', 'Yes. You can follow your application status in real time from the Track Application page.'],
];

// hero ke right me EMI preview (business loan ke hisaab se amount aur tenure)
function BusinessEmi() {
    const e = useEmi({ amount: 1000000, rate: 14, tenure: 36 });
    return <div data-float className="glass rounded-[28px] p-5 md:p-6 shadow-2xl shadow-brand/10">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2.5"><IconBox icon={Calculator} size="w-10 h-10" iconSize={18} /><b>EMI preview</b></div><span className="chip !py-0.5">Illustrative</span></div>
        <div className="mt-4"><div className="flex justify-between text-sm font-bold"><label htmlFor="bl-a">Loan amount</label><span className="text-brand">{inr0(e.A)}</span></div>
            <input id="bl-a" type="range" min="100000" max="10000000" step="50000" value={Math.min(10000000, Math.max(100000, e.A))} onChange={x => e.setAmt(+x.target.value)} style={{ '--p': ((Math.min(10000000, Math.max(100000, e.A)) - 100000) / 9900000 * 100) + '%' }} /></div>
        <div className="mt-1 flex flex-wrap gap-2">{[12, 24, 36, 48, 60].map(m => <button key={m} onClick={() => { e.setUnit('months'); e.setTen(m) }} aria-pressed={e.M === m} className={`px-3 py-1.5 rounded-full text-xs font-bold ${e.M === m ? 'bg-brand text-white' : 'glass text-mute'}`}>{m} mo</button>)}</div>
        <div className="mt-4 rounded-3xl grad text-white p-5"><p className="text-xs text-white/80">Estimated monthly EMI</p><p className="text-4xl font-extrabold tracking-tight" aria-live="polite">{inr0(e.res.emi)}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs"><div className="rounded-xl bg-white/15 p-2.5"><p className="text-white/75">Total interest</p><b className="text-sm">{inr0(e.res.interest)}</b></div><div className="rounded-xl bg-white/15 p-2.5"><p className="text-white/75">Total repayment</p><b className="text-sm">{inr0(e.res.total)}</b></div></div></div>
        <p className="text-[11px] text-mute mt-3">Example at {e.R}% p.a. — not a Creditfly or lender rate.</p>
        <a href="#emi" className="btn-p site-button w-full mt-3">Adjust EMI below<ButtonArrow /></a>
    </div>;
}

export default function BusinessLoanPage() {
    return <>
        <LoanHero chip="Business Loan"
            title={<>Growth Capital for<br /><span className="grad-text">Every Business Size.</span></>}
            sub="Funding for MSMEs, small businesses, and large enterprises. Use it for working capital, inventory, equipment, or expansion, with structures designed around your business size and cash flow."
            ctas={<><ContactButton className="btn-p !py-3.5"><ClipboardList size={16} />Contact Us About a Business Loan</ContactButton><a href="#eligibility" className="btn-g !py-3.5"><BadgeCheck size={16} />Check Eligibility</a></>}>
            <BusinessEmi />
        </LoanHero>

        <Section id="uses" eyebrow="Use cases" title="Fuel What Your Business Needs" sub="One loan for the things that keep your business growing." tight>
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-4 md:gap-5">
                {USES.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 md:p-6 h-full"><IconBox icon={I} tone={TONE} size="w-14 h-14" iconSize={26} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Section id="sizes" eyebrow="Business sizes" title="Built Around Your Business Size" sub="From MSMEs to large enterprises, there is a structure that fits." className="bg-card/30">
            <div data-stagger className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
                {SIZES.map(([t, d, I]) => <div key={t} className="glass lift rounded-[28px] p-6 md:p-8"><IconBox icon={I} tone={TONE} size="w-14 h-14" iconSize={26} /><h3 className="mt-4 text-xl font-extrabold">{t}</h3><p className="mt-2 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Section id="benefits" eyebrow="Why Creditfly" title="Why Choose a Creditfly Business Loan">
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-3 md:gap-5">
                {BENEFITS.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 md:p-6 h-full"><IconBox icon={I} tone={TONE} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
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

        <Section id="documents" eyebrow="Required documents" title="Documents You May Need" sub="Typical documents for a business loan. The lender confirms the exact list.">
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-4 md:gap-5">
                {DOCS.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 h-full"><IconBox icon={I} tone={TONE} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Faq items={FAQ_BL} id="blfaq" title="Business Loan FAQs" bg />
        <div className="max-w-3xl mx-auto px-4 pb-4"><Disclaimer>{DISCLAIMER}</Disclaimer></div>
        <LoanCTA title="Ready to Fund Your Growth?" sub="Contact our team to learn about your options and next steps." />
    </>;
}