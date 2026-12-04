// src/features/payment/pages/PaymentGateway.jsx
// Creditfly Payment Gateway: design-first page, 10 sections, har section ki alag composition.
// Header / Footer / routes / theme ko touch nahi kiya gaya hai.
import ButtonArrow from '../../../components/ButtonArrow';
import { Faq } from '../../../components/sections';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, X, Plus, Copy, Play, RotateCcw, Lock, Layers, Smartphone, CreditCard, Landmark, Store, User, Network, ShoppingBag, Shirt, Server, Bell, ClipboardCheck, GraduationCap, Plane, AppWindow, Building2 } from 'lucide-react';
import { VolumeChart } from '../components/Charts';
import { METHODS, PRODUCTS, PAY_FAQS, P } from '../data/content';
import { DAILY } from '../data/demo';
import { ENDPOINTS, gen } from '../developer/samples';
import { useContact } from '../../../context/ContactContext';

gsap.registerPlugin(ScrollTrigger);

// ── content (yahin se text badlo) ──
// abhi sirf UPI payments aur Payment links dikhte hain (baaki pages ban jaane par filter hata dena)
const WAYS = [...METHODS.filter(m => m.slug === 'upi-payments'), ...PRODUCTS.filter(m => m.slug === 'payment-links')];
const DOCS_PATH = `${P}/developers`; // developer docs ka route yahan se badlo
const AMT = '₹1,299';

/* ───────────── helpers ───────────── */
const css = `
@keyframes pg-dash{to{stroke-dashoffset:-24}}
@keyframes pg-ring{0%{transform:scale(.6);opacity:.5}100%{transform:scale(1.7);opacity:0}}
@keyframes pg-pop{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:none}}
@keyframes pg-spin{to{transform:rotate(360deg)}}
@keyframes pg-draw{to{stroke-dashoffset:0}}
@keyframes pg-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes pg-twinkle{0%,100%{opacity:.12}50%{opacity:.7}}
@keyframes pg-blink{50%{opacity:0}}
.pg-dash{stroke-dasharray:5 7;animation:pg-dash 1s linear infinite}
.pg-ring{animation:pg-ring 3.2s ease-out infinite}
.pg-pop{animation:pg-pop .45s ease-out both}
.pg-spin{animation:pg-spin .8s linear infinite}
.pg-rot{animation:pg-spin 24s linear infinite}
.pg-draw{stroke-dasharray:40;stroke-dashoffset:40;animation:pg-draw .6s .1s ease-out forwards}
.pg-float{animation:pg-float 6s ease-in-out infinite}
.pg-twinkle{animation:pg-twinkle 4s ease-in-out infinite}
.pg-caret{animation:pg-blink 1s steps(1) infinite}
@media (prefers-reduced-motion:reduce){.pg-dash,.pg-ring,.pg-pop,.pg-spin,.pg-rot,.pg-float,.pg-twinkle,.pg-caret{animation:none}.pg-draw{animation:none;stroke-dashoffset:0}}
`;
const reduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const inr = v => '₹' + Number(v).toLocaleString('en-IN');

function useMedia(q) {
    const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(q).matches);
    useEffect(() => {
        const mq = window.matchMedia(q), f = () => setM(mq.matches);
        f(); mq.addEventListener('change', f);
        return () => mq.removeEventListener('change', f);
    }, [q]);
    return m;
}
function useInView(ref, { once = false, margin = '0px' } = {}) {
    const [v, setV] = useState(false);
    useEffect(() => {
        const el = ref.current; if (!el) return;
        const io = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { setV(true); if (once) io.disconnect(); } else if (!once) setV(false);
        }, { rootMargin: margin, threshold: 0.2 });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return v;
}
// path par har point ki nearest length (stage thresholds ke liye)
const nearestLens = (path, pts) => {
    const L = path.getTotalLength();
    return pts.map(([x, y]) => { let best = 0, bd = Infinity; for (let l = 0; l <= L; l += 3) { const p = path.getPointAtLength(l); const d = (p.x - x) ** 2 + (p.y - y) ** 2; if (d < bd) { bd = d; best = l; } } return best; });
};
// text mask reveal: <M> ke andar ka text neeche se uthta hai
const M = ({ children, className = '' }) => <span className="block overflow-hidden pb-[.12em] -mb-[.12em]"><span data-mask className={`block ${className}`}>{children}</span></span>;
function useMask(root) {
    useEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            gsap.utils.toArray('[data-mask]').forEach(el => gsap.from(el, { yPercent: 108, duration: 1.05, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));
        }, root);
        return () => ctx.revert();
    }, []);
}
const Seg = ({ value, onChange, options, dark }) => (
    <div role="group" className={`inline-flex rounded-full p-1 text-xs font-bold ${dark ? 'bg-white/10' : 'glass'}`}>
        {options.map(([v, l]) => <button key={v} onClick={() => onChange(v)} aria-pressed={value === v} className={`px-3.5 py-1.5 rounded-full transition-colors ${value === v ? 'bg-brand text-white' : dark ? 'text-white/60' : 'text-mute'}`}>{l}</button>)}
    </div>
);
const Wrap = ({ children, className = '' }) => <div className={`relative max-w-7xl mx-auto px-4 sm:px-6 ${className}`}>{children}</div>;

