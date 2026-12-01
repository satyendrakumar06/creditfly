// src/pages/loans/LoanAgainstMutualFundsPage.jsx
// BusinessLoanPage / TwoWheelerLoanPage jaisi hi structure: LoanHero + Section + glass cards + EmiCalc + Faq + Disclaimer + LoanCTA.
import { Calculator, BadgeCheck, Check, ClipboardList, LineChart, Wallet, Briefcase, CalendarCheck, Percent, PiggyBank, Smartphone, Eye, Zap, FileText, UserCheck, Building2, Landmark } from 'lucide-react';
import ButtonArrow from '../../components/ButtonArrow';
import { Section, IconBox } from '../../components/ui';
import { Faq } from '../../components/sections';
import { inr0, DISCLAIMER } from '../../loanData';
import { LoanHero, LoanCTA, Disclaimer, ContactButton } from '../../components/loans/LoanKit';
import EmiCalc, { useEmi } from '../../components/loans/EmiCalc';

// ── content (yahin se text badlo) ──
const TONE = 'from-brand to-mint';
const USES = [
    ['Urgent expenses', 'Cover medical or other urgent needs without selling your investments.', Wallet],
    ['Business needs', 'Raise working capital quickly while your funds stay invested.', Briefcase],
    ['Planned expenses', 'Fund education, travel, a wedding or a big purchase.', CalendarCheck],
    ['Short-term cash gaps', 'Bridge a temporary shortfall and keep your long-term plan intact.', PiggyBank],
];
const BENEFITS = [
    ['Up to 90% loan value', 'Borrow up to 90% of the value of your mutual funds, as set by the lender.', Percent],
    ['No need to sell', 'Your investments stay invested and continue to grow.', LineChart],
    ['Fully digital process', 'Select your funds, pledge them and track it all online.', Smartphone],
    ['Instant liquidity', 'Access the funds you need without redeeming your units.', Zap],
    ['Simple documentation', 'Submit only what is needed.', FileText],
    ['Transparent charges', 'Know the charges before you accept an offer.', Eye],
];
const STEPS = [
    ['Select your funds', 'Choose mutual funds to pledge.'],
    ['Pledge digitally', 'Fully digital, no selling.'],
    ['Get up to 90%', 'Instant liquidity on their value.'],
    ['Stay invested', 'Your funds keep growing.'],
];
const WHO = ['An Indian resident, as per the lender’s age criteria', 'Mutual fund units that are eligible for pledge, as accepted by the lender', 'Valid KYC documents', 'Bank account details for receiving the loan'];
const DOCS = [
    ['Identity proof', 'PAN card, Aadhaar or another valid ID', UserCheck],
    ['Address proof', 'Aadhaar, utility bill or another valid proof', Building2],
    ['Mutual fund statement', 'A recent statement showing the units you hold', FileText],
    ['Bank details', 'Account details or a cancelled cheque', Landmark],
];
const FAQ_MF = [
    ['What is a loan against mutual funds?', 'It lets you borrow against the value of your mutual fund units by pledging them, so you do not have to redeem them. Your investments stay invested and continue to grow.'],
    ['How much can I borrow?', 'You can borrow up to 90% of the value of your investments. The exact amount depends on the type of fund and the lender’s policy.'],
    ['Which mutual funds can I pledge?', 'The lender decides which funds are accepted and how much can be borrowed against each type. You can see the funds you hold when you select them for pledge.'],
    ['Do I lose my mutual fund investment?', 'No. Your units are pledged, not sold. They remain invested and keep growing. If the loan is not repaid as agreed, the lender may act on the pledged units as per the loan terms.'],
    ['Is loan approval guaranteed?', 'No. Approval, interest rate and terms are always decided by the lender after reviewing your application.'],
    ['Can I track my application?', 'Yes. You can follow your application status in real time from the Track Application page.'],
];

