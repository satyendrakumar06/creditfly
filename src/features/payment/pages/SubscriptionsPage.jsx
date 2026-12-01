// src/features/payment/pages/SubscriptionsPage.jsx
// PersonalLoanPage jaisi hi structure: LoanHero + Section + glass cards + Faq + Disclaimer + LoanCTA.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Repeat, BadgeCheck, Check, Smartphone, Link2, CalendarCheck, Activity, Receipt, Layers, Users, Tv, GraduationCap, Cloud, Building2, Landmark, UserCheck, FileText } from 'lucide-react';
import ButtonArrow from '../../../components/ButtonArrow';
import { Section, IconBox } from '../../../components/ui';
import { Faq } from '../../../components/sections';
import { inr0 } from '../../../loanData';
import { LoanHero, LoanCTA, Disclaimer } from '../../../components/loans/LoanKit';
import { useContact } from '../../../context/ContactContext';

// ── content (yahin se text badlo) ──
const TONE = 'from-brand to-mint';
const USES = [
    ['Memberships', 'Collect monthly or yearly fees for clubs, gyms and communities.', Users],
    ['OTT and media', 'Renew plans automatically so viewers never lose access.', Tv],
    ['Fees and instalments', 'Recurring fee collection for schools, institutes and courses.', GraduationCap],
    ['Software and services', 'Bill customers on a schedule for apps, tools and services.', Cloud],
];
const BENEFITS = [
    ['Automated recurring payments', 'Customers authorise once, and each cycle is collected automatically.', Repeat],
    ['Flexible billing cycles', 'Set monthly, quarterly, yearly or your own schedule.', CalendarCheck],
    ['Familiar payment modes', 'Collect through UPI and cards, as supported by our payment partners.', Smartphone],
    ['Share a link to subscribe', 'Send a link so customers can start a subscription in a few taps.', Link2],
    ['Live payment tracking', 'See every renewal and its status in one dashboard.', Activity],
    ['Clear receipts', 'Customers get a receipt for each payment.', Receipt],
];
const STEPS = [
    ['Create a plan', 'Set the amount and billing cycle.'],
    ['Share with customers', 'Send a subscription link or add it to your checkout.'],
    ['Customer authorises once', 'A one-time approval for future payments.'],
    ['Collect automatically', 'Each cycle is charged and tracked for you.'],
];
const WHO = ['Businesses that collect repeat payments: memberships, OTT platforms, schools, software and services', 'Completed business KYC and verification, as required', 'A bank account to receive settlements', 'Acceptance of the terms of our payment partners'];
const DOCS = [
    ['Owner KYC', 'PAN card, Aadhaar or another valid ID', UserCheck],
    ['Business proof', 'Registration, GST or Udyam certificate, as applicable', Building2],
    ['Bank account details', 'Account number and IFSC or a cancelled cheque', Landmark],
    ['Business details', 'Website or app details and what you sell', FileText],
];
const FAQ_SUB = [
    ['What are subscription payments?', 'A subscription lets you collect payments from a customer on a repeating schedule, such as every month or every year, after they approve it once.'],
    ['Which payment modes are supported?', 'Recurring collection works through the modes supported by our payment partners, such as UPI and cards. Availability can vary by partner and by bank.'],
    ['Can my customers cancel a subscription?', 'Customers can stop a subscription as per the rules of their payment mode and bank. You can also manage and pause plans from your side.'],
    ['What happens if a payment fails?', 'Failed attempts are shown in your dashboard with their status, so you can follow up with the customer. Retry behaviour depends on the payment mode.'],
    ['When do I receive my money?', 'Settlements follow the schedule of your payment partner and your account type. The exact timeline is shared during onboarding.'],
    ['How do I get started?', 'Use Contact Sales to talk to our team. We will guide you through verification and set-up.'],
];

// hero ke right me preview: plan ka amount + billing cycle chuno, agle 3 payments ki tareekh dekho (illustrative)
const CYCLES = [['Monthly', 1, 12], ['Quarterly', 3, 4], ['Yearly', 12, 1]];
function SubscriptionPreview() {
    const [amt, setAmt] = useState(499), [ci, setCi] = useState(0);
    const [name, step, perYear] = CYCLES[ci];
    const MIN = 99, MAX = 9999;
    const next = [0, 1, 2].map(i => { const d = new Date(); d.setMonth(d.getMonth() + step * (i + 1)); return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) });
    return <div data-float className="glass rounded-[28px] p-5 md:p-6 shadow-2xl shadow-brand/10">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2.5"><IconBox icon={Repeat} size="w-10 h-10" iconSize={18} /><b>Plan preview</b></div><span className="chip !py-0.5">Illustrative</span></div>
        <div className="mt-4"><div className="flex justify-between text-sm font-bold"><label htmlFor="sub-a">Amount per cycle</label><span className="text-brand">{inr0(amt)}</span></div>
            <input id="sub-a" type="range" min={MIN} max={MAX} step="50" value={amt} onChange={x => setAmt(+x.target.value)} style={{ '--p': ((amt - MIN) / (MAX - MIN) * 100) + '%' }} /></div>
        <div className="mt-1 flex flex-wrap gap-2">{CYCLES.map(([n], i) => <button key={n} onClick={() => setCi(i)} aria-pressed={ci === i} className={`px-3 py-1.5 rounded-full text-xs font-bold ${ci === i ? 'bg-brand text-white' : 'glass text-mute'}`}>{n}</button>)}</div>
        <div className="mt-4 rounded-3xl grad text-white p-5"><p className="text-xs text-white/80">{name} plan, collected automatically</p><p className="text-4xl font-extrabold tracking-tight" aria-live="polite">{inr0(amt)}</p>
            <div className="mt-3 grid gap-1.5 text-xs">{next.map((d, i) => <div key={i} className="flex items-center justify-between rounded-xl bg-white/15 px-3 py-2"><span className="text-white/80">Payment {i + 1}</span><b>{d}</b></div>)}</div></div>
        <p className="text-[11px] text-mute mt-3">Collected {perYear}× a year, about {inr0(amt * perYear)} per customer per year. Example only.</p>
    </div>;
}