/* ═════════════ 01 · HERO ═════════════ */
const H_NODES = [
    { x: 70, y: 110, label: 'UPI', I: Smartphone }, { x: 70, y: 270, label: 'Cards', I: CreditCard },
    { x: 530, y: 110, label: 'Banks', I: Landmark }, { x: 530, y: 270, label: 'Merchant', I: Store },
];
const H_PATHS = [
    ['hp1', 'M100,110 C190,110 200,250 238,250'], ['hp2', 'M100,270 C170,270 200,250 238,250'],
    ['hp3', 'M362,250 C400,250 420,110 500,110'], ['hp4', 'M362,250 C420,250 450,270 500,270'],
];
const Particle = ({ path, dur, begin }) => <circle r="4.5" fill="#00D69A" filter="url(#hglow)"><animateMotion dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite"><mpath href={`#${path}`} /></animateMotion></circle>;
const Layer = ({ depth, cls = '', delay = 0, children }) => (
    <div data-depth={depth} className={cls}><div className="h-layer"><div className="pg-float" style={{ animationDelay: `${delay}s` }}>{children}</div></div></div>
);
function MiniCheckout({ phase }) {
    return <div className="glass rounded-3xl p-4 shadow-2xl shadow-brand/25 w-full">
        <div className="flex items-center justify-between text-[11px] font-bold text-mute"><span className="flex items-center gap-1.5"><span className="w-5 h-5 rounded-md grad text-white grid place-items-center text-[10px] font-extrabold">C</span>Creditfly checkout</span><Lock size={12} /></div>
        <p className="mt-2 text-[11px] text-mute">Urban Threads · Order 10482</p>
        <p className="text-3xl font-extrabold tracking-tight">{AMT}</p>
        <div className="mt-3 flex gap-1.5 text-[11px] font-bold">{['UPI', 'Card', 'Net banking'].map((m, i) => <span key={m} className={`px-2.5 py-1 rounded-full ${i === 0 ? 'bg-brand text-white' : 'bg-bg/60 text-mute'}`}>{m}</span>)}</div>
        <span aria-hidden="true" className={`mt-3 flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold text-white transition-colors duration-500 ${phase === 2 ? 'bg-emerald-500' : 'bg-brand'}`}>
            {phase === 0 && <>Pay {AMT}</>}
            {phase === 1 && <><span className="pg-spin w-4 h-4 rounded-full border-2 border-white/40 border-t-white" />Processing</>}
            {phase === 2 && <><Check size={16} strokeWidth={3} />Paid</>}
        </span>
    </div>;
}
function Hero({ open }) {
    const root = useRef(null);
    const RM = reduced();
    const [phase, setPhase] = useState(RM ? 2 : 0);
    useEffect(() => {
        if (RM) return;
        const seq = [[0, 1800], [1, 1300], [2, 2800]]; let i = 0, t;
        const next = () => { setPhase(seq[i][0]); t = setTimeout(() => { i = (i + 1) % 3; next(); }, seq[i][1]); };
        next();
        return () => clearTimeout(t);
    }, []);
    useEffect(() => {
        if (RM) return;
        let mv;
        const ctx = gsap.context(() => {
            gsap.from('.h-layer', { opacity: 0, scale: .92, y: 36, duration: 1.2, stagger: .14, ease: 'power3.out', delay: .25 });
            gsap.from('.h-fade', { opacity: 0, y: 18, duration: .9, stagger: .1, ease: 'power3.out', delay: .7 });
            if (window.matchMedia('(pointer:fine)').matches) {
                const qs = gsap.utils.toArray('[data-depth]').map(el => ({ d: +el.dataset.depth, x: gsap.quickTo(el, 'x', { duration: .9, ease: 'power3' }), y: gsap.quickTo(el, 'y', { duration: .9, ease: 'power3' }) }));
                mv = e => { const r = root.current.getBoundingClientRect(); const nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5; qs.forEach(q => { q.x(nx * q.d); q.y(ny * q.d); }); };
                root.current.addEventListener('pointermove', mv);
            }
        }, root);
        return () => { if (mv && root.current) root.current.removeEventListener('pointermove', mv); ctx.revert(); };
    }, []);
    return <section ref={root} className="relative overflow-x-clip pt-6 md:pt-8 pb-8 md:pb-14 flex items-center">
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-12%] w-[62vw] h-[62vw] rounded-full bg-brand/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-mint/20 blur-3xl" />
        <Wrap className="w-full grid lg:grid-cols-[1.05fr_.95fr] gap-8 lg:gap-12 items-center">
            <div>
                <h1 className="tilt page-title mt-4">
                    <M>Payments</M><M>Move Business</M><M><span className="grad-text">Forward.</span></M>
                </h1>
                <p className="h-fade mt-4 md:mt-5 max-w-md text-sm leading-relaxed font-normal md:text-lg text-mute">One intelligent gateway connecting customers, businesses and financial networks.</p>
                <div className="page-ctas h-fade mt-6 flex flex-wrap gap-3">
                    <button onClick={open} className="btn-p site-button !py-3.5">Get Started</button>
                    <a href="#journey" className="btn-g site-button !py-3.5">See how a payment moves</a>
                </div>
                <p className="h-fade mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-mute">
                    <span>Start with</span>
                    {WAYS.map(m => <Link key={m.slug} to={`${P}/${m.slug}`} className="inline-flex items-center gap-1 font-bold text-ink hover:text-brand dark:hover:text-mint transition-colors">{m.name}<ArrowRight size={14} /></Link>)}
                </p>
            </div>

            <div className="relative w-full max-w-[600px] mx-auto lg:ml-auto">
                <svg viewBox="0 0 600 600" className="w-full h-auto block overflow-visible text-brand dark:text-mint" aria-hidden="true">
                    <defs>
                        <linearGradient id="hg" x1="0" x2="1"><stop offset="0" stopColor="#00B889" /><stop offset="1" stopColor="#00D69A" /></linearGradient>
                        <radialGradient id="hrad" cx="50%" cy="50%" r="50%">
                            <stop offset="0" stopColor="#00D69A" stopOpacity=".22" />
                            <stop offset="1" stopColor="#00D69A" stopOpacity="0" />
                        </radialGradient>
                        <filter id="hglow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                    </defs>

                    {/* rounded rings: green, desktop par bhi saaf dikhengi */}
                    <circle cx="300" cy="250" r="230" fill="url(#hrad)" />
                    <circle cx="300" cy="250" r="230" fill="none" stroke="#00B889" strokeOpacity=".35" strokeWidth="1.5" />
                    <circle cx="300" cy="250" r="170" fill="none" stroke="#00B889" strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="3 8" />
                    <circle cx="300" cy="250" r="110" fill="none" stroke="#00B889" strokeOpacity=".4" strokeWidth="1.5" />

                    {H_PATHS.map(([id, d]) => <g key={id}>
                        <path d={d} fill="none" stroke="url(#hg)" strokeWidth="5" opacity=".35" filter="url(#hglow)" />
                        <path id={id} d={d} fill="none" stroke="currentColor" strokeWidth="1.6" className="pg-dash" />
                    </g>)}
                    {!RM && H_PATHS.map(([id], i) => <g key={id}><Particle path={id} dur={2.6 + i * .3} begin={i * .5} /><Particle path={id} dur={2.6 + i * .3} begin={1.4 + i * .5} /></g>)}
                    <circle className="pg-ring" cx="300" cy="250" r="62" fill="none" stroke="currentColor" strokeWidth="2" style={{ transformOrigin: '300px 250px' }} />
                    <circle cx="300" cy="250" r="62" fill="url(#hg)" filter="url(#hglow)" />
                    <Layers x={276} y={226} size={48} strokeWidth={2} color="#fff" />
                    <text x="300" y="338" textAnchor="middle" className="fill-ink font-extrabold" style={{ fontSize: 21 }}>Creditfly Gateway</text>

                    {H_NODES.map(({ x, y, label, I }) => <g key={label}>
                        <circle cx={x} cy={y} r="42" fill="#00B889" opacity=".14" />
                        <circle cx={x} cy={y} r="31" style={{ fill: 'rgb(var(--card))' }} stroke="#00B889" strokeOpacity=".7" strokeWidth="2.5" />
                        <I x={x - 13} y={y - 13} size={26} strokeWidth={2} className="text-brand dark:text-mint" />
                        <text x={x} y={y + 62} textAnchor="middle" className="fill-ink font-bold" style={{ fontSize: 20 }}>{label}</text>
                    </g>)}
                </svg>
                <Layer depth={26} delay={0} cls="relative -mt-6 mx-auto w-[88%] sm:absolute sm:mt-0 sm:left-[-4%] sm:bottom-[1%] sm:w-[54%] z-10"><MiniCheckout phase={phase} /></Layer>
                <Layer depth={40} delay={1.2} cls="absolute right-0 sm:right-[-3%] top-[58%] w-[46%] sm:w-[40%] z-10 hidden sm:block">
                    <div className={`glass rounded-2xl px-3.5 py-3 flex items-center gap-2.5 shadow-xl shadow-brand/25 transition-all duration-500 ${phase === 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
                        <span className="w-8 h-8 rounded-full grad text-white grid place-items-center shrink-0"><Check size={15} strokeWidth={3} /></span>
                        <span className="leading-tight"><b className="block text-xs">Payment successful</b><span className="text-[11px] text-mute">{AMT} received</span></span>
                    </div>
                </Layer>
            </div>
        </Wrap>
    </section>;
}

/* ═════════════ 02 · PAYMENT JOURNEY (pinned, scroll-scrubbed) ═════════════ */
const J_STOPS = [
    { I: User, t: 'Customer', s: 'Taps Pay now' }, { I: ShoppingBag, t: 'Checkout', s: 'Chooses how to pay' },
    { I: Layers, t: 'Creditfly Gateway', s: 'Validates and routes' }, { I: Network, t: 'Payment network', s: 'Carries the request' },
    { I: Landmark, t: "Customer's bank", s: 'Approves or declines' },
];
const J_LAYOUT = {
    desk: { vb: '0 0 1900 560', d: 'M100,420 C310,420 400,210 570,210 S830,340 975,340 S1235,200 1400,200 S1660,380 1790,380', pts: [[100, 420], [570, 210], [975, 340], [1400, 200], [1790, 380]], side: ['below', 'above', 'below', 'above', 'below'] },
    mob: { vb: '0 0 360 620', d: 'M80,70 C80,120 250,130 250,190 S130,270 130,320 S260,390 260,440 S150,510 150,560', pts: [[80, 70], [250, 190], [130, 320], [260, 440], [150, 560]], side: ['r', 'l', 'r', 'l', 'r'] },
};
const HEADER_H = 88; // header ki approx height (px); heading header ke neeche chhup rahi ho to badhao, zyada gap ho to ghatao

function Journey() {
    const desk = useMedia('(min-width: 768px)');
    const cfg = desk ? J_LAYOUT.desk : J_LAYOUT.mob;
    const sec = useRef(null), base = useRef(null), prog = useRef(null), pk = useRef(null);
    const [act, setAct] = useState(0);
    const RM = reduced();
    useEffect(() => {
        const path = base.current, L = path.getTotalLength(), stops = nearestLens(path, cfg.pts);
        prog.current.style.strokeDasharray = L;
        let last = -2;
        const set = p => {
            const len = clamp(p, 0, 1) * L;
            prog.current.style.strokeDashoffset = L - len;
            const pt = path.getPointAtLength(len);
            pk.current.setAttribute('cx', pt.x); pk.current.setAttribute('cy', pt.y);
            let a = 0; stops.forEach((s, i) => { if (len >= s - 2) a = i; });
            if (a !== last) { last = a; setAct(a); }
        };
        if (RM) { set(1); return; }
        set(0);
        const ctx = gsap.context(() => {
            ScrollTrigger.create({ trigger: sec.current, start: `top top+=${HEADER_H}`, end: `+=${desk ? 2600 : 2000}`, pin: true, anticipatePin: 1, scrub: .5, onUpdate: s => set(s.progress / .94) });
        }, sec);
        return () => ctx.revert();
    }, [desk]);
    const lab = (i, x, y, r) => desk
        ? (cfg.side[i] === 'above' ? { x, ty: y - r - 44, sy: y - r - 16, a: 'middle' } : { x, ty: y + r + 40, sy: y + r + 66, a: 'middle' })
        : (cfg.side[i] === 'l' ? { x: x - r - 14, ty: y - 2, sy: y + 20, a: 'end' } : { x: x + r + 14, ty: y - 2, sy: y + 20, a: 'start' });
    return <section id="journey" ref={sec} style={RM ? undefined : { height: `calc(100svh - ${HEADER_H}px)`, minHeight: 520 }} className={`relative flex flex-col overflow-hidden ${RM ? 'py-6 md:py-12' : 'pt-6 md:pt-8'}`}>
        {/* baaki sections jaisa hi gap */}
        <Wrap className="w-full">
            <h2 className="section-title">
                <span className="block">One Click.</span>
                <span className="block"><span className="grad-text">A Journey of Connections.</span></span>
            </h2>
        </Wrap>
        <div className={`px-4 sm:px-6 max-w-7xl mx-auto w-full min-h-0 ${RM ? '' : 'flex-1'}`}>
            <svg viewBox={cfg.vb} preserveAspectRatio="xMidYMid meet" className={`block mx-auto ${RM ? 'w-full h-auto' : 'w-full h-full'}`} role="img" aria-label="A payment travels from the customer through checkout, the Creditfly gateway and the payment network to the customer's bank.">
                <defs><filter id="jglow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>

                {/* pehle path + packet, taaki nodes ke peeche rahein */}
                <path ref={base} d={cfg.d} fill="none" className="stroke-line" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" />
                <path ref={prog} d={cfg.d} fill="none" className="stroke-brand" strokeWidth="4" strokeLinecap="round" />
                <circle ref={pk} r="9" className="fill-mint" filter="url(#jglow)" />

                {/* nodes baad me, taaki packet inke neeche se nikle */}
                {J_STOPS.map(({ I, t, s }, i) => {
                    const [x, y] = cfg.pts[i], big = i === 2, r = big ? (desk ? 56 : 36) : (desk ? 38 : 26), ic = Math.round(r * .9), on = i <= act, l = lab(i, x, y, r);
                    return <g key={t}>
                        {big && on && <circle className="pg-ring stroke-brand" cx={x} cy={y} r={r + 12} fill="none" strokeWidth="2" style={{ transformOrigin: `${x}px ${y}px` }} />}
                        <circle cx={x} cy={y} r={r} strokeWidth="2" className={`transition-colors duration-500 ${on ? 'fill-brand stroke-brand' : 'fill-bg stroke-line'}`} />
                        <I x={x - ic / 2} y={y - ic / 2} size={ic} className={`transition-colors duration-500 ${on ? 'text-white' : 'text-mute'}`} />
                        <text x={l.x} y={l.ty} textAnchor={l.a} className={`font-extrabold transition-colors duration-500 ${i === act ? 'fill-brand' : on ? 'fill-current' : 'fill-mute'}`} style={{ fontSize: desk ? 28 : 17 }}>{t}</text>
                        <text x={l.x} y={l.sy} textAnchor={l.a} className="fill-mute" style={{ fontSize: desk ? 19 : 13 }}>{s}</text>
                    </g>;
                })}
            </svg>
        </div>
        {!RM && <p className="pb-4 pt-1 text-center text-xs font-semibold text-mute">Scroll to follow a {AMT} payment · Simulation</p>}
    </section>;
}

/* ═════════════ 03 · CHECKOUT EXPERIENCE ═════════════ */
const PAY_METHODS = [['upi', 'UPI', Smartphone], ['card', 'Card', CreditCard], ['nb', 'Net banking', Landmark]];
function CheckoutSection() {
    const ref = useRef(null), tm = useRef(null);
    const [method, setMethod] = useState('upi');
    const [phase, setPhase] = useState('idle');
    useEffect(() => () => clearTimeout(tm.current), []);
    useEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            const st = { trigger: ref.current, scrub: true, start: 'top bottom', end: 'bottom top' };
            gsap.to('.c-back', { yPercent: -9, ease: 'none', scrollTrigger: st });
            gsap.to('.c-front', { yPercent: 7, ease: 'none', scrollTrigger: st });
        }, ref);
        return () => ctx.revert();
    }, []);
    const pay = () => { if (phase !== 'idle') return; setPhase('processing'); tm.current = setTimeout(() => setPhase('success'), reduced() ? 200 : 1600); };
    const reset = () => { clearTimeout(tm.current); setPhase('idle'); };
    const ok = phase === 'success';
    return <section ref={ref} className="relative overflow-hidden py-6 md:py-12">
        <div aria-hidden="true" className="absolute right-[-18%] top-1/2 -translate-y-1/2 w-[70vw] h-[70vw] max-w-[900px] max-h-[900px] rounded-full bg-gradient-to-br from-brand/15 via-mint/10 to-transparent blur-2xl" />
        <Wrap className="grid lg:grid-cols-[.9fr_1.1fr] gap-6 lg:gap-8 items-start">
            <div>
                <h2 className="section-title">
                    <M>Every Great Payment</M><M>Starts With a</M><M><span className="grad-text">Simple Click.</span></M>
                </h2>
                <p className="mt-3 max-w-md text-sm md:text-lg text-mute">The customer decides to pay. Everything that follows begins with one tap on a checkout that already knows the amount and the ways to pay.</p>
                <p className="mt-3 max-w-md text-sm text-mute">Try it: pick a method and press Pay. Nothing is charged; this is a demonstration.</p>
            </div>

            {/* box ki height ab content se aati hai (fixed height nahi) */}
            <div className="relative mx-auto w-full max-w-[580px] [perspective:1400px]">
                {/* back card: peeche, absolute */}
                <div className="c-back absolute left-0 top-0 w-[56%] sm:w-[58%]">
                    <div className="rounded-[22px] sm:rounded-[26px] bg-card border border-line p-3 sm:p-4 shadow-xl shadow-black/5 lg:[transform:rotateY(14deg)_rotateZ(-3deg)]">
                        <div className="flex items-center justify-between text-xs"><b>Urban Threads</b><span className="text-mute font-semibold">Cart (1)</span></div>
                        <div className="mt-3 h-28 sm:h-44 rounded-2xl bg-brand/10 text-brand dark:text-mint grid place-items-center"><Shirt size={64} strokeWidth={1.3} /></div>
                        <b className="block mt-3 text-sm sm:text-base">Cotton Overshirt, M</b>
                        <p className="text-xs text-mute">Soft 100% cotton with a relaxed fit.</p>
                        <div className="mt-3 flex items-center justify-between"><b className="text-lg sm:text-xl">{AMT}</b><span className="flex gap-1 text-[11px] font-bold">{['S', 'M', 'L'].map(s => <span key={s} className={`w-6 h-6 grid place-items-center rounded-full ${s === 'M' ? 'bg-brand text-white' : 'text-mute bg-bg/60'}`}>{s}</span>)}</span></div>
                    </div>
                </div>

                {/* front card: normal flow, isse box ki height banti hai */}
                <div className="c-front relative ml-auto mt-12 sm:mt-14 w-[78%] sm:w-[64%] z-10">
                    <div className="glass rounded-[24px] sm:rounded-[28px] p-4 sm:p-5 shadow-2xl shadow-brand/25 min-h-[340px] sm:min-h-[360px] flex flex-col justify-center lg:[transform:rotateY(-10deg)_rotateX(4deg)]">
                        {!ok ? <>
                            <div className="flex items-center justify-between text-xs font-bold text-mute"><span className="flex items-center gap-1.5"><span className="w-5 h-5 rounded-md grad text-white grid place-items-center text-[10px] font-extrabold">C</span>Creditfly checkout</span><Lock size={13} /></div>
                            <p className="mt-3 text-xs text-mute">Paying Urban Threads</p>
                            <p className="text-3xl sm:text-4xl font-extrabold tracking-tight">{AMT}</p>
                            <div className="mt-4 flex gap-3 sm:gap-4 border-b border-line text-sm font-bold">
                                {PAY_METHODS.map(([id, l]) => <button key={id} onClick={() => phase === 'idle' && setMethod(id)} aria-pressed={method === id} className={`pb-2.5 -mb-px border-b-2 transition-colors ${method === id ? 'border-brand text-brand dark:text-mint' : 'border-transparent text-mute'}`}>{l}</button>)}
                            </div>
                            <div className="mt-4 min-h-[96px] text-sm">
                                {method === 'upi' && <div key="upi" className="pg-pop">
                                    <div className="flex flex-wrap gap-x-4 gap-y-1 font-bold text-xs">{['Google Pay', 'PhonePe', 'Paytm', 'BHIM'].map(a => <span key={a} className={a === 'PhonePe' ? 'text-brand dark:text-mint underline underline-offset-4' : 'text-mute'}>{a}</span>)}</div>
                                    <div className="mt-3 flex items-center justify-between border-b border-line pb-2 text-xs">riya@upi<Check size={14} className="text-brand" /></div>
                                </div>}
                                {method === 'card' && <div key="card" className="pg-pop grid gap-3 text-xs text-mute">
                                    <span className="border-b border-line pb-2">Card number  •••• •••• •••• ••••</span>
                                    <span className="flex gap-6"><span className="flex-1 border-b border-line pb-2">MM / YY</span><span className="flex-1 border-b border-line pb-2">CVV</span></span>
                                </div>}
                                {method === 'nb' && <div key="nb" className="pg-pop flex items-start gap-3 text-xs text-mute"><Landmark size={22} className="text-brand dark:text-mint shrink-0" /><span>You will be taken to your bank to approve this payment, then returned here.</span></div>}
                            </div>
                            <button onClick={pay} disabled={phase !== 'idle'} className="btn-p site-button w-full mt-2">
                                {phase === 'idle' ? <>Pay {AMT}</> : <><span className="pg-spin w-4 h-4 rounded-full border-2 border-white/40 border-t-white" />Processing</>}
                            </button>
                        </> : <div className="pg-pop text-center py-2">
                            <svg viewBox="0 0 48 48" className="w-20 h-20 mx-auto text-brand dark:text-mint" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="24" cy="24" r="21" /><path className="pg-draw" d="m15 25 6 6 12-13" /></svg>
                            <b className="block mt-4 text-2xl">Payment successful</b>
                            <p className="mt-1 text-sm text-mute">{AMT} paid with {PAY_METHODS.find(m => m[0] === method)[1]}</p>
                            <button onClick={reset} className="btn-g site-button mt-5"><RotateCcw size={14} />Try again</button>
                        </div>}
                    </div>
                </div>

                {/* confirm badge: card ke bottom-left par floating */}
                <div className={`absolute left-0 sm:left-[2%] bottom-2 z-20 glass rounded-2xl px-3 py-2 flex items-center gap-2.5 shadow-xl shadow-brand/20 transition-all duration-500 ${ok ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'}`}>
                    <span className="w-8 h-8 rounded-full grad text-white grid place-items-center"><ClipboardCheck size={15} /></span>
                    <span className="leading-tight"><b className="block text-xs">Order 10482 confirmed</b><span className="text-[11px] text-mute">Thank you, Riya</span></span>
                </div>
            </div>
        </Wrap>
    </section>;
}

/* ═════════════ 04 · ARCHITECTURE (dark, cinematic) ═════════════ */
const A_NODES = [
    { I: User, t: 'Customer', s: 'Starts the payment' }, { I: Layers, t: 'Creditfly Gateway', s: 'Validates and routes', big: true },
    { I: Network, t: 'Payment network', s: 'UPI or card rails' }, { I: Landmark, t: 'Bank', s: 'Authorises' },
];
const A_LAYOUT = {
    desk: { vb: '0 0 1200 470', nodes: [[130, 190], [430, 190], [740, 190], [1050, 190]], fwd: 'M130,190 L1050,190', ret: 'M1050,236 C1000,440 180,440 130,236' },
    mob: { vb: '0 0 360 700', nodes: [[70, 70], [70, 250], [70, 430], [70, 610]], fwd: 'M70,70 L70,610', ret: 'M104,610 C420,570 420,110 104,70' },
};
const DOTS = [[6, 12, 0], [14, 78, 1.2], [23, 30, 2.1], [31, 88, .6], [42, 8, 3], [51, 70, 1.8], [60, 22, .3], [68, 92, 2.6], [76, 40, 1], [84, 12, 3.3], [91, 66, 2], [96, 28, .8], [10, 52, 2.4], [88, 84, 1.5]];
// function Architecture() {
//     const ref = useRef(null), fwd = useRef(null), ret = useRef(null), pf = useRef(null), pr = useRef(null);
//     const desk = useMedia('(min-width: 768px)');
//     const cfg = desk ? A_LAYOUT.desk : A_LAYOUT.mob;
//     const vis = useInView(ref);
//     const [outcome, setOutcome] = useState('approved');
//     const [run, setRun] = useState(0);
//     const [node, setNode] = useState(0);
//     const [res, setRes] = useState(null);
//     const [status, setStatus] = useState('Customer sends the payment request');
//     useEffect(() => {
//         setNode(0); setRes(null); setStatus('Customer sends the payment request');
//         const f = fwd.current, r = ret.current, Lf = f.getTotalLength(), Lr = r.getTotalLength(), stops = nearestLens(f, cfg.nodes).map(s => s / Lf);
//         const o = { p: 0, q: 0 };
//         const place = () => {
//             const a = f.getPointAtLength(o.p * Lf); pf.current.setAttribute('cx', a.x); pf.current.setAttribute('cy', a.y);
//             const b = r.getPointAtLength(o.q * Lr); pr.current.setAttribute('cx', b.x); pr.current.setAttribute('cy', b.y);
//         };
//         const ok = outcome === 'approved';
//         if (reduced()) { o.p = 1; o.q = 1; place(); setNode(0); setRes(outcome); setStatus(ok ? 'Approved. The customer sees a successful payment.' : 'Declined. The customer can retry.'); return; }
//         if (!vis) { gsap.set([pf.current, pr.current], { opacity: 0 }); return; }
//         const ctx = gsap.context(() => {
//             const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.6, onUpdate: place });
//             const step = (n, s) => tl.call(() => { setNode(n); setStatus(s); });
//             tl.call(() => setRes(null)).set(pf.current, { fill: '#00D69A', opacity: 0 }).set(pr.current, { opacity: 0 }).set(o, { p: 0, q: 0 });
//             step(0, 'Customer sends the payment request');
//             tl.to(pf.current, { opacity: 1, duration: .3 }).to({}, { duration: .5 });
//             step(1, 'Gateway validates the request');
//             tl.to(o, { p: stops[1], duration: 1.1, ease: 'power2.inOut' }).to({}, { duration: 1 });
//             step(2, 'The payment network routes it to the bank');
//             tl.to(o, { p: stops[2], duration: 1.1, ease: 'power2.inOut' }).to({}, { duration: .5 });
//             step(3, 'Bank checks the request and decides');
//             tl.to(o, { p: 1, duration: 1.1, ease: 'power2.inOut' }).to({}, { duration: 1 });
//             tl.call(() => { setRes(outcome); setStatus(ok ? 'Bank approved. The answer starts its way back' : 'Bank declined. The answer starts its way back'); })
//                 .to(pf.current, { opacity: 0, duration: .2 }).set(pr.current, { fill: ok ? '#10b981' : '#f43f5e', opacity: 1 })
//                 .to(o, { q: .5, duration: 1.2, ease: 'power1.inOut' }).call(() => { setNode(1); setStatus('Gateway receives the response and updates the transaction'); })
//                 .to(o, { q: 1, duration: 1.2, ease: 'power1.inOut' }).call(() => { setNode(0); setStatus(ok ? 'Approved. The customer sees a successful payment.' : 'Declined. The customer can retry.'); })
//                 .to({}, { duration: 1.6 });
//         }, ref);
//         return () => ctx.revert();
//     }, [vis, outcome, run, desk]);
//     const col = res === 'declined' ? '#f43f5e' : '#10b981';
//     return <section ref={ref} className="relative overflow-hidden bg-card text-ink dark:bg-night dark:text-white py-6 md:py-12 transition-colors duration-300">
//         <div aria-hidden="true" className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(rgb(var(--line) / .45) 1px,transparent 1px),linear-gradient(90deg,rgb(var(--line) / .45) 1px,transparent 1px)', backgroundSize: '56px 56px', WebkitMaskImage: 'radial-gradient(ellipse at center,#000 35%,transparent 75%)', maskImage: 'radial-gradient(ellipse at center,#000 35%,transparent 75%)' }} />
//         <div aria-hidden="true" className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[70vw] h-[40vw] rounded-full bg-brand/25 blur-3xl" />
//         {DOTS.map(([l, t, d], i) => <i key={i} aria-hidden="true" className="pg-twinkle absolute w-1 h-1 rounded-full bg-mint" style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${d}s` }} />)}
//         <Wrap>
//             <h2 className="section-title text-center">
//                 <M>Intelligence Behind</M><M><span className="bg-gradient-to-r from-brand to-leaf bg-clip-text text-transparent dark:from-mint dark:to-brand">Every Transaction.</span></M>
//             </h2>
//             <div className="mt-8 md:mt-14">
//                 <svg viewBox={cfg.vb} className={`block mx-auto w-full h-auto ${desk ? '' : 'max-w-[380px]'}`} role="img" aria-label="A payment request moves from the customer through the Creditfly gateway and the payment network to the bank, and the response returns.">
//                     <defs><filter id="aglow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="7" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
//                     <path ref={fwd} d={cfg.fwd} fill="none" className="stroke-line" strokeWidth="2" />
//                     <path d={cfg.fwd} fill="none" stroke="#00D69A" strokeWidth="2" className="pg-dash" opacity=".7" />
//                     <path ref={ret} d={cfg.ret} fill="none" stroke={res ? col : undefined} strokeWidth="2" strokeDasharray="4 8" className={`transition-colors duration-500 ${res ? '' : 'stroke-line'}`} />
//                     {A_NODES.map(({ I, t, s, big }, i) => {
//                         const [x, y] = cfg.nodes[i], r = big ? (desk ? 48 : 40) : (desk ? 34 : 30), on = node === i, bank = i === 3 && res;
//                         const fill = bank ? col : on ? '#00B889' : 'rgb(var(--card))';
//                         const l = desk ? { x, ty: y - r - 30, sy: y - r - 8, a: 'middle' } : { x: x + r + 20, ty: y - 2, sy: y + 20, a: 'start' };
//                         return <g key={t}>
//                             {big && <circle cx={x} cy={y} r={r + 14} fill="none" stroke="#00D69A" strokeWidth="2" strokeDasharray="6 10" className="pg-rot" style={{ transformOrigin: `${x}px ${y}px`, opacity: on ? 1 : .25 }} />}
//                             {i === 2 && [0, 120, 240].map(a => <circle key={a} cx={x + Math.cos(a * Math.PI / 180) * (r + 18)} cy={y + Math.sin(a * Math.PI / 180) * (r + 18)} r="4" fill="#00D69A" opacity=".7" />)}
//                             <circle cx={x} cy={y} r={r} fill={fill} stroke={on || bank ? 'transparent' : undefined} strokeWidth="2" filter={on || bank ? 'url(#aglow)' : undefined} className={`transition-all duration-500 ${on || bank ? '' : 'stroke-line'}`} />
//                             <I x={x - r * .45} y={y - r * .45} size={r * .9} className={on || bank ? 'text-white' : 'text-ink'} />
//                             <text x={l.x} y={l.ty} textAnchor={l.a} className="fill-ink font-extrabold" style={{ fontSize: desk ? 22 : 18 }}>{t}</text>
//                             <text x={l.x} y={l.sy} textAnchor={l.a} className="fill-mute" style={{ fontSize: desk ? 15 : 13 }}>{s}</text>
//                         </g>;
//                     })}
//                     <circle ref={pf} r="9" fill="#00D69A" filter="url(#aglow)" opacity="0" />
//                     <circle ref={pr} r="9" fill="#10b981" filter="url(#aglow)" opacity="0" />
//                 </svg>
//             </div>
//             <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-5">
//                 <p className="flex items-center gap-3 text-base md:text-xl font-bold text-center md:text-left" aria-live="polite"><span className={`w-2.5 h-2.5 rounded-full shrink-0 animate-pulse ${res === 'declined' ? 'bg-rose-500' : 'bg-mint'}`} />{status}</p>
//                 <div className="flex items-center gap-4">
//                     <Seg value={outcome} onChange={setOutcome} options={[['approved', 'Approved'], ['declined', 'Declined']]} />
//                     <button onClick={() => setRun(r => r + 1)} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand dark:text-mint"><RotateCcw size={15} />Replay</button>
//                 </div>
//             </div>
//             <p className="mt-6 text-xs text-mute/80 text-center md:text-left">Simulation. Routes vary by payment method and payment partner.</p>
//         </Wrap>
//     </section>;
// }

function Architecture() {
    const ref = useRef(null), fwd = useRef(null), ret = useRef(null), pf = useRef(null), pr = useRef(null);
    const desk = useMedia('(min-width: 768px)');
    const cfg = desk ? A_LAYOUT.desk : A_LAYOUT.mob;
    const vis = useInView(ref);
    const [outcome, setOutcome] = useState('approved');
    const [run, setRun] = useState(0);
    const [node, setNode] = useState(0);
    const [res, setRes] = useState(null);
    const [status, setStatus] = useState('Customer sends the payment request');
    useEffect(() => {
        setNode(0); setRes(null); setStatus('Customer sends the payment request');
        const f = fwd.current, r = ret.current, Lf = f.getTotalLength(), Lr = r.getTotalLength(), stops = nearestLens(f, cfg.nodes).map(s => s / Lf);
        const o = { p: 0, q: 0 };
        const place = () => {
            const a = f.getPointAtLength(o.p * Lf); pf.current.setAttribute('cx', a.x); pf.current.setAttribute('cy', a.y);
            const b = r.getPointAtLength(o.q * Lr); pr.current.setAttribute('cx', b.x); pr.current.setAttribute('cy', b.y);
        };
        const ok = outcome === 'approved';
        if (reduced()) { o.p = 1; o.q = 1; place(); setNode(0); setRes(outcome); setStatus(ok ? 'Approved. The customer sees a successful payment.' : 'Declined. The customer can retry.'); return; }
        if (!vis) { gsap.set([pf.current, pr.current], { opacity: 0 }); return; }
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.6, onUpdate: place });
            const step = (n, s) => tl.call(() => { setNode(n); setStatus(s); });
            tl.call(() => setRes(null)).set(pf.current, { fill: '#00D69A', opacity: 0 }).set(pr.current, { opacity: 0 }).set(o, { p: 0, q: 0 });
            step(0, 'Customer sends the payment request');
            tl.to(pf.current, { opacity: 1, duration: .3 }).to({}, { duration: .5 });
            step(1, 'Gateway validates the request');
            tl.to(o, { p: stops[1], duration: 1.1, ease: 'power2.inOut' }).to({}, { duration: 1 });
            step(2, 'The payment network routes it to the bank');
            tl.to(o, { p: stops[2], duration: 1.1, ease: 'power2.inOut' }).to({}, { duration: .5 });
            step(3, 'Bank checks the request and decides');
            tl.to(o, { p: 1, duration: 1.1, ease: 'power2.inOut' }).to({}, { duration: 1 });
            tl.call(() => { setRes(outcome); setStatus(ok ? 'Bank approved. The answer starts its way back' : 'Bank declined. The answer starts its way back'); })
                .to(pf.current, { opacity: 0, duration: .2 }).set(pr.current, { fill: ok ? '#10b981' : '#f43f5e', opacity: 1 })
                .to(o, { q: .5, duration: 1.2, ease: 'power1.inOut' }).call(() => { setNode(1); setStatus('Gateway receives the response and updates the transaction'); })
                .to(o, { q: 1, duration: 1.2, ease: 'power1.inOut' }).call(() => { setNode(0); setStatus(ok ? 'Approved. The customer sees a successful payment.' : 'Declined. The customer can retry.'); })
                .to({}, { duration: 1.6 });
        }, ref);
        return () => ctx.revert();
    }, [vis, outcome, run, desk]);
    const col = res === 'declined' ? '#f43f5e' : '#10b981';
    const geo = (i) => {
        const { big } = A_NODES[i], [x, y] = cfg.nodes[i];
        const r = big ? (desk ? 48 : 40) : (desk ? 34 : 30);
        return { x, y, r, on: node === i, bank: i === 3 && res };
    };
    return <section ref={ref} className="relative overflow-hidden bg-card text-ink dark:bg-night dark:text-white py-6 md:py-12 transition-colors duration-300">
        <div aria-hidden="true" className="absolute inset-0 opacity-60" style={{ backgroundImage: 'linear-gradient(rgb(var(--line) / .45) 1px,transparent 1px),linear-gradient(90deg,rgb(var(--line) / .45) 1px,transparent 1px)', backgroundSize: '56px 56px', WebkitMaskImage: 'radial-gradient(ellipse at center,#000 35%,transparent 75%)', maskImage: 'radial-gradient(ellipse at center,#000 35%,transparent 75%)' }} />
        <div aria-hidden="true" className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[70vw] h-[40vw] rounded-full bg-brand/25 blur-3xl" />
        {DOTS.map(([l, t, d], i) => <i key={i} aria-hidden="true" className="pg-twinkle absolute w-1 h-1 rounded-full bg-mint" style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${d}s` }} />)}
        <Wrap>
            <h2 className="section-title text-center">
                <M>Intelligence Behind</M><M><span className="bg-gradient-to-r from-brand to-leaf bg-clip-text text-transparent dark:from-mint dark:to-brand">Every Transaction.</span></M>
            </h2>
            <div className="mt-8 md:mt-14">
                <svg viewBox={cfg.vb} className={`block mx-auto w-full h-auto ${desk ? '' : 'max-w-[380px]'}`} role="img" aria-label="A payment request moves from the customer through the Creditfly gateway and the payment network to the bank, and the response returns.">
                    <defs><filter id="aglow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="7" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
                    <path ref={fwd} d={cfg.fwd} fill="none" className="stroke-line" strokeWidth="2" />
                    <path d={cfg.fwd} fill="none" stroke="#00D69A" strokeWidth="2" className="pg-dash" opacity=".7" />
                    <path ref={ret} d={cfg.ret} fill="none" stroke={res ? col : undefined} strokeWidth="2" strokeDasharray="4 8" className={`transition-colors duration-500 ${res ? '' : 'stroke-line'}`} />

                    {/* LAYER 1: node circles */}
                    {A_NODES.map(({ big, t }, i) => {
                        const { x, y, r, on, bank } = geo(i);
                        const fill = bank ? col : on ? '#00B889' : 'rgb(var(--card))';
                        return <g key={t}>
                            {big && <circle cx={x} cy={y} r={r + 14} fill="none" stroke="#00D69A" strokeWidth="2" strokeDasharray="6 10" className="pg-rot" style={{ transformOrigin: `${x}px ${y}px`, opacity: on ? 1 : .25 }} />}
                            {i === 2 && [0, 120, 240].map(a => <circle key={a} cx={x + Math.cos(a * Math.PI / 180) * (r + 18)} cy={y + Math.sin(a * Math.PI / 180) * (r + 18)} r="4" fill="#00D69A" opacity=".7" />)}
                            <circle cx={x} cy={y} r={r} fill={fill} stroke={on || bank ? 'transparent' : undefined} strokeWidth="2" filter={on || bank ? 'url(#aglow)' : undefined} className={`transition-all duration-500 ${on || bank ? '' : 'stroke-line'}`} />
                        </g>;
                    })}

                    {/* LAYER 2: animated dots (circle ke upar, icon ke neeche) */}
                    <circle ref={pf} r="9" fill="#00D69A" filter="url(#aglow)" opacity="0" />
                    <circle ref={pr} r="9" fill="#10b981" filter="url(#aglow)" opacity="0" />

                    {/* LAYER 3: icons + text (sabse upar) */}
                    {A_NODES.map(({ I, t, s }, i) => {
                        const { x, y, r, on, bank } = geo(i);
                        const l = desk ? { x, ty: y - r - 30, sy: y - r - 8, a: 'middle' } : { x: x + r + 20, ty: y - 2, sy: y + 20, a: 'start' };
                        return <g key={t}>
                            <I x={x - r * .45} y={y - r * .45} size={r * .9} className={on || bank ? 'text-white' : 'text-ink'} />
                            <text x={l.x} y={l.ty} textAnchor={l.a} className="fill-ink font-extrabold" style={{ fontSize: desk ? 22 : 18 }}>{t}</text>
                            <text x={l.x} y={l.sy} textAnchor={l.a} className="fill-mute" style={{ fontSize: desk ? 15 : 13 }}>{s}</text>
                        </g>;
                    })}
                </svg>
            </div>
            <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-5">
                <p className="flex items-center gap-3 text-base md:text-xl font-bold text-center md:text-left" aria-live="polite"><span className={`w-2.5 h-2.5 rounded-full shrink-0 animate-pulse ${res === 'declined' ? 'bg-rose-500' : 'bg-mint'}`} />{status}</p>
                <div className="flex items-center gap-4">
                    <Seg value={outcome} onChange={setOutcome} options={[['approved', 'Approved'], ['declined', 'Declined']]} />
                    <button onClick={() => setRun(r => r + 1)} className="inline-flex items-center gap-1.5 text-sm font-bold text-brand dark:text-mint"><RotateCcw size={15} />Replay</button>
                </div>
            </div>
            <p className="mt-6 text-xs text-mute/80 text-center md:text-left">Simulation. Routes vary by payment method and payment partner.</p>
        </Wrap>
    </section>;
}

/* ═════════════ 05 · AUTHORIZATION ═════════════ */
const RING_R = 170, RING_C = 2 * Math.PI * RING_R;
const authSteps = ok => [
    ['Payment request received', 'Creditfly receives the request from checkout.'],
    ['Forwarded for authorization', 'The request is routed to the bank through the payment network.'],
    ['Bank processes the request', 'The bank checks the request and makes its decision.'],
    ['Authorization response returns', ok ? 'The bank approved the payment.' : 'The bank declined the payment.'],
    ['Transaction status updates', ok ? 'The transaction is marked successful.' : 'The transaction is marked failed. The customer can retry.'],
];
function Authorization() {
    const ref = useRef(null), ring = useRef(null);
    const vis = useInView(ref);
    const [outcome, setOutcome] = useState('success');
    const [run, setRun] = useState(0);
    const [a, setA] = useState(-1);
    const [done, setDone] = useState(false);
    const ok = outcome === 'success', bad = !ok, steps = authSteps(ok);
    useEffect(() => {
        const o = { v: 0 }, draw = () => { if (ring.current) ring.current.style.strokeDashoffset = RING_C * (1 - o.v); };
        setA(-1); setDone(false); draw();
        if (!vis) return;
        if (reduced()) { o.v = 1; draw(); setA(4); setDone(true); return; }
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: .4 });
            for (let i = 0; i < 5; i++) tl.call(() => setA(i)).to(o, { v: (i + 1) / 5, duration: .9, ease: 'power2.inOut', onUpdate: draw }).to({}, { duration: .5 });
            tl.call(() => setDone(true));
        });
        return () => ctx.revert();
    }, [vis, outcome, run]);
    return <section ref={ref} className="relative py-6 md:py-12 bg-card/30">
        <Wrap>
            <h2 className="section-title flex flex-wrap gap-x-[.3em]">
                <span><M>Every Second.</M></span><span><M>Every Decision.</M></span><span><M><span className="grad-text">Every Payment.</span></M></span>
            </h2>
            {/* <div className="mt-8 md:mt-14 grid lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-20 items-center"> */}
            <div className="mt-8 md:mt-14 grid lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] gap-8 lg:gap-16 items-center">
                <div className="relative w-full max-w-[480px] mx-auto">
                    <svg viewBox="0 0 400 400" className="w-full h-auto block" aria-hidden="true">
                        <circle cx="200" cy="200" r="192" fill="none" className="stroke-line pg-rot" strokeWidth="1.5" strokeDasharray="2 10" style={{ transformOrigin: '200px 200px' }} />
                        <circle cx="200" cy="200" r={RING_R} fill="none" className="stroke-line" strokeWidth="10" />
                        <circle ref={ring} cx="200" cy="200" r={RING_R} fill="none" strokeWidth="10" strokeLinecap="round" strokeDasharray={RING_C} strokeDashoffset={RING_C} transform="rotate(-90 200 200)" className={`transition-colors duration-500 ${bad && a >= 3 ? 'stroke-rose-500' : 'stroke-brand'}`} />
                        {[0, 1, 2, 3, 4].map(i => { const ang = (-90 + (i + 1) * 72) * Math.PI / 180; return <circle key={i} cx={200 + RING_R * Math.cos(ang)} cy={200 + RING_R * Math.sin(ang)} r="9" className={`transition-colors duration-500 ${a >= i ? (bad && i >= 3 ? 'fill-rose-500' : 'fill-brand') : 'fill-bg stroke-line'}`} strokeWidth="2" />; })}
                    </svg>
                    <div className="absolute inset-0 grid place-items-center text-center">
                        {!done ? <div>
                            <p className="text-xs font-semibold text-mute">Amount</p>
                            <p className="text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums">₹1,299.00</p>
                            <p className="mt-2 text-sm font-bold text-brand dark:text-mint flex items-center justify-center gap-2" aria-live="polite">{a >= 0 && <span className="pg-spin w-3.5 h-3.5 rounded-full border-2 border-line border-t-brand" />}{a >= 0 ? 'Authorizing…' : 'Waiting'}</p>
                        </div> : <div key={outcome} className="pg-pop">
                            <span className={`mx-auto w-16 h-16 rounded-full text-white grid place-items-center ${ok ? 'grad' : 'bg-rose-500'}`}>{ok ? <Check size={32} strokeWidth={3} /> : <X size={32} strokeWidth={3} />}</span>
                            <p className="mt-3 text-2xl font-extrabold">{ok ? 'Approved' : 'Declined'}</p>
                            <p className="text-xs text-mute">Illustration only</p>
                        </div>}
                    </div>
                </div>
                <div>
                    <ol className="grid gap-4 md:gap-5">
                        {steps.map(([t, d], i) => <li key={t} className={`transition-all duration-500 ${i <= a ? 'opacity-100' : 'opacity-25'}`}>
                            <div className="flex items-baseline gap-4">
                                <span className="w-5 shrink-0 text-sm font-extrabold tabular-nums text-brand dark:text-mint">{i + 1}</span>
                                <div>
                                    <h3 className={`text-lg md:text-2xl font-extrabold tracking-tight leading-tight transition-colors duration-500 ${bad && i >= 3 && i <= a ? 'text-rose-500' : ''}`}>{t}</h3>
                                    <div className={`grid transition-[grid-template-rows] duration-500 ${i === a ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="overflow-hidden"><p className="pt-1 text-sm text-mute">{d}</p></div></div>
                                </div>
                            </div>
                        </li>)}
                    </ol>
                    <div className="mt-6 flex flex-wrap items-center gap-4">
                        <Seg value={outcome} onChange={setOutcome} options={[['success', 'Successful payment'], ['failed', 'Failed payment']]} />
                        <button onClick={() => setRun(r => r + 1)} className="btn-g site-button !py-2.5"><RotateCcw size={15} />Replay</button>
                    </div>
                </div>
            </div>
        </Wrap>
    </section>;
}

