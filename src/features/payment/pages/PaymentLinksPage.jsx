import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Check, Clock3, Copy, Eye, FileText, Home, IndianRupee, Link2, MessageCircle, MessageSquare, RotateCcw, Send, Settings, User } from 'lucide-react';
import ButtonArrow from '../../../components/ButtonArrow';
// Is file ko yahan rakho: src/features/payment/pages/PaymentLinksPage.jsx
// Hero ab PayHero (baaki payment pages jaisa) se bana hai, isliye gap aur background Connected Banking jaisa hi hai.
import { DemoBanner, DemoTag, Faq, PayCTA, PayHero, Section } from '../components/PayKit';
import { calm } from '../../../animations/gsap';
import { P, PRODUCTS, PAY_NOTE } from '../data/content';

const prod = PRODUCTS.find(p => p.slug === 'payment-links');
const STEPS = ['Created', 'Viewed', 'Paid'];
const QUICK = ['500', '1000', '2450', '5000'];
const FEAT_ICONS = [Link2, Send, Clock3, Eye];
const inr = n => '₹' + Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtPhone = d => '+91 ' + (d.length > 5 ? d.slice(0, 5) + ' ' + d.slice(5) : d);
const inp = 'h-14 w-full rounded-2xl border border-line bg-card/70 pr-4 text-[15px] font-semibold outline-none transition-colors focus:border-brand placeholder:text-mute/60';

// ───────────── HERO visual: dashboard + phone. Details (Amount, Purpose, Customer, Phone) type hoti hain ─────────────
// Flow: details type -> Send dabta hai -> customer UPI se pay karta hai -> received + Payment Successful
const D = { amount: '2450', purpose: 'Order 1187', name: 'Priya Nair', phone: '9876512450' };
const FIELDS = ['amount', 'purpose', 'name', 'phone'];
const T = { send: 50, paid: 74, end: 122 }; // 1 tick = 90ms
const START = 6;

function HeroField({ label, value, active }) {
    return <div className="min-w-0">
        <p className="text-[10px] font-semibold text-mute">{label}</p>
        <div className={`mt-1 flex h-9 items-center rounded-xl border px-2.5 text-xs font-bold transition-colors duration-300 ${active ? 'border-brand bg-brand/5' : 'border-line bg-card/50'}`}>
            <span className="truncate">{value}</span>{active && <span className="ml-0.5 inline-block h-3.5 w-px shrink-0 animate-pulse bg-brand" />}
        </div>
    </div>
}