export default function SubscriptionsPage() {
    const { open } = useContact();
    return <>
        {/* navbar ke neeche jagah (PaymentLayout wala spacer yahin, taaki layout par depend na rahe) */}
        <div aria-hidden="true" className="h-[calc(env(safe-area-inset-top)+4.25rem)] lg:h-[5.25rem]" />
        <LoanHero chip="Subscriptions"
            title={<>Revenue That<br /><span className="grad-text">Renews Itself.</span></>}
            sub="Automated recurring payments for memberships, OTT platforms, fees and services. Customers approve once, and every cycle is collected for you."
            ctas={<><button onClick={open} className="btn-p !py-3.5"><Repeat size={16} />Contact Sales</button><Link to="/payment-gateway" className="btn-g !py-3.5"><BadgeCheck size={16} />Explore Payments</Link></>}>
            <SubscriptionPreview />
        </LoanHero>

        <Section id="uses" eyebrow="Use cases" title="Built for Repeat Payments" sub="Wherever customers pay on a schedule." tight>
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-4 md:gap-5">
                {USES.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 md:p-6 h-full"><IconBox icon={I} tone={TONE} size="w-14 h-14" iconSize={26} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Section id="benefits" eyebrow="Why Creditfly" title="Why Choose Creditfly Subscriptions" className="bg-card/30">
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-3 md:gap-5">
                {BENEFITS.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 md:p-6 h-full"><IconBox icon={I} tone={TONE} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Section id="how" eyebrow="How it works" title="How Subscriptions Work">
            <ol data-stagger className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                {STEPS.map(([t, d], i) => <li key={t} className="glass rounded-2xl p-4 flex gap-3.5 items-start"><span className="w-10 h-10 rounded-full grad text-white font-extrabold grid place-items-center shrink-0">{i + 1}</span><div><h3 className="font-extrabold">{t}</h3><p className="text-sm text-mute mt-0.5">{d}</p></div></li>)}
            </ol>
            <div className="mt-8 text-center"><button onClick={open} className="btn-p"><Repeat size={16} />Talk to our team</button></div>
        </Section>

        <Section id="eligibility" eyebrow="Who can use it" title="Who Can Get Started" sub="Requirements are confirmed during onboarding and depend on our payment partners." className="bg-card/30">
            <div className="grid lg:grid-cols-2 gap-5 items-center">
                <div data-stagger className="grid gap-3">
                    {WHO.map(x => <div key={x} className="glass rounded-2xl p-4 flex gap-3 font-semibold text-sm"><span className="w-6 h-6 rounded-full grad text-white grid place-items-center shrink-0"><Check size={13} strokeWidth={3} /></span>{x}</div>)}
                </div>
                <div data-r className="glass rounded-[28px] p-6 md:p-8"><IconBox icon={Layers} size="w-14 h-14" iconSize={26} /><h3 className="mt-4 text-xl font-extrabold">Part of one payments platform</h3><p className="mt-2 text-mute text-sm">Use subscriptions together with payment links, UPI payments, checkout and settlements from the same dashboard.</p><Link to="/payment-gateway" className="btn-p site-button mt-5">Explore payments<ButtonArrow /></Link></div>
            </div>
        </Section>

        <Section id="documents" eyebrow="Onboarding" title="What You May Need" sub="Typical details for onboarding. The exact list is confirmed by our team.">
            <div data-stagger className="snap-row md:grid-cols-2 lg:grid-cols-4 md:gap-5">
                {DOCS.map(([t, d, I]) => <div key={t} className="glass lift group rounded-3xl p-5 h-full"><IconBox icon={I} tone={TONE} /><h3 className="mt-4 text-lg font-extrabold">{t}</h3><p className="mt-1.5 text-sm text-mute">{d}</p></div>)}
            </div>
        </Section>

        <Faq items={FAQ_SUB} id="subfaq" title="Subscriptions FAQs" bg />
        {/* <div className="max-w-3xl mx-auto px-4 pb-4"><Disclaimer>Features, supported payment modes and settlement timelines depend on our payment partners and your onboarding. The amounts and dates shown above are examples only.</Disclaimer></div> */}
        {/* <LoanCTA title="Ready to Automate Your Collections?" sub="Talk to our team and set up subscriptions for your business." primary={['Explore Payments', '/online-payments/payment-gateway']} /> */}
    </>;
}