// hero ke right me EMI preview (loan against mutual funds ke hisaab se amount aur tenure)
function MutualFundEmi() {
    const e = useEmi({ amount: 500000, rate: 11, tenure: 12 });
    const MIN = 50000, MAX = 5000000, a = Math.min(MAX, Math.max(MIN, e.A));
    return <div data-float className="glass rounded-[28px] p-5 md:p-6 shadow-2xl shadow-brand/10">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2.5"><IconBox icon={Calculator} size="w-10 h-10" iconSize={18} /><b>EMI preview</b></div><span className="chip !py-0.5">Illustrative</span></div>
        <div className="mt-4"><div className="flex justify-between text-sm font-bold"><label htmlFor="mf-a">Loan amount</label><span className="text-brand">{inr0(e.A)}</span></div>
            <input id="mf-a" type="range" min={MIN} max={MAX} step="10000" value={a} onChange={x => e.setAmt(+x.target.value)} style={{ '--p': ((a - MIN) / (MAX - MIN) * 100) + '%' }} /></div>
        <div className="mt-1 flex flex-wrap gap-2">{[6, 12, 18, 24, 36].map(m => <button key={m} onClick={() => { e.setUnit('months'); e.setTen(m) }} aria-pressed={e.M === m} className={`px-3 py-1.5 rounded-full text-xs font-bold ${e.M === m ? 'bg-brand text-white' : 'glass text-mute'}`}>{m} mo</button>)}</div>
        <div className="mt-4 rounded-3xl grad text-white p-5"><p className="text-xs text-white/80">Estimated monthly EMI</p><p className="text-4xl font-extrabold tracking-tight" aria-live="polite">{inr0(e.res.emi)}</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-xs"><div className="rounded-xl bg-white/15 p-2.5"><p className="text-white/75">Total interest</p><b className="text-sm">{inr0(e.res.interest)}</b></div><div className="rounded-xl bg-white/15 p-2.5"><p className="text-white/75">Total repayment</p><b className="text-sm">{inr0(e.res.total)}</b></div></div></div>
        <p className="text-[11px] text-mute mt-3">Example at {e.R}% p.a. — not a Creditfly or lender rate. Repayment structure depends on the lender.</p>
        <a href="#emi" className="btn-p site-button w-full mt-3">Adjust EMI below<ButtonArrow /></a>
    </div>;
}

export default function LoanAgainstMutualFundsPage() {
    return <>
        <LoanHero chip="Loan Against Mutual Funds"
            title={<>Up to 90% of Your<br /><span className="grad-text">Investment Value.</span></>}
            sub="Get instant liquidity without redeeming your mutual funds. Your investments stay invested and continue to grow while you access the funds you need."
            ctas={<><ContactButton className="btn-p !py-3.5"><ClipboardList size={16} />Contact Us About This Loan</ContactButton><a href="#eligibility" className="btn-g !py-3.5"><BadgeCheck size={16} />Check Eligibility</a></>}>
            <MutualFundEmi />
        </LoanHero>

        <Section id="uses" eyebrow="Use cases" title="Liquidity Without Selling" sub="Use the value of your investments for what you need today." tight>
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-4 md:gap-5">
                {USES.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 md:p-6 h-full"><IconBox icon={I} tone={TONE} size="w-14 h-14" iconSize={26} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Section id="benefits" eyebrow="Why Creditfly" title="Why Choose a Creditfly Loan Against Mutual Funds" className="bg-card/30">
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

        <Section id="documents" eyebrow="Required documents" title="Documents You May Need" sub="Typical documents for a loan against mutual funds. The lender confirms the exact list." className="bg-card/30">
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-4 md:gap-5">
                {DOCS.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 h-full"><IconBox icon={I} tone={TONE} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Faq items={FAQ_MF} id="mffaq" title="Loan Against Mutual Funds FAQs" />
        <div className="max-w-3xl mx-auto px-4 pb-4"><Disclaimer>{DISCLAIMER}</Disclaimer></div>
        <LoanCTA title="Ready to Unlock Your Funds?" sub="Contact our team to learn about your options and next steps." />
    </>;
}