function PaymentsVisual() {
    const [tick, setTick] = useState(() => calm() ? T.paid + 8 : 0);
    useEffect(() => {
        if (calm()) return;
        const t = setInterval(() => { if (!document.hidden) setTick(v => (v + 1) % T.end) }, 90);
        return () => clearInterval(t);
    }, []);

    const typed = k => {
        const start = START + FIELDS.slice(0, FIELDS.indexOf(k)).reduce((a, f) => a + D[f].length, 0);
        return D[k].slice(0, Math.max(0, tick - start));
    };
    const active = tick < T.send ? FIELDS.find(k => typed(k).length < D[k].length) : null;
    const amt = typed('amount'), ph = typed('phone');
    const pressing = tick >= T.send - 3 && tick < T.send, sent = tick >= T.send, paid = tick >= T.paid, paying = sent && !paid && tick >= T.paid - 4;
    const collected = 50700 + (paid ? 2450 : 0);

    return <div className="relative mx-auto w-full max-w-[540px] pb-4 sm:pb-10 sm:pr-10">
        {/* dashboard window */}
        <div className="glass overflow-hidden rounded-3xl">
            <div className="flex items-center gap-2 border-b border-line/70 px-4 py-2.5 text-[11px]">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-2 truncate text-mute">Payments / <b className="text-ink">Payment links</b></span>
                <span className="ml-auto flex shrink-0 items-center gap-2 text-mute">Nova Mart<span className="grid h-7 w-7 place-items-center rounded-full grad text-[10px] font-extrabold text-white">NM</span></span>
            </div>
            <div className="flex">
                <nav aria-hidden="true" className="hidden flex-col gap-2 border-r border-line/70 p-3 sm:flex">
                    {[Home, Link2, IndianRupee, BarChart3, Settings].map((I, i) => <span key={i} className={`grid h-9 w-9 place-items-center rounded-xl ${i === 1 ? 'bg-brand/15 text-brand dark:text-mint' : 'text-mute'}`}><I size={16} /></span>)}
                </nav>
                <div className="grid min-w-0 flex-1 gap-3 p-3 sm:p-4">
                    <div className="grid grid-cols-2 gap-2.5">
                        <div className="rounded-2xl border border-line bg-card/50 p-3"><p className="text-[10px] font-semibold text-mute">Collected today</p><p className="mt-0.5 text-lg font-extrabold tabular-nums sm:text-xl">₹{collected.toLocaleString('en-IN')}</p></div>
                        <div className="rounded-2xl border border-line bg-card/50 p-3"><p className="text-[10px] font-semibold text-mute">Links sent</p><p className="mt-0.5 text-lg font-extrabold tabular-nums sm:text-xl">{24 + (sent ? 1 : 0)}</p></div>
                    </div>
                    <div className="rounded-2xl border border-line bg-card/50 p-3 sm:p-4">
                        <div className="flex items-center justify-between"><b className="text-xs">New payment link</b><span className="text-[10px] text-mute">Expires in 7 days</span></div>
                        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                            <HeroField label="Amount" value={amt ? '₹' + Number(amt).toLocaleString('en-IN') : ''} active={active === 'amount'} />
                            <HeroField label="Purpose" value={typed('purpose')} active={active === 'purpose'} />
                            <HeroField label="Customer" value={typed('name')} active={active === 'name'} />
                            <HeroField label="Phone" value={ph ? fmtPhone(ph) : ''} active={active === 'phone'} />
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                            <span className="flex h-9 min-w-0 flex-1 items-center gap-1.5 rounded-xl bg-brand/10 px-2.5 text-[11px] font-bold text-brand dark:text-mint"><Link2 size={13} className="shrink-0" /><span className="truncate">creditfly.loan/pay/NM{amt}</span></span>
                            <span className={`inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full grad px-4 text-xs font-bold text-white transition-transform duration-200 ${pressing ? 'scale-95' : ''}`}><Send size={13} />Send</span>
                        </div>
                        <p className={`mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-mute transition-opacity duration-300 ${sent ? 'opacity-100' : 'opacity-0'}`}><MessageCircle size={12} className="text-brand" />Sent to {fmtPhone(D.phone)} on WhatsApp</p>
                    </div>
                </div>
            </div>
        </div>

        {/* received toast */}
        <div aria-hidden="true" className={`absolute left-1/2 top-12 z-30 flex -translate-x-1/2 items-center gap-2.5 rounded-2xl glass glass-strong px-3 py-2 shadow-xl transition-all duration-500 sm:left-[30%] sm:translate-x-0 ${paid ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'}`}>
            <span className="grid h-7 w-7 place-items-center rounded-full grad text-white"><Check size={14} strokeWidth={3} /></span>
            <div><p className="text-xs font-extrabold">{inr(D.amount)} received</p><p className="text-[10px] text-mute">{D.name} · UPI</p></div>
        </div>

        {/* phone (tablet / desktop) */}
        <div aria-hidden="true" className="absolute bottom-0 right-0 z-20 hidden w-[168px] rounded-[30px] bg-night p-[6px] shadow-2xl ring-1 ring-white/10 sm:block">
            <div className="flex h-[250px] flex-col items-center rounded-[24px] bg-white px-3 pb-4 pt-2 text-center text-slate-900">
                <div className="flex w-full items-center justify-between text-[9px] font-semibold"><span>12:40</span><span className="h-3.5 w-12 rounded-full bg-night" /><span>5G</span></div>
                {!sent && <div className="my-auto"><MessageCircle size={26} className="mx-auto text-slate-300" /><p className="mt-2 text-[11px] font-semibold text-slate-400">Waiting for link…</p></div>}
                {sent && !paid && <div className="my-auto w-full"><p className="text-[10px] font-semibold text-slate-500">Pay Nova Mart</p><p className="mt-1 text-xl font-extrabold">{inr(D.amount)}</p><p className="text-[10px] text-slate-500">{D.purpose}</p>
                    <span className={`mt-3 inline-flex h-9 w-full items-center justify-center rounded-full grad text-xs font-bold text-white transition-transform duration-200 ${paying ? 'scale-95' : ''}`}>{paying ? 'Processing…' : 'Pay with UPI'}</span></div>}
                {paid && <div className="my-auto"><span className="mx-auto grid h-14 w-14 place-items-center rounded-full border-[3px] border-brand text-brand"><Check size={28} strokeWidth={3} /></span><p className="mt-3 text-[11px] font-semibold">Payment Successful</p><p className="text-lg font-extrabold">{inr(D.amount)}</p></div>}
            </div>
        </div>
    </div>
}