/* ═════════════ 06 · MERCHANT'S WORLD ═════════════ */
const BASE_TOTAL = 184250;
const WEBHOOK = ['{', '  "event": "payment.success",', '  "order_id": "10482",', '  "amount": 1299,', '  "status": "paid"', '}'];
const OLD_ROWS = [['#10481', 'Amit Rao', 'Card', '₹2,499'], ['#10480', 'Neha Kapoor', 'Net banking', '₹1,250'], ['#10479', 'Arjun Mehta', 'UPI', '₹799']];
function Merchant() {
    const ref = useRef(null);
    const seen = useInView(ref, { once: true });
    const [run, setRun] = useState(0);
    const [paid, setPaid] = useState(false);
    const [wh, setWh] = useState(0);
    const [tot, setTot] = useState(BASE_TOTAL);
    useEffect(() => {
        setPaid(false); setWh(0); setTot(BASE_TOTAL);
        if (!seen) return;
        if (reduced()) { setPaid(true); setWh(WEBHOOK.length); setTot(BASE_TOTAL + 1299); return; }
        const ctx = gsap.context(() => {
            const o = { k: 0, v: BASE_TOTAL }, tl = gsap.timeline({ delay: .6 });
            tl.to(o, { k: WEBHOOK.length, duration: 1, ease: 'none', onUpdate: () => setWh(Math.floor(o.k)) })
                .to({}, { duration: .5 })
                .call(() => setPaid(true))
                .to(o, { v: BASE_TOTAL + 1299, duration: .9, ease: 'power2.out', onUpdate: () => setTot(Math.round(o.v)) });
        });
        return () => ctx.revert();
    }, [seen, run]);
    useEffect(() => {
        if (reduced()) return;
        const ctx = gsap.context(() => {
            gsap.to('.m-ov', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: ref.current, scrub: true, start: 'top bottom', end: 'bottom top' } });
        }, ref);
        return () => ctx.revert();
    }, []);
    return <section ref={ref} className="relative overflow-hidden py-6 md:py-12">
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent via-brand/[.06] to-transparent" />
        <span aria-hidden="true" className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-extrabold text-[44vw] leading-none text-brand/[.05]">₹</span>
        <Wrap>
            <h2 className="section-title text-center">
                <M>From Payment Received</M><M><span className="grad-text">to Business Updated.</span></M>
            </h2>
            <div className="relative mt-8 md:mt-14 max-w-6xl mx-auto">
                <div className="rounded-[28px] bg-bg border border-line shadow-[0_40px_120px_-30px_rgba(0,120,90,.35)] overflow-hidden flex">
                    <aside className="hidden md:flex flex-col items-center gap-6 py-7 px-5 border-r border-line text-mute">
                        <span className="w-9 h-9 rounded-xl grad text-white grid place-items-center text-sm font-extrabold">C</span>
                        <ClipboardCheck size={20} className="text-brand dark:text-mint" /><Landmark size={20} /><Server size={20} /><Bell size={20} />
                    </aside>
                    <div className="flex-1 min-w-0 p-4 md:p-8">
                        <div className="flex items-center justify-between"><b className="text-lg md:text-xl">Payments</b><span className="text-xs font-semibold text-mute">Today · sample data</span></div>
                        <div className="mt-5 grid grid-cols-3 divide-x divide-line">
                            <div className="pr-3 md:pr-6"><p className="text-[11px] md:text-xs text-mute font-semibold">Collected today</p><p className="text-lg md:text-3xl font-extrabold tabular-nums">{inr(tot)}</p></div>
                            <div className="px-3 md:px-6"><p className="text-[11px] md:text-xs text-mute font-semibold">Payments</p><p className="text-lg md:text-3xl font-extrabold tabular-nums">{paid ? 130 : 129}</p></div>
                            <div className="pl-3 md:pl-6"><p className="text-[11px] md:text-xs text-mute font-semibold">Pending</p><p className="text-lg md:text-3xl font-extrabold tabular-nums">{paid ? 0 : 1}</p></div>
                        </div>
                        <div className="mt-6 grid lg:grid-cols-[1.1fr_1fr] gap-6 lg:gap-8">
                            <div><p className="text-sm font-bold mb-1">Revenue overview</p><VolumeChart data={DAILY} h="h-40 md:h-52" /></div>
                            <div>
                                <p className="text-sm font-bold mb-1">Recent payments</p>
                                <ul className="text-sm divide-y divide-line">
                                    <li className={`flex items-center gap-2 py-2.5 px-2 -mx-2 rounded-lg transition-colors duration-500 ${paid ? 'bg-brand/10' : ''}`}>
                                        <span className="flex-1 min-w-0 truncate font-semibold">Riya Sharma <small className="text-mute font-normal">#10482 · UPI</small></span><b>{AMT}</b>
                                        <span className={`text-[11px] font-bold rounded-full px-2 py-0.5 transition-colors duration-500 ${paid ? 'bg-brand/10 text-brand dark:text-mint' : 'bg-amber-400/15 text-amber-500'}`}>{paid ? 'Successful' : 'Pending'}</span>
                                    </li>
                                    {OLD_ROWS.map(([o, n, m, a]) => <li key={o} className="flex items-center gap-2 py-2.5 text-mute"><span className="flex-1 min-w-0 truncate">{n} <small>{o} · {m}</small></span><span>{a}</span><span className="text-[11px] font-bold">Successful</span></li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={`m-ov mt-4 md:mt-0 md:absolute md:right-[-2%] md:bottom-[-9%] md:w-[min(330px,38%)] rounded-2xl bg-night text-white/80 p-4 font-mono text-[11px] leading-relaxed shadow-2xl shadow-black/30 transition-opacity duration-500 ${wh > 0 ? 'opacity-100' : 'opacity-60'}`}>
                    <p className="text-white/45 mb-1.5">POST /your-webhook (illustrative)</p>
                    <pre className="min-h-[7.5em]">{WEBHOOK.slice(0, wh).join('\n')}{wh < WEBHOOK.length && <span className="pg-caret">▌</span>}</pre>
                </div>
                <div className={`m-ov absolute -top-5 right-3 md:right-[8%] glass rounded-2xl px-3.5 py-2.5 flex items-center gap-2.5 shadow-xl shadow-brand/20 transition-all duration-500 ${paid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
                    <Bell size={15} className="text-brand" /><span className="leading-tight"><b className="block text-xs">{AMT} received</b><span className="text-[11px] text-mute">Riya Sharma · UPI</span></span>
                </div>
                <div className={`m-ov hidden md:flex absolute left-[-2%] bottom-[6%] glass rounded-2xl px-3.5 py-2.5 items-center gap-2.5 shadow-xl shadow-brand/20 transition-all duration-500 ${paid ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
                    <span className="w-8 h-8 rounded-full grad text-white grid place-items-center"><Check size={15} strokeWidth={3} /></span>
                    <span className="leading-tight"><b className="block text-xs">Order 10482 confirmed</b><span className="text-[11px] text-mute">Pending to Paid</span></span>
                </div>
            </div>
            {/* <div className="mt-10 md:mt-16 flex items-center justify-center gap-5 text-sm text-mute">
                <span>Simulation with sample data.</span>
                <button onClick={() => setRun(r => r + 1)} className="inline-flex items-center gap-1.5 font-bold text-brand dark:text-mint"><RotateCcw size={14} />Replay</button> */}
            <div className="mt-10 md:mt-14 flex items-center justify-center gap-4 text-sm text-mute">
                <span>Simulation with sample data.</span>
                <button onClick={() => setRun(r => r + 1)} className="btn-g site-button !py-2"><RotateCcw size={14} />Replay</button>
            </div>
        </Wrap>
    </section>;
}

/* ═════════════ 07 · SETTLEMENT JOURNEY ═════════════ */
const S_STOPS = [['Customer payment', 'Recorded'], ['Processing', 'Details generated'], ['Settlement', 'Reconciled'], ['Merchant bank account', 'Status tracked']];
const SETTLE_STATUS = ['Recorded', 'Processing', 'Reconciled', 'Scheduled as per your payout setup'];
const S_LAYOUT = {
    desk: { vb: '0 0 1200 520', W: 1200, H: 0, d: 'M60,380 C200,380 260,170 400,170 S640,380 780,330 S980,210 1100,210', pts: [[60, 380], [400, 170], [780, 330], [1100, 210]], labels: [{ x: 40, ty: 442, sy: 464, a: 'start' }, { x: 400, ty: 104, sy: 126, a: 'middle' }, { x: 780, ty: 396, sy: 418, a: 'middle' }, { x: 1160, ty: 142, sy: 164, a: 'end' }] },
    mob: { vb: '0 0 360 640', W: 0, H: 640, d: 'M70,60 C70,130 270,130 270,210 S110,300 110,380 S260,480 260,560', pts: [[70, 60], [270, 210], [110, 380], [260, 560]], labels: [{ x: 104, ty: 58, sy: 80, a: 'start' }, { x: 236, ty: 208, sy: 230, a: 'end' }, { x: 144, ty: 378, sy: 400, a: 'start' }, { x: 226, ty: 558, sy: 580, a: 'end' }] },
};
const STOP_ICONS = [Smartphone, Server, Layers, Landmark];
// function Settlement() {
//     const ref = useRef(null), path = useRef(null), coins = useRef([]);
//     const desk = useMedia('(min-width: 768px)');
//     const cfg = desk ? S_LAYOUT.desk : S_LAYOUT.mob;
//     const vis = useInView(ref);
//     const [stage, setStage] = useState(0);
//     const N = 5;
//     useEffect(() => {
//         const p = path.current, L = p.getTotalLength(), stops = nearestLens(p, cfg.pts);
//         const place = (c, t) => { const pt = p.getPointAtLength(t * L); c.setAttribute('transform', `translate(${pt.x},${pt.y})`); c.setAttribute('opacity', Math.min(1, t / .05, (1 - t) / .05)); };
//         const stageAt = t => { let a = 0; stops.forEach((s, i) => { if (t * L >= s - 2) a = i; }); return a; };
//         if (reduced()) { coins.current.forEach((c, i) => c && place(c, (i + .5) / N)); setStage(3); return; }
//         if (!vis) { coins.current.forEach(c => c && c.setAttribute('opacity', 0)); return; }
//         let last = -1;
//         const ctx = gsap.context(() => {
//             coins.current.forEach((c, i) => {
//                 if (!c) return;
//                 const o = { t: 0 };
//                 gsap.to(o, { t: 1, duration: 10, ease: 'none', repeat: -1, onUpdate: () => { place(c, o.t); if (i === 0) { const a = stageAt(o.t); if (a !== last) { last = a; setStage(a); } } } }).progress(i / N);
//             });
//         });
//         return () => ctx.revert();
//     }, [desk, vis]);
//     return <section ref={ref} className="relative overflow-hidden py-6 md:py-12 bg-gradient-to-br from-mint/25 via-transparent to-brand/10 dark:from-brand/10">
//         <Wrap>
//             <h2 className="section-title">
//                 <M>The Payment Is</M><M><span className="grad-text">Just the Beginning.</span></M>
//             </h2>
//             <p className="mt-3 max-w-xl text-sm md:text-lg text-mute">Successful transactions move into settlement and reconciliation, and you can follow what is on its way to your bank account.</p>
//         </Wrap>
//         <div className="mt-8 md:mt-14 w-full max-w-[1500px] mx-auto">
//             <svg viewBox={cfg.vb} className={`block mx-auto w-full h-auto ${desk ? '' : 'max-w-[400px]'}`} role="img" aria-label="Coins flow from the customer payment through processing and settlement into the merchant bank account.">
//                 <defs><linearGradient id="sgrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={cfg.W} y2={cfg.H}><stop offset="0" stopColor="#00B889" /><stop offset="1" stopColor="#00D69A" /></linearGradient></defs>
//                 <path ref={path} d={cfg.d} fill="none" stroke="url(#sgrad)" strokeWidth={desk ? 46 : 34} strokeLinecap="round" opacity=".22" />
//                 <path d={cfg.d} fill="none" className="stroke-brand pg-dash" strokeWidth="2" />
//                 {S_STOPS.map(([t, s], i) => {
//                     const [x, y] = cfg.pts[i], I = STOP_ICONS[i], on = i <= stage, l = cfg.labels[i];
//                     return <g key={t}>
//                         <circle cx={x} cy={y} r={desk ? 32 : 26} strokeWidth="2" className={`transition-colors duration-500 ${on ? 'fill-brand stroke-brand' : 'fill-bg stroke-line'}`} />
//                         <I x={x - (desk ? 14 : 12)} y={y - (desk ? 14 : 12)} size={desk ? 28 : 24} className={on ? 'text-white' : 'text-mute'} />
//                         <text x={l.x} y={l.ty} textAnchor={l.a} className={`font-extrabold transition-colors duration-500 ${on ? 'fill-fg' : 'fill-mute'}`} style={{ fontSize: desk ? 22 : 17 }}>{t}</text>
//                         <text x={l.x} y={l.sy} textAnchor={l.a} className="fill-mute" style={{ fontSize: desk ? 15 : 13 }}>{s}</text>
//                     </g>;
//                 })}
//                 {Array.from({ length: N }, (_, i) => <g key={i} ref={el => { coins.current[i] = el; }} opacity="0">
//                     <circle r="14" fill="#00B889" stroke="#fff" strokeWidth="2" /><text textAnchor="middle" y="5.5" fill="#fff" fontWeight="800" style={{ fontSize: 16 }}>₹</text>
//                 </g>)}
//             </svg>
//         </div>
//         <Wrap>
//             <div className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
//                 <div><p className="text-xs font-semibold text-mute">Settlement status</p><p className="text-xl md:text-3xl font-extrabold tracking-tight" aria-live="polite">{SETTLE_STATUS[stage]}</p></div>
//                 <div className="md:text-right"><p className="text-xs font-semibold text-mute">Settlement amount</p><p className="text-xl md:text-3xl font-extrabold tracking-tight tabular-nums">{stage >= 1 ? '₹1,273.50' : '—'}</p></div>
//             </div>
//             <p className="mt-6 text-xs text-mute max-w-2xl">Amounts are illustrative. Settlement timing depends on your configuration and payment partners; no timeline is promised here.</p>
//         </Wrap>
//     </section>;
// }
function Settlement() {
    const ref = useRef(null), path = useRef(null), coins = useRef([]);
    const desk = useMedia('(min-width: 768px)');
    const cfg = desk ? S_LAYOUT.desk : S_LAYOUT.mob;
    const vis = useInView(ref);
    const [stage, setStage] = useState(0);
    const N = 5;
    // desktop par dono side padding, taaki center-aligned labels clip na hon
    const [vx, vy, vw, vh] = cfg.vb.split(' ').map(Number), pad = desk ? 130 : 0;
    const vb = `${vx - pad} ${vy} ${vw + pad * 2} ${vh}`;
    useEffect(() => {
        const p = path.current, L = p.getTotalLength(), stops = nearestLens(p, cfg.pts);
        const place = (c, t) => { const pt = p.getPointAtLength(t * L); c.setAttribute('transform', `translate(${pt.x},${pt.y})`); c.setAttribute('opacity', Math.min(1, t / .05, (1 - t) / .05)); };
        const stageAt = t => { let a = 0; stops.forEach((s, i) => { if (t * L >= s - 2) a = i; }); return a; };
        if (reduced()) { coins.current.forEach((c, i) => c && place(c, (i + .5) / N)); setStage(3); return; }
        if (!vis) { coins.current.forEach(c => c && c.setAttribute('opacity', 0)); return; }
        let last = -1;
        const ctx = gsap.context(() => {
            coins.current.forEach((c, i) => {
                if (!c) return;
                const o = { t: 0 };
                gsap.to(o, { t: 1, duration: 10, ease: 'none', repeat: -1, onUpdate: () => { place(c, o.t); if (i === 0) { const a = stageAt(o.t); if (a !== last) { last = a; setStage(a); } } } }).progress(i / N);
            });
        });
        return () => ctx.revert();
    }, [desk, vis]);
    return <section ref={ref} className="relative overflow-hidden py-6 md:py-12 bg-gradient-to-br from-mint/25 via-transparent to-brand/10 dark:from-brand/10">
        <Wrap>
            <h2 className="section-title">
                <M>The Payment Is</M><M><span className="grad-text">Just the Beginning.</span></M>
            </h2>
            <p className="mt-3 max-w-xl text-sm md:text-lg text-mute">Successful transactions move into settlement and reconciliation, and you can follow what is on its way to your bank account.</p>
        </Wrap>
        <div className="mt-8 md:mt-14 w-full max-w-[1500px] mx-auto">
            <svg viewBox={vb} className={`block mx-auto w-full h-auto ${desk ? '' : 'max-w-[400px]'}`} role="img" aria-label="Coins flow from the customer payment through processing and settlement into the merchant bank account.">
                <defs><linearGradient id="sgrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={cfg.W} y2={cfg.H}><stop offset="0" stopColor="#00B889" /><stop offset="1" stopColor="#00D69A" /></linearGradient></defs>
                <path ref={path} d={cfg.d} fill="none" stroke="url(#sgrad)" strokeWidth={desk ? 46 : 34} strokeLinecap="round" opacity=".22" />
                <path d={cfg.d} fill="none" className="stroke-brand pg-dash" strokeWidth="2" />

                {/* LAYER 1: coins (sabse neeche, nodes ke peeche se guzrenge) */}
                {Array.from({ length: N }, (_, i) => <g key={i} ref={el => { coins.current[i] = el; }} opacity="0">
                    <circle cx="0" cy="0" r="14" fill="#00B889" stroke="#fff" strokeWidth="2" />
                    <text x="0" y="0" textAnchor="middle" dominantBaseline="central" fill="#fff" fontWeight="800" style={{ fontSize: 16 }}>₹</text>
                </g>)}

                {/* LAYER 2: nodes (circle + icon + text) */}
                {S_STOPS.map(([t, s], i) => {
                    const [x, y] = cfg.pts[i], I = STOP_ICONS[i], on = i <= stage, l = cfg.labels[i];
                    const lx = desk ? x : l.x, la = desk ? 'middle' : l.a;   // desktop: label node ke exact center par
                    return <g key={t}>
                        <circle cx={x} cy={y} r={desk ? 32 : 26} strokeWidth="2" className={`transition-colors duration-500 ${on ? 'fill-brand stroke-brand' : 'fill-bg stroke-line'}`} />
                        <I x={x - (desk ? 14 : 12)} y={y - (desk ? 14 : 12)} size={desk ? 28 : 24} className={on ? 'text-white' : 'text-mute'} />
                        <text x={lx} y={l.ty} textAnchor={la} className={`font-extrabold transition-colors duration-500 ${on ? 'fill-ink' : 'fill-mute'}`} style={{ fontSize: desk ? 22 : 17 }}>{t}</text>
                        <text x={lx} y={l.sy} textAnchor={la} className="fill-mute" style={{ fontSize: desk ? 15 : 13 }}>{s}</text>
                    </g>;
                })}
            </svg>
        </div>
        <Wrap>
            <div className="mt-6 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div><p className="text-xs font-semibold text-mute">Settlement status</p><p className="text-xl md:text-3xl font-extrabold tracking-tight" aria-live="polite">{SETTLE_STATUS[stage]}</p></div>
                <div className="md:text-right"><p className="text-xs font-semibold text-mute">Settlement amount</p><p className="text-xl md:text-3xl font-extrabold tracking-tight tabular-nums">{stage >= 1 ? '₹1,273.50' : '—'}</p></div>
            </div>
            <p className="mt-6 text-xs text-mute max-w-2xl">Amounts are illustrative. Settlement timing depends on your configuration and payment partners; no timeline is promised here.</p>
        </Wrap>
    </section>;
}
/* ═════════════ 08 · DEVELOPER EXPERIENCE ═════════════ */
const TOK = /(\/\/[^\n]*)|(`[^`]*`?|'[^']*'?|"[^"]*"?)|\b(const|let|var|await|async|return|import|from|new|function|if|else|true|false|null)\b|\b(\d+(?:\.\d+)?)\b/g;

function hl(src) {
    const out = []; let last = 0, k = 0;
    for (const m of src.matchAll(TOK)) {
        if (m.index > last) out.push(src.slice(last, m.index));
        const cls = m[1] ? 'text-slate-400 italic dark:text-slate-500'
            : m[2] ? 'text-emerald-600 dark:text-mint'
                : m[3] ? 'text-violet-600 dark:text-violet-300'
                    : 'text-amber-600 dark:text-amber-300';
        out.push(<span key={k++} className={cls}>{m[0]}</span>); last = m.index + m[0].length;
    }
    if (last < src.length) out.push(src.slice(last));
    return out;
}

const safeGen = () => { try { return gen(ENDPOINTS[0]).JavaScript; } catch { return "// create an order\nconst res = await fetch('/v1/orders', { method: 'POST' });"; } };

const SNIPPETS = {
    Collections: { code: safeGen(), res: '{\n  "id": "order_10482",\n  "status": "created",\n  "amount": 1299,\n  "currency": "INR"\n}' },
    Payouts: { code: ["// Illustrative sample", "const res = await fetch('https://api.example.com/v1/payouts', {", "  method: 'POST',", "  headers: { Authorization: `Bearer ${process.env.API_KEY}`, 'Content-Type': 'application/json' },", "  body: JSON.stringify({ amount: 25000, currency: 'INR', reference: 'PAYOUT_1042' }),", "});", "const payout = await res.json();"].join('\n'), res: '{\n  "id": "payout_1042",\n  "status": "queued",\n  "amount": 25000\n}' },
    Webhooks: { code: ["// Illustrative sample", "app.post('/webhooks/creditfly', express.json(), (req, res) => {", "  const event = req.body;", "  if (event.event === 'payment.success') {", "    markOrderPaid(event.order_id);", "  }", "  res.sendStatus(200);", "});"].join('\n'), res: '{\n  "received": true,\n  "event": "payment.success"\n}' },
};

function DevCode({ vis }) {
    const [tab, setTab] = useState('Collections');
    const [n, setN] = useState(0);
    const [rn, setRn] = useState(0);
    const [phase, setPhase] = useState('idle');
    const [again, setAgain] = useState(0);
    const [copied, setCopied] = useState(false);
    const codeBox = useRef(null), resBox = useRef(null);
    const { code, res } = SNIPPETS[tab];
    const lines = code.split('\n').length;

    // box ke andar scroll chalne do; jab box top/bottom par pahunch jaye to page scroll hone do
    useEffect(() => {
        const handler = e => {
            const el = e.currentTarget;
            const canScroll = el.scrollHeight > el.clientHeight + 1;
            if (!canScroll) return;
            const atTop = el.scrollTop <= 0, atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
            if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) return; // page ko jaane do
            e.stopPropagation(); // Lenis jaise smooth-scroll ko box ka wheel na pakadne do
        };
        const els = [codeBox.current, resBox.current].filter(Boolean);
        els.forEach(el => el.addEventListener('wheel', handler, { passive: true }));
        return () => els.forEach(el => el.removeEventListener('wheel', handler));
    }, []);

    useEffect(() => {
        setN(0); setRn(0); setPhase('idle');
        if (!vis) return;
        if (reduced()) { setN(code.length); setRn(res.length); setPhase('done'); return; }
        let i = 0, t;
        const id = setInterval(() => { i += 7; setN(Math.min(i, code.length)); if (i >= code.length) { clearInterval(id); t = setTimeout(() => setPhase('running'), 350); } }, 16);
        return () => { clearInterval(id); clearTimeout(t); };
    }, [tab, vis, again]);
    useEffect(() => { if (phase !== 'running') return; const t = setTimeout(() => setPhase('done'), 800); return () => clearTimeout(t); }, [phase]);
    useEffect(() => {
        if (phase !== 'done' || reduced()) return;
        let i = 0; const id = setInterval(() => { i += 4; setRn(Math.min(i, res.length)); if (i >= res.length) clearInterval(id); }, 16);
        return () => clearInterval(id);
    }, [phase, tab]);
    const copy = async () => { try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* clipboard blocked */ } };
    return <div className="relative">
        <style>{`.dev-noscroll{-ms-overflow-style:none;scrollbar-width:none}.dev-noscroll::-webkit-scrollbar{display:none}`}</style>
        <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] bg-brand/20 blur-3xl opacity-40 dark:opacity-60" />
        <div className="relative rounded-2xl overflow-hidden border border-line bg-white dark:bg-[#07130F] dark:border-white/10 shadow-2xl shadow-black/10 dark:shadow-black/30">
            {/* window header */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 dark:bg-white/[.03] border-b border-line dark:border-white/10">
                <div className="flex items-center gap-4 min-w-0">
                    <div className="hidden sm:flex gap-1.5 shrink-0" aria-hidden="true">
                        <i className="w-2.5 h-2.5 rounded-full bg-rose-400/80" /><i className="w-2.5 h-2.5 rounded-full bg-amber-300/80" /><i className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <div className="flex gap-1 overflow-x-auto dev-noscroll" role="tablist">
                        {Object.keys(SNIPPETS).map(t => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`px-3 py-1.5 rounded-lg text-xs md:text-sm font-bold whitespace-nowrap transition-colors ${tab === t ? 'bg-brand text-white' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5'}`}>{t}</button>)}
                    </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                    <button onClick={copy} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">{copied ? <Check size={14} className="text-brand dark:text-mint" /> : <Copy size={14} />}{copied ? 'Copied' : 'Copy'}</button>
                    <button onClick={() => setAgain(a => a + 1)} className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold text-brand dark:text-mint"><Play size={13} />Run</button>
                </div>
            </div>

            {/* code: scrollable, scrollbar hidden, end par page scroll hone deta hai */}
            <div ref={codeBox} data-lenis-prevent className="h-[250px] md:h-[290px] overflow-auto dev-noscroll font-mono text-[12px] md:text-[13px] leading-[1.7]">
                <div className="flex items-start min-w-max min-h-full">
                    <div aria-hidden="true" className="sticky left-0 select-none shrink-0 py-4 pl-4 pr-3 text-right text-slate-300 bg-white dark:text-slate-600 dark:bg-[#07130F]">
                        {Array.from({ length: lines }, (_, i) => <div key={i}>{i + 1}</div>)}
                    </div>
                    <pre className="py-4 pr-4 text-slate-800 dark:text-slate-200 m-0"><code>{hl(code.slice(0, n))}{n < code.length && <span className="pg-caret text-brand dark:text-mint">▌</span>}</code></pre>
                </div>
            </div>

            {/* response */}
            <div className="border-t border-line dark:border-white/10 bg-slate-50 dark:bg-black/25 px-4 md:px-5 py-3">
                <div className="flex items-center gap-3 text-xs font-bold">
                    <span className="text-slate-500 dark:text-slate-400">Response</span>
                    {phase === 'running' && <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400"><span className="pg-spin w-3 h-3 rounded-full border-2 border-slate-300 border-t-brand dark:border-white/20 dark:border-t-mint" />Running</span>}
                    {phase === 'done' && <span className="pg-pop rounded-full bg-emerald-500/15 text-emerald-700 dark:text-mint px-2 py-0.5">200 OK</span>}
                </div>
                <pre ref={resBox} data-lenis-prevent className="mt-2 font-mono text-[12px] md:text-[13px] leading-[1.6] h-[7.8em] overflow-auto dev-noscroll text-slate-800 dark:text-slate-200"><code>{hl(res.slice(0, rn))}</code></pre>
            </div>
        </div>
    </div>;
}

function Developers() {
    const ref = useRef(null);
    const vis = useInView(ref, { once: true });
    return <section ref={ref} className="relative overflow-x-clip py-6 md:py-12">
        <Wrap className="grid lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] gap-10 lg:gap-16 items-center">
            <div className="min-w-0">
                <h2 className="section-title">
                    <M>Powerful APIs.</M><M>Beautifully</M><M><span className="grad-text">Simple Integration.</span></M>
                </h2>
                <p className="mt-3 max-w-md text-sm md:text-lg text-mute">Create orders, track payments and listen for events with a small set of clear endpoints. Test everything in the sandbox before you go live.</p>
                <p className="mt-3 max-w-md text-sm text-mute">SDKs are planned for JavaScript, Node.js, React, PHP and Python.</p>
                <Link to={DOCS_PATH} className="btn-p site-button mt-5">Read the API documentation<ButtonArrow /></Link>
            </div>
            <div className="min-w-0">
                <DevCode vis={vis} />
                <p className="mt-4 text-xs text-mute">Samples are illustrative.</p>
            </div>
        </Wrap>
    </section>;
}

/* ═════════════ 09 · ONE PLATFORM, MULTIPLE POSSIBILITIES (sticky, scroll-driven) ═════════════ */
const ENV = [
    { k: 'ecom', name: 'E-commerce', I: ShoppingBag, d: 'Checkout that keeps customers moving from cart to confirmation.' },
    { k: 'edu', name: 'Education', I: GraduationCap, d: 'Collect fees and match every payment to a student.' },
    { k: 'travel', name: 'Travel', I: Plane, d: 'Take bookings and payments in a single flow.' },
    { k: 'saas', name: 'SaaS', I: AppWindow, d: 'Charge for plans and keep billing in sync.' },
    { k: 'retail', name: 'Retail', I: Store, d: 'Counter and QR payments beside your online sales.' },
    { k: 'ent', name: 'Enterprise', I: Building2, d: 'Controls, reporting and APIs for high-volume teams.' },
];
const Pill = ({ x, y, w, t }) => <g><rect x={x} y={y} width={w} height="38" rx="19" fill="#00B889" /><text x={x + w / 2} y={y + 25} textAnchor="middle" fill="#fff" fontWeight="800" style={{ fontSize: 17 }}>{t}</text></g>;
const SC = { fill: 'currentColor', opacity: '.14' };
const SK = { fill: 'none', stroke: 'currentColor', strokeWidth: 5, strokeLinejoin: 'round', strokeLinecap: 'round' };
function SceneArt({ k }) {
    switch (k) {
        case 'ecom': return <g><path d="M92 92h136l12 118H80z" {...SC} /><path d="M92 92h136l12 118H80z" {...SK} /><path d="M126 92c0-32 16-48 34-48s34 16 34 48" {...SK} /><Pill x={188} y={150} w={104} t="₹1,299" /><circle cx="58" cy="72" r="6" fill="currentColor" opacity=".4" /><circle cx="272" cy="58" r="4" fill="currentColor" opacity=".4" /></g>;
        case 'edu': return <g><path d="M160 52l112 48-112 48-112-48z" {...SC} /><path d="M160 52l112 48-112 48-112-48z" {...SK} /><path d="M104 126v38c0 16 25 28 56 28s56-12 56-28v-38" {...SK} /><path d="M272 100v50" {...SK} /><circle cx="272" cy="158" r="7" fill="currentColor" /><Pill x={30} y={176} w={110} t="Fee paid" /></g>;
        case 'travel': return <g><path d="M40 190C90 60 230 40 280 110" fill="none" stroke="currentColor" strokeWidth="3" strokeDasharray="4 9" strokeLinecap="round" /><Plane x="248" y="62" size="58" strokeWidth="1.6" /><rect x="64" y="150" width="176" height="66" rx="14" {...SC} /><rect x="64" y="150" width="176" height="66" rx="14" {...SK} /><path d="M176 150v66" stroke="currentColor" strokeWidth="3" strokeDasharray="4 5" /><text x="120" y="190" textAnchor="middle" fill="currentColor" fontWeight="800" style={{ fontSize: 17 }}>Booked</text><text x="208" y="190" textAnchor="middle" fill="currentColor" fontWeight="800" style={{ fontSize: 17 }}>₹</text></g>;
        case 'saas': return <g><circle cx="160" cy="112" r="66" fill="none" stroke="currentColor" strokeWidth="7" strokeDasharray="300 116" strokeLinecap="round" /><rect x="128" y="120" width="14" height="34" rx="4" fill="currentColor" /><rect x="153" y="100" width="14" height="54" rx="4" fill="currentColor" /><rect x="178" y="84" width="14" height="70" rx="4" fill="currentColor" /><Pill x={100} y={190} w={120} t="Renews" /></g>;
        case 'retail': return <g><path d="M56 86h208l-14 40H70z" {...SC} /><path d="M56 86h208l-14 40H70z" {...SK} /><rect x="72" y="126" width="176" height="84" {...SC} /><path d="M72 126v84h176v-84" {...SK} /><rect x="136" y="152" width="40" height="58" rx="4" {...SK} /><rect x="196" y="140" width="38" height="38" rx="5" fill="#00B889" /><rect x="202" y="146" width="11" height="11" fill="#fff" /><rect x="217" y="161" width="11" height="11" fill="#fff" /></g>;
        default: return <g><rect x="70" y="92" width="56" height="118" rx="4" {...SC} /><rect x="70" y="92" width="56" height="118" rx="4" {...SK} /><rect x="134" y="50" width="60" height="160" rx="4" {...SC} /><rect x="134" y="50" width="60" height="160" rx="4" {...SK} /><rect x="202" y="112" width="50" height="98" rx="4" {...SC} /><rect x="202" y="112" width="50" height="98" rx="4" {...SK} />{[74, 96, 118].map(y => <circle key={y} cx="164" cy={y} r="4" fill="currentColor" />)}<path d="M40 210h240" {...SK} /><Pill x={100} y={186} w={120} t="Bulk + API" /></g>;
    }
}
function Industries() {
    const wrap = useRef(null);
    const desk = useMedia('(min-width: 1024px)');
    const [idx, setIdx] = useState(0);
    useEffect(() => {
        const ctx = gsap.context(() => {
            ScrollTrigger.create({ trigger: wrap.current, start: `top top+=${HEADER_H}`, end: 'bottom bottom', onUpdate: s => setIdx(Math.min(ENV.length - 1, Math.floor(s.progress * ENV.length))) });
        }, wrap);
        return () => ctx.revert();
    }, [desk]);
    const cur = ENV[idx];
    return <section ref={wrap} className="relative" style={{ height: `${(ENV.length + 1) * (desk ? 62 : 36)}vh` }} aria-label="Industries">
        <div style={{ top: HEADER_H }} className="sticky flex items-center lg:h-[calc(100svh-88px)]">
            <div aria-hidden="true" className="absolute left-[-15%] top-1/2 -translate-y-1/2 w-[55vw] h-[55vw] rounded-full bg-brand/10 blur-3xl" />
            <Wrap className="w-full grid lg:grid-cols-[1.05fr_.95fr] gap-4 lg:gap-10 items-center py-6 md:py-12">
                <div className="order-2 lg:order-1">
                    <h2 className="text-lg md:text-xl font-bold tracking-tight text-mute">One platform, multiple possibilities.</h2>

                    {/* desktop: list aur scene art side by side */}
                    <div className="hidden lg:flex items-center gap-8 xl:gap-12 mt-6">
                        <ul className="shrink-0">
                            {ENV.map((e, i) => <li key={e.k}>
                                <button onClick={() => setIdx(i)} aria-current={i === idx} className={`text-left text-2xl md:text-5xl font-extrabold tracking-[-0.04em] leading-[1.02] transition-all duration-500 ${i === idx ? 'grad-text' : 'text-ink/15 hover:text-ink/40'}`}>{e.name}</button>
                            </li>)}
                        </ul>
                        <div className="relative flex-1 min-w-0 max-w-[280px] aspect-[4/3] text-brand dark:text-mint">
                            {ENV.map((e, i) => <svg key={e.k} viewBox="0 0 320 240" className={`absolute inset-0 w-full h-full transition-all duration-700 ${i === idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`} aria-hidden="true"><SceneArt k={e.k} /></svg>)}
                        </div>
                    </div>

                    {/* mobile: sirf naam + dots */}
                    <div className="lg:hidden mt-3">
                        <p key={cur.k} className="pg-pop font-bold tracking-[-0.03em] leading-none text-[clamp(1.75rem,8.5vw,2.5rem)] grad-text">{cur.name}</p>
                        <div className="mt-4 flex gap-1.5">{ENV.map((e, i) => <button key={e.k} onClick={() => setIdx(i)} aria-label={e.name} className={`h-1.5 rounded-full transition-all ${i === idx ? 'w-8 bg-brand' : 'w-1.5 bg-line'}`} />)}</div>
                    </div>

                    <p key={cur.d} className="pg-pop mt-4 max-w-md text-sm md:text-lg text-mute">{cur.d}</p>
                </div>
                <div className="order-1 lg:order-2 relative w-full max-w-[min(320px,38svh)] sm:max-w-[min(420px,48svh)] lg:max-w-[min(560px,64svh)] mx-auto">
                    <svg viewBox="0 0 640 640" className="w-full h-auto block text-brand dark:text-mint" role="img" aria-label="The Creditfly gateway at the centre of six business environments.">
                        <defs><linearGradient id="ig" x1="0" x2="1"><stop offset="0" stopColor="#00B889" /><stop offset="1" stopColor="#00D69A" /></linearGradient></defs>
                        <circle cx="320" cy="320" r="230" fill="none" className="stroke-line" strokeWidth="1.5" strokeDasharray="3 9" />
                        <circle cx="320" cy="320" r="150" fill="none" className="stroke-line" strokeWidth="1.2" />
                        {ENV.map((e, i) => {
                            const ang = (-90 + i * 60) * Math.PI / 180, x = 320 + 230 * Math.cos(ang), y = 320 + 230 * Math.sin(ang), on = i === idx;
                            return <g key={e.k}>
                                {on && <line x1="320" y1="320" x2={x} y2={y} stroke="currentColor" strokeWidth="2.5" className="pg-dash" />}
                                <circle cx={x} cy={y} r="48" strokeWidth="2" className={`transition-all duration-500 ${on ? 'fill-brand stroke-brand' : 'fill-bg stroke-line'}`} style={{ transformOrigin: `${x}px ${y}px`, transform: on ? 'scale(1.18)' : 'scale(1)' }} />
                                <e.I x={x - 18} y={y - 18} size="36" className={`transition-colors duration-500 ${on ? 'text-white' : 'text-mute'}`} />
                            </g>;
                        })}
                        <circle className="pg-ring" cx="320" cy="320" r="90" fill="none" stroke="currentColor" strokeWidth="2" style={{ transformOrigin: '320px 320px' }} />
                        <circle cx="320" cy="320" r="90" fill="url(#ig)" /><Layers x="284" y="284" size="72" color="#fff" />
                    </svg>
                </div>
            </Wrap>
        </div>
    </section>;
}

/* ═════════════ 10 · FAQ + CLOSING ═════════════ */
const faqParts = f => Array.isArray(f) ? [f[0], f[1]] : [f.q ?? f.question, f.a ?? f.answer];

function FaqClose({ open }) {
    return <>
        <Faq items={PAY_FAQS.map(faqParts)} id="payfaq" title="Payment Gateway FAQs" bg />
        <section className="relative overflow-hidden text-white bg-gradient-to-br from-[#003d33] via-[#006b57] to-[#00B889]">
            <svg aria-hidden="true" viewBox="0 0 800 800" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[160vw] max-w-[1600px] opacity-30">
                {[180, 290, 400].map((r, i) => <circle key={r} cx="400" cy="400" r={r} fill="none" stroke="#B9FFE5" strokeWidth="1.2" strokeDasharray={i === 1 ? '4 12' : undefined} className="pg-rot" style={{ transformOrigin: '400px 400px', animationDuration: `${30 + i * 18}s`, animationDirection: i === 1 ? 'reverse' : 'normal' }} />)}
            </svg>
            <div aria-hidden="true" className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[70vw] h-[30vw] rounded-full bg-[#B9FFE5]/25 blur-3xl" />
            {/* closing Wrap comment waisa hi rahega */}
        </section>
    </>;
}

/* ═════════════ page ═════════════ */
export default function PaymentGateway() {
    const { open } = useContact();
    const root = useRef(null);
    useMask(root);
    useEffect(() => { const t = setTimeout(() => ScrollTrigger.refresh(), 600); return () => clearTimeout(t); }, []);
    return <div ref={root} className="overflow-x-clip creditfly-sections">
        <style>{css}</style>
        <Hero open={open} />
        <Journey />
        <CheckoutSection />
        <Architecture />
        <Authorization />
        <Merchant />
        <Settlement />
        <Developers />
        <Industries />
        <FaqClose open={open} />
    </div>;
}