// label + icon wala app-style input (component bahar rakha hai taaki typing me focus na jaye)
function Input({ label, icon: I, prefix, ...p }) {
    return <label className="block">
        <span className="mb-1.5 block px-1 text-[11px] font-bold uppercase tracking-wider text-mute">{label}</span>
        <span className="relative block">
            {I && <I size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-mute" />}
            {prefix && <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-mute">{prefix}</span>}
            <input {...p} className={`${inp} ${prefix ? 'pl-14' : 'pl-11'}`} />
        </span>
    </label>
}

// ── Demo: Amount, Purpose, Customer, Phone bharo -> link banao -> bhejo -> status chalao (sab simulated) ──
function LinkBuilder() {
    const [amount, setAmount] = useState('2450');
    const [purpose, setPurpose] = useState('Order 1187');
    const [name, setName] = useState('Priya Nair');
    const [phone, setPhone] = useState('9876512450');
    const [days, setDays] = useState('7');
    const [made, setMade] = useState(false);
    const [step, setStep] = useState(0);
    const [sentVia, setSentVia] = useState('');
    const [copied, setCopied] = useState(false);
    const res = useRef(null);

    const valid = Number(amount) > 0 && purpose.trim().length > 1 && name.trim().length > 1 && phone.length === 10;
    const code = 'DEMO' + ((Number(amount) || 0) * 7 + name.trim().length * 13 + Number(phone.slice(-3) || 0)).toString(36).toUpperCase();
    const link = `creditfly.loan/pay/${code}`;
    const reset = () => { setMade(false); setStep(0); setSentVia('') };
    const edit = set => v => { set(v); reset() };
    const copy = async () => { try { await navigator.clipboard.writeText(link); setCopied(true); setTimeout(() => setCopied(false), 1500) } catch { /* clipboard blocked: ignore */ } };
    const create = e => {
        e.preventDefault(); if (!valid) return;
        setMade(true); setStep(0); setSentVia('');
        if (window.innerWidth < 1024) setTimeout(() => res.current && res.current.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    };
    const rows = [['Customer', name.trim()], ['Phone', fmtPhone(phone)], ['Purpose', purpose.trim()], ['Expires in', `${days} ${days === '1' ? 'day' : 'days'}`]];

    return <Section id="pl-try" className="bg-card/30" eyebrow="Try it" title="Create a demo payment link" sub="Fill in the details, generate a link, send it and move it through its statuses. Everything here is simulated.">
        <div data-r className="grid lg:grid-cols-2 gap-6 lg:gap-14 items-start max-w-5xl mx-auto">

            {/* ── New payment link (app screen) ── */}
            <form onSubmit={create} aria-label="Payment link details" className="rounded-[32px] border border-line bg-card/40 p-4 sm:p-6 grid gap-4">
                <div className="flex items-center justify-between px-1"><b className="text-base">New payment link</b><DemoTag /></div>

                {/* bada amount (UPI app jaisa) */}
                <div className="rounded-3xl grad text-white px-4 py-5 text-center">
                    <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">Amount</p>
                    <div className="mt-1 flex items-center justify-center gap-1">
                        <span className="text-3xl font-extrabold opacity-80">₹</span>
                        <input aria-label="Amount in rupees" inputMode="decimal" value={amount} onChange={e => edit(setAmount)(e.target.value.replace(/[^0-9.]/g, ''))} placeholder="0" className="w-44 bg-transparent text-center text-4xl font-extrabold outline-none placeholder:text-white/50" />
                    </div>
                    <div className="mt-3 flex justify-center gap-2 flex-wrap">{QUICK.map(q => <button key={q} type="button" onClick={() => edit(setAmount)(q)} className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${amount === q ? 'bg-white text-deep' : 'bg-white/20 text-white'}`}>₹{Number(q).toLocaleString('en-IN')}</button>)}</div>
                </div>

                <Input label="Purpose" icon={FileText} value={purpose} onChange={e => setPurpose(e.target.value)} placeholder="What is this for?" />
                <Input label="Customer" icon={User} value={name} onChange={e => edit(setName)(e.target.value)} placeholder="Full name" autoComplete="off" />
                <Input label="Phone" prefix="+91" value={phone} inputMode="numeric" maxLength={10} onChange={e => edit(setPhone)(e.target.value.replace(/\D/g, '').slice(0, 10))} placeholder="10-digit mobile number" />

                <div>
                    <span className="mb-1.5 block px-1 text-[11px] font-bold uppercase tracking-wider text-mute">Link expires in</span>
                    <div className="grid grid-cols-4 gap-2" role="radiogroup" aria-label="Link expiry">{['1', '3', '7', '15'].map(d => <button key={d} type="button" role="radio" aria-checked={days === d} onClick={() => { setDays(d) }} className={`h-11 rounded-full text-sm font-bold transition-colors ${days === d ? 'grad text-white shadow-lg shadow-brand/30' : 'border border-line text-mute'}`}>{d} {d === '1' ? 'day' : 'days'}</button>)}</div>
                </div>

                {/* mobile par neeche chipka rehta hai (app ke bottom button jaisa) */}
                <div className="sticky bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-10 lg:static pt-1">
                    <button type="submit" disabled={!valid} className="btn-p site-button w-full justify-center !py-4 shadow-xl shadow-brand/30 disabled:opacity-50 disabled:cursor-not-allowed">Create link <ButtonArrow /></button>
                    {!valid && <p className="mt-2 text-center text-[11px] text-mute">Enter amount, purpose, customer and a 10-digit phone number.</p>}
                </div>
            </form>

            {/* ── Result (bottom-sheet jaisa card) ── */}
            <div ref={res} aria-live="polite" className="scroll-mt-24">
                <div className="glass rounded-[32px] p-4 sm:p-6">
                    <div className="flex items-center justify-between px-1"><b className="text-base">Payment page preview</b><DemoTag /></div>
                    <div className="mt-4 rounded-3xl grad text-white px-5 py-5 text-center">
                        <p className="text-xs opacity-80">{name.trim() || 'Customer'}</p>
                        <p className="text-3xl font-extrabold tracking-tight mt-1">{inr(amount)}</p>
                        <p className="text-xs opacity-80 mt-1">{purpose.trim() || 'Payment'}</p>
                    </div>

                    {!made ? <p className="mt-6 mb-2 text-sm text-mute text-center">Press <b>Create link</b> to generate a demo link.</p> : <>
                        <dl className="mt-4 divide-y divide-line/60 text-sm">{rows.map(([k, v]) => <div key={k} className="flex items-center justify-between gap-4 py-2.5"><dt className="text-mute">{k}</dt><dd className="font-bold text-right truncate">{v}</dd></div>)}</dl>

                        <div className="mt-3 flex items-center gap-2 rounded-2xl border border-line px-3.5 h-12">
                            <Link2 size={16} className="text-brand shrink-0" /><span className="truncate text-sm font-bold min-w-0 flex-1">{link}</span>
                            <button type="button" onClick={copy} className="shrink-0 inline-flex items-center gap-1 text-xs font-extrabold text-brand">{copied ? <><Check size={13} />Copied</> : <><Copy size={13} />Copy</>}</button>
                        </div>
                        <p className="mt-1.5 px-1 text-[11px] text-mute">Demo link, not a working URL.</p>

                        {/* bhejo */}
                        <div className="mt-4 grid grid-cols-2 gap-2.5">{[['WhatsApp', MessageCircle], ['SMS', MessageSquare]].map(([n, I]) => <button key={n} type="button" onClick={() => setSentVia(n)} className={`h-12 rounded-2xl text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors ${sentVia === n ? 'grad text-white shadow-lg shadow-brand/30' : 'border border-line'}`}><I size={16} />{n}</button>)}</div>
                        <p className="mt-2 px-1 text-xs text-mute min-h-4">{sentVia ? `Sent to ${fmtPhone(phone)} via ${sentVia} (simulated).` : 'Choose how to send this link.'}</p>

                        <ol className="mt-4 flex items-center" aria-label="Link status">{STEPS.map((s, i) => <li key={s} className="flex items-center flex-1 last:flex-none">
                            <span className={`w-7 h-7 shrink-0 rounded-full grid place-items-center text-[11px] font-extrabold transition-colors duration-300 ${i <= step ? 'grad text-white' : 'border border-line text-mute'}`}>{i < step || (i === 2 && step === 2) ? <Check size={13} strokeWidth={3} /> : i + 1}</span>
                            <span className={`ml-2 text-xs font-bold ${i <= step ? 'text-ink' : 'text-mute'}`}>{s}</span>
                            {i < 2 && <span className={`mx-2 h-px flex-1 transition-colors duration-500 ${i < step ? 'bg-brand' : 'bg-line'}`} />}
                        </li>)}</ol>

                        <div className="mt-4 flex gap-2.5">
                            {step < 2 ? <button type="button" onClick={() => setStep(step + 1)} className="btn-p flex-1 justify-center !py-3.5">{step === 0 ? 'Simulate: customer opens link' : 'Simulate: customer pays'}</button>
                                : <p className="flex-1 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-bold text-center py-3.5">{inr(amount)} received (simulated)</p>}
                            <button type="button" onClick={reset} aria-label="Start over" className="w-12 h-12 shrink-0 rounded-full border border-line grid place-items-center text-mute hover:text-brand hover:border-brand"><RotateCcw size={16} /></button>
                        </div>
                    </>}
                </div>
            </div>
        </div>
    </Section>
}

export default function PaymentLinksPage() {
    return <>
        {/* 1) Hero: PayHero (baaki payment pages jaisa gap + background) */}
        <PayHero chip="Payment Links" icon={Link2}
            title={<>Collect Payments with <span className="grad-text">One Simple Link</span></>}
            sub="Create a payment link in seconds and share it on WhatsApp or SMS. Customers pay by UPI, card or net banking, with no website or app needed."
            ctas={<>
                <Link to={P} className="btn-p site-button !py-3.5">Explore Payment Gateway <ButtonArrow /></Link>
                <a href="#pl-try" className="btn-g !py-3.5">Try the demo</a>
            </>}>
            <PaymentsVisual />
        </PayHero>

        <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
            <DemoBanner>Demo preview only. Payment links shown here are simulated and are not working URLs.</DemoBanner>
        </div>

        {/* 2) Overview + benefits (mobile par chips) */}
        <Section id="pl-overview" eyebrow="Overview" title="What is a payment link?" tight>
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
                <p data-r className="text-base md:text-lg text-mute leading-relaxed">{prod.overview}</p>
                <ul data-stagger className="flex flex-wrap gap-2 lg:grid lg:gap-0">{prod.benefits.map(b => <li key={b} className="flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-[13px] font-semibold lg:gap-3 lg:rounded-none lg:border-0 lg:border-b lg:border-line/70 lg:px-0 lg:py-4 lg:text-base lg:first:pt-0">
                    <span className="w-5 h-5 lg:w-6 lg:h-6 shrink-0 rounded-full grad grid place-items-center text-white"><Check size={12} strokeWidth={3} /></span>{b}</li>)}</ul>
            </div>
        </Section>

        {/* 3) Features */}
        <Section id="pl-features" eyebrow="Features" title="Everything you need to collect" className="bg-card/30" tight>
            <div data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {prod.features.map(([t, d], i) => {
                    const Icon = FEAT_ICONS[i % FEAT_ICONS.length]; return <article key={t} className="glass lift rounded-3xl p-5">
                        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand/10 text-brand dark:text-mint"><Icon size={19} /></span>
                        <h3 className="mt-4 font-extrabold">{t}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-mute">{d}</p>
                    </article>
                })}
            </div>
        </Section>

        {/* 4) How it works */}
        <Section id="pl-how" eyebrow="How it works" title="From request to paid in four steps" tight>
            <ol data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {prod.how.map(([t, d], i) => <li key={t} className="glass rounded-3xl p-5">
                    <span className="grid h-10 w-10 place-items-center rounded-full grad text-sm font-extrabold text-white">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-4 font-extrabold">{t}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-mute">{d}</p>
                </li>)}
            </ol>
        </Section>

        {/* 5) Interactive demo */}
        <LinkBuilder />

        {/* 6) FAQ + CTA */}
        <Faq items={prod.faqs} id="plfaq" title="Payment Links FAQs" bg />
        {/* <PayCTA title="Ready to collect with payment links?" sub="Talk with the Creditfly team about your collection workflow and the payment partners it may require." primary={['Explore Payment Gateway', P]} /> */}
        {/* <p className="px-4 pb-10 pt-2 text-center text-xs text-mute max-w-3xl mx-auto">{PAY_NOTE}</p> */}
    </>
}