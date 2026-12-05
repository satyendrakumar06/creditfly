// import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
// import { Link } from 'react-router-dom'; import { createPortal } from 'react-dom';
// import { Check, ChevronDown, Plus, Minus, Star, Quote, ChevronLeft, ChevronRight, Sparkles, Activity, HandCoins, Users, CheckCircle2, ShieldCheck, TrendingUp, CreditCard, QrCode, ArrowLeftRight, FileText, Landmark, Code2, X, Home, Link2, Receipt, BarChart3, Settings, Send } from 'lucide-react';
// import ButtonArrow from './ButtonArrow';
// import { gsap, useGSAP, calm, Counter } from '../animations/gsap';
// import { SERVICES, soon, WHY, TRUST, REVIEWS, FAQS, ACTIVITY, TRUSTED, SEGMENTS, TECH } from '../data';
// import { IconBox, Section, Mark, DemoTag } from './ui'; import { Stat, AreaTrend } from './widgets';
// import { useContact } from '../context/ContactContext';
import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react';
import { SERVICES, soon, WHY, TRUST, REVIEWS, FAQS, ACTIVITY, TRUSTED, SEGMENTS, TECH, MENU_SERVICES } from '../data';
import { Link } from 'react-router-dom'; import { createPortal } from 'react-dom';
import { Check, ChevronDown, Plus, Minus, User, Building2, ShoppingBag, Star, Quote, Store, Boxes, ChevronLeft, ChevronRight, Sparkles, Activity, HandCoins, Users, CheckCircle2, ShieldCheck, TrendingUp, CreditCard, QrCode, ArrowLeftRight, FileText, Landmark, Code2, X, Home, Link2, Receipt, BarChart3, Settings, Send } from 'lucide-react';
import ButtonArrow from './ButtonArrow';
import { gsap, useGSAP, calm, Counter } from '../animations/gsap';
import { IconBox, Section, Mark, DemoTag } from './ui'; import { Stat, AreaTrend } from './widgets';
import { useContact } from '../context/ContactContext';
const INTER_STYLE = { fontFamily: '"Figtree", sans-serif' };
const SECTION_TYPOGRAPHY = 'creditfly-sections max-md:[&_h1]:!text-[30px] max-md:[&_h2]:!text-[28px] max-md:[&_h3]:!text-xl max-md:[&_h4]:!text-lg max-md:[&_h5]:!text-lg max-md:[&_h6]:!text-lg max-md:[&_h1]:!font-bold max-md:[&_h2]:!font-semibold max-md:[&_h3]:!font-semibold max-md:[&_h4]:!font-semibold max-md:[&_h5]:!font-semibold max-md:[&_h6]:!font-semibold max-md:[&_h1+p]:!text-base max-md:[&_h2+p]:!text-base max-md:[&_h3+p]:!text-base max-md:[&_h4+p]:!text-base max-md:[&_h5+p]:!text-base max-md:[&_h6+p]:!text-base max-md:[&_h1+p]:!font-normal max-md:[&_h2+p]:!font-normal max-md:[&_h3+p]:!font-normal max-md:[&_h4+p]:!font-normal max-md:[&_h5+p]:!font-normal max-md:[&_h6+p]:!font-normal';
const Scene3D = lazy(() => import('./Scene3D'));
class EB extends Component { state = { e: false }; static getDerivedStateFromError() { return { e: true } } render() { return this.state.e ? null : this.props.children } }
export function Deco3D(props) { const [ok, setOk] = useState(false); useEffect(() => { setOk(!calm() && !!window.WebGLRenderingContext) }, []); return ok ? <EB><Suspense fallback={null}><Scene3D {...props} /></Suspense></EB> : null }
const SPARK = (() => { const v = ACTIVITY.map(a => a.revenue), mx = Math.max(...v), mn = Math.min(...v); return v.map((y, i) => `${(i / (v.length - 1)) * 100},${34 - ((y - mn) / (mx - mn)) * 30}`).join(' ') })();
// Phone-only: app-home style (balance card + quick actions + recent activity list)
// function MobileHome() {
//   const rows = [
//     { I: CreditCard, t: 'Payment received', s: 'UPI · Just now', a: '+₹1,250' },
//     { I: Users, t: 'Payroll run', s: 'Ready to review', a: '₹86.5L' },
//     { I: HandCoins, t: 'Loan disbursed', s: 'Today', a: '₹2.4Cr' },
//   ];
//   return <div className="hs md:hidden mt-6 text-left">
//     <div className="relative overflow-hidden rounded-[28px] grad text-white p-5 shadow-2xl shadow-brand/30">
//       <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/15 blur-2xl" />
//       <div className="relative flex items-start justify-between">
//         <div><p className="text-xs text-white/80 font-semibold">Total financial activity</p>
//           <p className="text-3xl font-extrabold tracking-tight mt-1"><Counter to={4.82} prefix="₹" suffix="Cr" dec={2} /></p></div>
//         <span className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold flex items-center gap-1"><TrendingUp size={12} />+18.4%</span>
//       </div>
//       <svg viewBox="0 0 100 38" className="relative w-full h-14 mt-3" preserveAspectRatio="none" aria-hidden="true"><polyline points={SPARK} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
//       <p className="relative text-[10px] text-white/70 font-semibold uppercase tracking-wider">Demo data</p>
//     </div>

//     <div className="mt-5 px-1 flex items-center justify-between"><p className="text-sm font-extrabold">Quick actions</p><span className="text-[11px] text-mute font-semibold">Swipe →</span></div>
//     {/* horizontal scroller: card 46% chaudi hai, isliye teesra card aadha dikhta hai aur swipe ka hint milta hai */}
//     <div className="flex gap-3 mt-2.5 overflow-x-auto snap-x snap-mandatory hide-sb -mx-4 px-4 pb-1">{SERVICES.map(s =>
//       <Link key={s.key} to={soon(s.slug)} className="snap-start shrink-0 w-[46%] glass rounded-2xl p-3.5 flex flex-col gap-3 active:scale-95 transition-transform">
//         <span className={`w-11 h-11 rounded-2xl grid place-items-center text-white bg-gradient-to-br ${s.g} shadow-lg shadow-black/10`}><s.icon size={20} /></span>
//         <div className="min-w-0"><b className="block text-sm leading-tight">{s.short}</b><span className={`mt-1.5 inline-block text-[10px] font-bold rounded-full px-2 py-0.5 ${s.tint}`}>{s.tag}</span></div>
//         <span className="site-button flex items-center gap-1 text-xs font-bold text-brand">Open <ButtonArrow /></span>
//       </Link>)}
//     </div>

//     <div className="mt-5 px-1 flex items-center justify-between"><p className="text-sm font-extrabold">Recent activity</p><DemoTag /></div>
//     <div className="glass rounded-3xl mt-2.5 divide-y divide-line/60">{rows.map(({ I, t, s, a }) =>
//       <div key={t} className="flex items-center gap-3 p-3.5">
//         <span className="w-10 h-10 rounded-2xl grid place-items-center text-white bg-gradient-to-br from-brand to-mint"><I size={18} /></span>
//         <div className="min-w-0 flex-1"><p className="text-sm font-bold leading-tight">{t}</p><p className="text-xs text-mute">{s}</p></div>
//         <b className="text-sm">{a}</b>
//       </div>)}
//     </div>
//   </div>
// }
export function HeroDash() {
  return <div className="relative"><div className="glass rounded-[28px] p-4 md:p-5">
    <div className="flex items-center justify-between mb-3"><div className="flex items-center gap-2.5"><Mark className="h-8" /><div><p className="text-[11px] text-mute font-semibold leading-none">Unified platform</p><p className="font-extrabold leading-tight">Creditfly</p></div></div><div className="flex items-center gap-2"><DemoTag /><span className="chip !py-0.5"><span className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />Live</span></div></div>
    <div className="grid grid-cols-2 gap-2.5"><Stat icon={Activity} label="Total Transactions" tone="from-brand to-mint"><Counter to={128450} /></Stat><Stat icon={HandCoins} label="Loan Disbursement" tone="from-brand to-mint"><Counter to={2.4} prefix="₹" suffix="Cr" dec={1} /></Stat><Stat icon={Users} label="Payroll Processed" tone="from-brand to-mint"><Counter to={86.5} prefix="₹" suffix="L" dec={1} /></Stat><Stat icon={CheckCircle2} label="Payment Success Rate" tone="from-emerald-500 to-teal-500"><Counter to={98.7} suffix="%" dec={1} /></Stat></div>
    <div className="glass rounded-2xl p-3 mt-2.5"><div className="flex justify-between text-xs mb-1"><b>Revenue analytics</b><span className="text-brand font-bold flex items-center gap-1"><TrendingUp size={13} />+18.4%</span></div><AreaTrend data={ACTIVITY} h="h-28 md:h-36" /></div></div>
    <div data-float className="hidden sm:flex absolute -left-6 top-20 glass glass-strong rounded-2xl p-3 items-center gap-3"><span className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-mint grid place-items-center text-white"><CreditCard size={16} /></span><div><p className="text-xs text-mute">Payment received</p><p className="font-extrabold text-sm">₹1,250 · UPI</p></div></div>
    <div data-float className="hidden sm:flex absolute -right-4 -bottom-5 glass glass-strong rounded-2xl p-3 items-center gap-3"><span className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand to-mint grid place-items-center text-white"><Users size={16} /></span><div><p className="text-xs text-mute">Payroll run</p><p className="font-extrabold text-sm">Ready to review</p></div></div></div>
}

// ───────────── NEW HERO v3 (particle network + shockwave + sparks + letter reveal + spotlight) ─────────────
// mobile: mx/my = left %/top % (half-circle, neeche jhuka hua arc) | desktop: dx/y = left %/top % (pehle jaisa)
// const ARC = [
//   { I: QrCode, mx: 9, my: 16, dx: 5, y: 4 },
//   { I: ArrowLeftRight, mx: 20, my: 50, dx: 15, y: 36 },
//   { I: FileText, mx: 39, my: 76, dx: 29, y: 68 },
//   { I: Landmark, mx: 61, my: 76, dx: 71, y: 68 },
//   { I: ShieldCheck, mx: 80, my: 50, dx: 85, y: 36 },
//   { I: Code2, mx: 91, my: 16, dx: 95, y: 4 },
// ];

const ICONS = [QrCode, ArrowLeftRight, CreditCard, HandCoins, Store, Boxes];

// mobile: icons round curve par barabar doori (arc length) par
const place = ({ W, H, rx, ry, cy }) => {
  const N = 400, pts = [], len = [0];
  for (let k = 0; k <= N; k++) {
    const a = (178 - 176 * k / N) * Math.PI / 180;
    const x = 50 + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    pts.push([x, y]);
    if (k) len.push(len[k - 1] + Math.hypot((x - pts[k - 1][0]) * W / 100, (y - pts[k - 1][1]) * H / 100));
  }
  return ICONS.map((_, i) => {
    const t = len[N] * i / (ICONS.length - 1);
    let k = len.findIndex(l => l >= t); if (k < 0) k = N;
    return pts[k].map(v => +v.toFixed(1));
  });
};
const M = place({ W: 390, H: 160, rx: 42, ry: 66, cy: 10 });
// desktop: sirf upar se doori (px). Left-right gap browser barabar baant deta hai
const DY = [0, 84, 112, 112, 84, 0];
const ARC = ICONS.map((I, i) => ({ I, mx: M[i][0], my: M[i][1], dy: DY[i] }));

// ek icon (mobile: absolute point par | desktop: row me)
function ArcIcon({ I, mx, my, dy, i }) {
  return <div data-ic style={{ '--mx': `${mx}%`, '--my': `${my}%`, '--dy': `${dy}px` }}
    className="absolute left-[var(--mx)] top-[var(--my)] -ml-5 -mt-5 w-10 h-10 md:static md:ml-0 md:mt-[var(--dy)] md:w-12 md:h-12 md:shrink-0">
    <span style={{ animation: `icbob ${3 + i * .4}s ease-in-out ${i * .2}s infinite` }}
      className="w-full h-full rounded-full glass glass-strong grid place-items-center text-brand shadow-lg shadow-brand/10">
      <I className="w-[18px] h-[18px] md:w-[22px] md:h-[22px]" strokeWidth={1.7} />
    </span>
  </div>;
}

// typewriter me chalne wale phrases (headline ki doosri line)
const WORDS = ['Smarter Lending', 'Seamless Payments', 'Instant Payouts', 'Effortless Payroll', 'Simplified GST', 'Smarter Billing'];

// ── settings (apni pasand se badal sakte ho) ──
const FX = {
  color: '0,142,94',
  density: 13000, // chhota number = zyada dots
  link: 120,      // do dots ke beech line banne ki max doori (px)
  repel: 130,     // mouse ke paas dots kitni door bhagenge (px)
  push: 55,       // click shockwave se dots kitna dhakke khayenge
  speed: 520,     // shockwave ki speed (px/sec)
  width: 150,     // shockwave ki motai (px)
  life: 3,        // shockwave kitni der chalegi (sec)
  burst: 0,      // click par kitne sparks nikalenge (0 = band)
  spark: 1.3,     // sparks kitni der dikhenge (sec)
  ring: .35,      // click ring ki opacity (0 = band)
};

// letter-flip morph (accosis jaisa): har akshar left se right ek-ek karke patla hota hai (scaleX -> 0),
// naya akshar bankar wapas chauda hota hai. Akshar absolute + transform(x) se chalte hain aur box ki width
// ek hi tween me badalti hai, isliye page/layout hilta nahi aur word smoothly slide hokar center me rehta hai.
function MorphWord({ words }) {
  const box = useRef(null);
  useEffect(() => {
    const b = box.current; if (!b) return;
    // const STAG = .06, DOWN = .2, UP = .28, HOLD = 2.6; // sec: akshar ke beech gap, patla hone ka time, wapas chauda hone ka time, phrase ruka rehta hai
    const STAG = .04, DOWN = .15, UP = .22, HOLD = 1.8;
    const spans = [];
    let cur = words[0], i = 0, call = null, alive = true, busy = false;
    // word ke har akshar ki left position + total width (hidden measure se)
    const lay = (txt) => {
      const t = document.createElement('span');
      t.style.cssText = 'position:absolute;left:0;top:0;visibility:hidden;display:inline-flex;white-space:pre;pointer-events:none';
      [...txt].forEach(c => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;flex:none;white-space:pre'; s.textContent = c; t.appendChild(s) });
      b.appendChild(t);
      const xs = [...t.children].map(s => s.offsetLeft), total = t.offsetWidth;
      b.removeChild(t); return { xs, total };
    };
    const mk = (ch, x) => {
      const sp = document.createElement('span');
      // sp.className = 'absolute top-0 left-0 inline-block bg-gradient-to-r from-brand to-mint bg-clip-text text-transparent pb-[.12em]';
      sp.className = 'absolute top-0 left-0 inline-block grad-text pb-[.12em]';
      sp.style.whiteSpace = 'pre'; sp.textContent = ch; b.appendChild(sp); spans.push(sp);
      gsap.set(sp, { x }); return sp;
    };
    // gradient poore word par ek jaisa dikhe, isliye har akshar ka background word ki width/position ke hisaab se set hota hai
    const paint = () => {
      const W = b.offsetWidth;
      spans.forEach(sp => { sp.style.backgroundSize = W + 'px 100%'; sp.style.backgroundPosition = -gsap.getProperty(sp, 'x') + 'px 0' });
    };
    const place = () => { const L = lay(cur); spans.forEach((sp, k) => gsap.set(sp, { x: L.xs[k] })); b.style.width = L.total + 'px'; paint() };
    [...cur].forEach(ch => mk(ch, 0)); place();
    const onResize = () => { if (!busy) place() };
    window.addEventListener('resize', onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => alive && !busy && place());
    const cleanup = () => { alive = false; call && call.kill(); gsap.ticker.remove(paint); gsap.killTweensOf(spans); gsap.killTweensOf(b); window.removeEventListener('resize', onResize); b.textContent = ''; b.style.width = '' };
    if (calm()) return cleanup;
    const go = () => {
      busy = true;
      const from = cur, to = words[(i + 1) % words.length]; i = (i + 1) % words.length;
      const F = lay(from), T = lay(to), len = Math.max(from.length, to.length);
      while (spans.length < len) mk('', F.total);
      const D = (len - 1) * STAG + DOWN + UP; // saare akshar + width ek hi time me khatam
      let left = 1;
      const done = () => {
        if (--left > 0) return;
        gsap.ticker.remove(paint);
        while (spans.length > to.length) b.removeChild(spans.pop());
        cur = to; busy = false; place();
        if (alive) call = gsap.delayedCall(HOLD, go);
      };
      gsap.ticker.add(paint);
      gsap.to(b, { width: T.total, duration: D, ease: 'power2.inOut', onComplete: done });
      for (let k = 0; k < len; k++) {
        const sp = spans[k], fc = from[k] || '', tc = to[k] || '';
        gsap.to(sp, { x: k < to.length ? T.xs[k] : T.total, duration: D, ease: 'power2.inOut' });
        if (fc === tc) continue;
        left++;
        gsap.to(sp, {
          scaleX: 0, duration: DOWN, delay: k * STAG, ease: 'power2.in', onComplete: () => {
            sp.textContent = tc;
            gsap.to(sp, { scaleX: 1, duration: UP, ease: 'power2.out', onComplete: done });
          }
        });
      }
    };
    call = gsap.delayedCall(HOLD, go);
    return cleanup;
  }, []);
  return <span ref={box} aria-hidden="true" className="relative inline-block align-top h-[1.3em] leading-[1.3]" />;
}

// headline ko akshar-akshar todta hai taaki har letter alag animate ho
function Split({ text }) {
  return <>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">{text.split(' ').map((w, i) =>
      <span key={i} className="inline-block whitespace-nowrap mr-[.28em] last:mr-0">{[...w].map((c, k) => <span key={k} className="ch inline-block will-change-transform">{c}</span>)}</span>)}</span>
  </>;
}

export function Hero() {
  const ref = useRef(null), ov = useRef(null), btn = useRef(null), cv = useRef(null), spot = useRef(null);
  const drift = useRef([]), waves = useRef([]), sparks = useRef([]), dots = useRef([]), raf = useRef(0), size = useRef({ w: 0, h: 0 }), vis = useRef(true), animateCanvas = useRef(true);
  const m = useRef({ x: -999, y: -999, on: false, tt: 0, lx: 0, ly: 0 });
  const [on, setOn] = useState(false);
  const { open: openContact } = useContact();
  const closeRef = useRef(null);

  useGSAP(() => {
    if (calm()) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.ch', { yPercent: 120, rotateX: -80, opacity: 0, duration: .9, stagger: .035, ease: 'back.out(1.5)', delay: .15, clearProps: 'transform,opacity' })
      .from('.tw', { y: 24, opacity: 0, duration: .7, clearProps: 'transform,opacity' }, '-=.4')
      .from('.hs', { y: 22, opacity: 0, duration: .8, stagger: .12, clearProps: 'transform,opacity' }, '-=.5')
      .from('[data-ic]', { scale: 0, opacity: 0, rotation: -90, duration: .8, stagger: .09, ease: 'back.out(1.8)', clearProps: 'transform,opacity,rotation' }, '-=.7');
  }, { scope: ref });

  // ───── particle network ─────
  const seed = () => {
    const { w, h } = size.current;
    const n = Math.max(36, Math.min(110, Math.round(w * h / FX.density)));
    dots.current = Array.from({ length: n }, () => {
      const hx = Math.random() * w, hy = Math.random() * h;
      return { hx, hy, x: hx, y: hy, ox: 0, oy: 0, vx: 0, vy: 0, r: 1.2 + Math.random() * 2, ph: Math.random() * 6.28, sp: .4 + Math.random() * .8 };
    });
  };

  const draw = (now) => {
    const c = cv.current; if (!c) return;
    const { w, h } = size.current; if (!w) return;
    const ctx = c.getContext('2d'), still = calm(), t = now / 1000, col = FX.color;
    ctx.clearRect(0, 0, w, h);
    const act = waves.current.map(v => ({ ...v, t: (now - v.t0) / 1000 })).filter(v => v.t >= 0 && v.t < FX.life);
    const P = dots.current, mo = m.current;

    // physics: spring wapas home, mouse se door bhagna, shockwave se dhakka
    for (const p of P) {
      if (!still) {
        let fx = -p.ox * .06, fy = -p.oy * .06;
        if (mo.on) {
          const dx = p.x - mo.x, dy = p.y - mo.y, d = Math.hypot(dx, dy);
          if (d > 0 && d < FX.repel) { const f = (1 - d / FX.repel) * 1.4; fx += dx / d * f; fy += dy / d * f }
        }
        for (const v of act) {
          const dx = p.x - v.x, dy = p.y - v.y, d = Math.hypot(dx, dy) || 1;
          const ph = (d - FX.speed * v.t) / FX.width;
          if (ph > 2 || ph < -2) continue;
          const A = Math.exp(-ph * ph) * (1 - v.t / FX.life) * (v.k || 1) * FX.push * .08;
          fx += dx / d * A; fy += dy / d * A;
        }
        p.vx = (p.vx + fx) * .9; p.vy = (p.vy + fy) * .9; p.ox += p.vx; p.oy += p.vy;
      }
      p.x = p.hx + p.ox + (still ? 0 : Math.sin(t * p.sp + p.ph) * 14);
      p.y = p.hy + p.oy + (still ? 0 : Math.cos(t * p.sp * .8 + p.ph) * 14);
    }

    // dots ke beech lines
    const L2 = FX.link * FX.link;
    ctx.lineWidth = 1;
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const a = P[i], b = P[j], dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
      if (d2 < L2) { ctx.strokeStyle = `rgba(${col},${.2 * (1 - Math.sqrt(d2) / FX.link)})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke() }
    }
    // mouse se dots tak lines
    if (mo.on && !still) for (const p of P) {
      const d = Math.hypot(p.x - mo.x, p.y - mo.y);
      if (d < FX.repel * 1.5) { ctx.strokeStyle = `rgba(${col},${.35 * (1 - d / (FX.repel * 1.5))})`; ctx.beginPath(); ctx.moveTo(mo.x, mo.y); ctx.lineTo(p.x, p.y); ctx.stroke() }
    }
    // dots
    ctx.fillStyle = `rgba(${col},.55)`;
    for (const p of P) { ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill() }

    if (still) return;

    // shockwave rings
    if (FX.ring > 0) for (const v of act) {
      const life = 1 - v.t / FX.life, r = FX.speed * v.t, k = v.k || 1;
      if (life <= 0 || r < 2) continue;
      [[1, 2.2, 1], [.72, 1.3, .55]].forEach(([rm, lw, am]) => {
        ctx.beginPath(); ctx.arc(v.x, v.y, r * rm, 0, 6.283);
        ctx.strokeStyle = `rgba(${col},${FX.ring * life * life * am * k})`; ctx.lineWidth = lw; ctx.stroke();
      });
    }

    // click sparks (coin jaise chhote gole)
    const S = sparks.current;
    for (let i = S.length - 1; i >= 0; i--) {
      const s = S[i], age = (now - s.t0) / 1000;
      if (age >= FX.spark) { S.splice(i, 1); continue }
      const q = age / FX.spark, e = 1 - Math.pow(1 - q, 3);
      const x = s.x + s.vx * e, y = s.y + s.vy * e + 60 * age * age;
      ctx.fillStyle = `rgba(${s.c},${1 - q})`;
      ctx.beginPath(); ctx.arc(x, y, s.r * (1 - q * .5), 0, 6.283); ctx.fill();
    }
  };

  const loop = (now) => {
    raf.current = 0;
    draw(now);
    waves.current = waves.current.filter(v => now - v.t0 < FX.life * 1000);
    if (vis.current && !calm() && (animateCanvas.current || waves.current.length || sparks.current.length)) raf.current = requestAnimationFrame(loop);
  };
  const startLoop = () => { if (!raf.current && !calm()) raf.current = requestAnimationFrame(loop) };
  const addWave = (x, y, k = 1, delay = 0) => {
    waves.current.push({ x, y, k, t0: performance.now() + delay });
    if (waves.current.length > 6) waves.current.shift();
    startLoop();
  };
  const burst = (x, y) => {
    if (FX.burst <= 0) return;
    const now = performance.now();
    for (let i = 0; i < FX.burst; i++) {
      const a = Math.random() * 6.283, v = 50 + Math.random() * 110;
      sparks.current.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 30, r: 2 + Math.random() * 2.5, c: ['0,142,94', '139,239,199', '5,180,123'][i % 3], t0: now });
    }
    if (sparks.current.length > 60) sparks.current.splice(0, sparks.current.length - 60);
    startLoop();
  };

  useEffect(() => {
    const c = cv.current; if (!c) return;
    animateCanvas.current = !matchMedia('(pointer: coarse)').matches;
    const fit = () => {
      const r = c.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = r.width * dpr; c.height = r.height * dpr;
      c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
      size.current = { w: r.width, h: r.height }; seed(); draw(performance.now());
    };
    fit(); const ro = new ResizeObserver(fit); ro.observe(c);
    const io = new IntersectionObserver(([e]) => { vis.current = e.isIntersecting; startLoop() });
    io.observe(ref.current);
    startLoop();
    // page khulte hi ek intro shockwave + sparks
    const intro = calm() || !animateCanvas.current ? 0 : setTimeout(() => { const { w, h } = size.current; addWave(w / 2, h * .5, 1); burst(w / 2, h * .5) }, 1000);
    return () => { clearTimeout(intro); ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf.current); raf.current = 0 };
  }, []);

  // icons bhi wave ke saath halke hatte hain
  const push = (px, py) => {
    gsap.utils.toArray('[data-ic]', ref.current).forEach(el => {
      const r = el.getBoundingClientRect(), dx = r.left + r.width / 2 - px, dy = r.top + r.height / 2 - py, d = Math.hypot(dx, dy) || 1;
      if (d > 360) return;
      const k = 1 - d / 360;
      gsap.timeline({ delay: d / FX.speed }).to(el, { x: dx / d * 90 * k, y: dy / d * 90 * k, duration: .45, ease: 'power2.out', overwrite: 'auto' }).to(el, { x: 0, y: 0, duration: 1.8, ease: 'elastic.out(1,.4)' });
    });
  };

  // hero me kahin bhi click (button/link/glass ko chhod kar)
  const onBg = e => {
    if (on || calm() || e.target.closest('button,a,[role="dialog"]')) return;
    const r = cv.current.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
    addWave(px, py, 1);
    addWave(px, py, .5, 150);
    burst(px, py);
    push(e.clientX, e.clientY);
  };

  // mouse: dots door bhagte hain + spotlight + headline halka tilt
  const onMove = e => {
    if (e.pointerType !== 'mouse' || on || calm()) return;
    const r = cv.current.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top, M = m.current, now = performance.now();
    M.x = px; M.y = py; M.on = true;
    if (spot.current) { spot.current.style.opacity = 1; spot.current.style.background = `radial-gradient(380px circle at ${px}px ${py}px, rgba(${FX.color},.12), transparent 70%)` }
    if (!e.target.closest('button,a,[role="dialog"]') && now - M.tt > 500 && Math.hypot(px - M.lx, py - M.ly) > 170) { M.tt = now; M.lx = px; M.ly = py; addWave(px, py, .3) }
    const tilt = ref.current.querySelector('.tilt');
    if (tilt) gsap.to(tilt, { rotateY: (e.clientX / window.innerWidth - .5) * 6, rotateX: -(e.clientY / window.innerHeight - .5) * 5, transformPerspective: 900, duration: .8, ease: 'power3.out', overwrite: 'auto' });
  };
  const onLeave = () => {
    m.current.on = false;
    if (spot.current) spot.current.style.opacity = 0;
    const tilt = ref.current && ref.current.querySelector('.tilt');
    if (tilt) gsap.to(tilt, { rotateX: 0, rotateY: 0, duration: 1, ease: 'power3.out' });
  };

  // ───── Get Started: glass + background icons move ─────
  const move = (go) => {
    if (calm()) return;
    const sec = ref.current.getBoundingClientRect();
    const icons = gsap.utils.toArray('[data-ic]', ref.current);
    drift.current.forEach(t => t.kill()); drift.current = [];
    if (go) {
      icons.forEach((el, i) => {
        const r = el.getBoundingClientRect();
        const cx = r.left + r.width / 2 - sec.left, cy = r.top + r.height / 2 - sec.top;
        const tx = gsap.utils.random(40, sec.width - 40), ty = gsap.utils.random(70, sec.height - 70);
        drift.current.push(gsap.to(el, {
          x: gsap.getProperty(el, 'x') + (tx - cx), y: gsap.getProperty(el, 'y') + (ty - cy),
          scale: gsap.utils.random(1.2, 1.9), rotation: gsap.utils.random(-25, 25),
          duration: 1.3 + i * .12, ease: 'power3.inOut', overwrite: 'auto',
          onComplete: () => drift.current.push(gsap.to(el, {
            x: `+=${gsap.utils.random(-60, 60)}`, y: `+=${gsap.utils.random(-60, 60)}`,
            rotation: `+=${gsap.utils.random(-20, 20)}`, duration: gsap.utils.random(3, 5),
            ease: 'sine.inOut', repeat: -1, yoyo: true,
          })),
        }));
      });
    } else {
      drift.current.push(gsap.to(icons, { x: 0, y: 0, scale: 1, rotation: 0, duration: 1, ease: 'power3.inOut', stagger: .05, overwrite: 'auto' }));
    }
  };
  const toggle = (go) => {
    setOn(go); move(go);
    if (calm()) { gsap.set(ov.current, { autoAlpha: go ? 1 : 0, clipPath: 'none' }); return }
    const sec = ref.current.getBoundingClientRect(), b = btn.current.getBoundingClientRect();
    const x = b.left + b.width / 2, y = b.top + b.height / 2, R = Math.hypot(window.innerWidth, window.innerHeight);
    const from = `circle(0px at ${x}px ${y}px)`, to = `circle(${R}px at ${x}px ${y}px)`;
    if (go) {
      addWave(x - sec.left, y - sec.top, 1); burst(x - sec.left, y - sec.top); // button se bhi shockwave + sparks
      setTimeout(() => closeRef.current && closeRef.current.focus({ preventScroll: true }), 700);
      gsap.set(ov.current, { autoAlpha: 1 });
      gsap.fromTo(ov.current, { clipPath: from }, { clipPath: to, duration: .9, ease: 'power3.inOut' });
      gsap.fromTo(ov.current.querySelectorAll('[data-card]'), { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .1, delay: .45, duration: .6, ease: 'power3.out', clearProps: 'transform,opacity' });
    } else {
      gsap.to(ov.current, { clipPath: from, duration: .7, ease: 'power3.inOut', onComplete: () => gsap.set(ov.current, { autoAlpha: 0 }) });
    }
  };
  useEffect(() => {
    if (!on) return;
    const k = e => e.key === 'Escape' && toggle(false);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', k); return () => { window.removeEventListener('keydown', k); document.body.style.overflow = prev };
  }, [on]);

  return <section data-hero ref={ref} onClick={onBg} onPointerMove={onMove} onPointerLeave={onLeave} style={INTER_STYLE} className={`dark bg-bg text-fg relative isolate md:min-h-[min(640px,100svh)] flex flex-col justify-center pt-24 md:pt-24 pb-8 overflow-hidden ${SECTION_TYPOGRAPHY}`}>
    <style>{`
      @keyframes icbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
      @keyframes tcaret{0%,49%{opacity:1}50%,100%{opacity:0}}
      @keyframes bshine{0%{transform:translateX(-120%) skewX(-20deg)}60%,100%{transform:translateX(220%) skewX(-20deg)}}
      @keyframes bring{0%{transform:scale(1);opacity:.55}100%{transform:scale(1.5,1.9);opacity:0}}
      @keyframes aurshift{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
      @media (prefers-reduced-motion:reduce){.tcaret,.bshine,.bring,.aur{animation:none!important}}
    `}</style>

    {/* aurora: dheere behta hua rangeen gradient (background-position se, transform nahi) */}
    <div aria-hidden="true" className="aur absolute inset-0 pointer-events-none opacity-60"
      style={{
        background: 'radial-gradient(40% 50% at 20% 30%, rgba(0,142,94,.16), transparent 70%), radial-gradient(35% 45% at 80% 20%, rgba(139,239,199,.18), transparent 70%), radial-gradient(45% 50% at 60% 80%, rgba(0,142,94,.10), transparent 70%)',
        backgroundSize: '160% 160%', animation: 'aurshift 16s ease-in-out infinite',
        WebkitMaskImage: 'linear-gradient(#000 60%, transparent)', maskImage: 'linear-gradient(#000 60%, transparent)',
      }} />
    {/* big arc */}
    <div className="absolute left-1/2 -translate-x-1/2 -top-[8%] w-[170%] md:w-[125%] h-[112%] rounded-b-[50%] bg-card/70 overflow-hidden pointer-events-none"
      style={{ WebkitMaskImage: 'linear-gradient(#000 55%, transparent)', maskImage: 'linear-gradient(#000 55%, transparent)' }} />
    {/* particle network canvas (poore hero me) */}
    <canvas ref={cv} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true"
      style={{ WebkitMaskImage: 'linear-gradient(#000 70%, transparent)', maskImage: 'linear-gradient(#000 70%, transparent)' }} />
    {/* mouse spotlight */}
    <div ref={spot} aria-hidden="true" className="absolute inset-0 pointer-events-none transition-opacity duration-500" style={{ opacity: 0 }} />
    <div data-parallax="-25" className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-mint/25 blur-3xl pointer-events-none" />
    <div data-parallax="18" className="absolute top-40 -right-24 w-[380px] h-[380px] rounded-full bg-brand/20 blur-3xl pointer-events-none" />

    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
      {/* <span className="hs chip"><Sparkles size={13} />Loans · Payments · Payroll</span> */}
      <h1 className="tilt mt-4 text-[30px] min-[400px]:text-[34px] leading-[1.08] sm:text-5xl lg:text-6xl 2xl:text-[68px] font-extrabold tracking-tight text-white">
        <span className="block overflow-hidden pb-0 leading-[1]"><Split text="One Platform." /></span>
        {/* typewriter line: screen reader ko poori line milti hai */}
        <span className="tw block pb-3">
          <span className="block pb-1">
            <span className="sr-only">Three Powerful Financial Solutions.</span>
            <MorphWord words={WORDS} />
          </span>
        </span>
      </h1>
      <p className="hs mt-4 md:mt-5 text-[15px] leading-relaxed md:text-lg text-white/70 max-w-xl mx-auto">Creditfly helps individuals and businesses borrow, get paid, and manage money, without juggling multiple providers.</p>
      {/* <p className="hs mt-3 text-xs text-mute/70 hidden md:block">Tip: click anywhere to make some ripples</p> */}
    </div>

    {/* icon arc + button: mobile pe button text ke theek neeche, half-circle arc ke andar upar-beech me; desktop pe pehle jaisa arc ke beech me */}
    {/* <div className="relative z-10 mt-3 md:-mt-2 w-full">
      <div className="relative h-[160px] w-full md:h-[180px]">
        {ARC.map(({ I, mx, my, dx, y }, i) =>
          <div key={i} data-ic style={{ '--mx': `${mx}%`, '--my': `${my}%`, '--dx': `${dx}%`, '--y': `${y}%` }}
            className="absolute left-[var(--mx)] md:left-[var(--dx)] top-[var(--my)] md:top-[var(--y)] -ml-5 -mt-5 md:-ml-6 md:-mt-6 w-10 h-10 md:w-12 md:h-12">
            <span style={{ animation: `icbob ${3 + i * .4}s ease-in-out ${i * .2}s infinite` }}
              className="w-full h-full rounded-full glass glass-strong grid place-items-center text-brand shadow-lg shadow-brand/10">
              <I className="w-[18px] h-[18px] md:w-[22px] md:h-[22px]" strokeWidth={1.7} />
            </span>
          </div>)}
      </div>
      <div className="hs absolute z-20 left-1/2 -translate-x-1/2 top-0 md:top-auto md:bottom-0 md:p-4 md:-m-4">
        <span aria-hidden="true" className="bring hidden md:block absolute inset-4 rounded-full border-2 border-brand/50 pointer-events-none" style={{ animation: 'bring 2.4s ease-out infinite' }} />
        <button ref={btn} onClick={() => toggle(true)} aria-expanded={on} aria-haspopup="dialog" className="btn-p site-button relative overflow-hidden !py-3.5 !px-8">
          <span aria-hidden="true" className="bshine absolute inset-y-0 -left-1/3 w-1/3 bg-white/30 pointer-events-none"
          // style={{ animation: 'bshine 3.2s ease-in-out 1.5s infinite' }} 
          />
          <span className="relative">Get Started</span><ButtonArrow />
        </button>
      </div>
    </div> */}

    {/* icon arc + button: desktop pe sab ek row me (barabar gap), mobile pe pehle jaisa */}
    <div className="relative z-10 mt-6 md:-mt-2 w-full md:px-5">
      <div className="relative h-[160px] w-full md:h-[180px] md:flex md:items-start md:justify-between">
        {ARC.slice(0, 3).map((a, i) => <ArcIcon key={i} i={i} {...a} />)}

        <div className="hs absolute z-20 left-1/2 -translate-x-1/2 top-0 md:static md:left-auto md:translate-x-0 md:self-end md:shrink-0 md:p-4 md:-m-4">
          <span aria-hidden="true" className="bring hidden md:block absolute inset-4 rounded-full border-2 border-brand/50 pointer-events-none" style={{ animation: 'bring 2.4s ease-out infinite' }} />
          <button ref={btn} onClick={openContact} aria-haspopup="dialog" className="btn-p site-button relative overflow-hidden !rounded-full !py-2.5 md:!py-3.5 !px-7">
            <span aria-hidden="true" className="bshine absolute inset-y-0 -left-1/3 w-1/3 bg-white/30 pointer-events-none" />
            <span className="relative">Get Started</span><ButtonArrow />
          </button>
        </div>

        {ARC.slice(3).map((a, i) => <ArcIcon key={i + 3} i={i + 3} {...a} />)}
      </div>
    </div>

    {/* <div className="relative z-10 px-4 sm:px-6"><MobileHome /></div> */}

    {/* Get Started layer: portal me, poori screen par (upar-neeche se katta nahi, zarurat par scroll hota hai) */}
    {typeof document !== 'undefined' && createPortal(
      <div ref={ov} role="dialog" aria-modal="true" aria-label="Choose a Creditfly solution" onClick={() => toggle(false)}
        style={{ opacity: 0, visibility: 'hidden' }}
        className="dark text-fg fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-card/75 backdrop-blur-2xl">
        <div className="relative min-h-full overflow-hidden grid place-items-center px-5 sm:px-8 py-20 md:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-32 w-[460px] h-[460px] rounded-full bg-mint/25 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-40 -right-24 w-[520px] h-[520px] rounded-full bg-brand/20 blur-3xl" />
          <div onClick={e => e.stopPropagation()} className="relative w-full max-w-5xl grid lg:grid-cols-[1fr_1.45fr] gap-10 lg:gap-16 items-center">
            <button ref={closeRef} onClick={() => toggle(false)} aria-label="Close" className="absolute -top-14 right-0 lg:-top-8 w-10 h-10 rounded-full glass grid place-items-center hover:border-brand"><X size={18} /></button>

            <div>
              <span data-card className="chip"><Sparkles size={13} />Get started</span>
              <h2 data-card className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.1]">Choose your <span className="grad-text">solution</span></h2>
              <p data-card className="mt-3 text-mute md:text-lg max-w-md">Pick a division to explore, or talk to our team.</p>
              <div data-card className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link to="/#divisions" onClick={() => toggle(false)} className="btn-p site-button !py-2.5">Explore Solutions <ButtonArrow /></Link>
                <button onClick={() => { toggle(false); openContact() }} className="btn-g site-button !py-2.5">Contact Us<ButtonArrow /></button>
              </div>
              <p data-card className="mt-5 text-xs text-mute/70 hidden md:block">Press Esc to close</p>
            </div>

            <div>
              {SERVICES.map((s, i) => <Link key={s.key} data-card to={soon(s.slug)} onClick={() => toggle(false)}
                className="group relative flex items-center gap-4 md:gap-5 py-5 md:py-6 transition-[padding] duration-300 hover:pl-3 border-b border-line/60 first:border-t">
                <span className="hidden sm:block w-5 shrink-0 text-xs font-extrabold text-mute/60 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 shrink-0 rounded-[20px] grid place-items-center text-white bg-gradient-to-br ${s.g} shadow-lg shadow-black/10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6`}><s.icon size={26} /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1"><p className="text-lg md:text-xl font-extrabold">{s.name}</p><span className={`text-[10px] font-bold rounded-full px-2.5 py-0.5 ${s.tint}`}>{s.tag}</span></div>
                  <p className="mt-1 text-sm text-mute line-clamp-2">{s.desc}</p>
                </div>
                <span className="site-button w-10 h-10 shrink-0 rounded-full border border-line grid place-items-center text-mute transition-all duration-300 group-hover:bg-brand group-hover:border-brand group-hover:text-white"><ButtonArrow /></span>
                <span aria-hidden="true" className="absolute left-0 -bottom-px h-px w-0 bg-gradient-to-r from-brand to-mint transition-all duration-500 group-hover:w-full" />
              </Link>)}
            </div>
          </div>
        </div>
      </div>, document.body)}
  </section>
}
// ───────────── END NEW HERO v3 ─────────────

// ───────────── PAYMENT LINKS HERO (animated demo: dashboard -> WhatsApp -> UPI -> paid) ─────────────
const PL = { w: 640, h: 490 }; // demo scene ka fixed size; chhoti screen par poora scale hota hai

function PaymentLinkDemo() {
  const wrap = useRef(null), scene = useRef(null), [sc, setSc] = useState(1);

  // scene ko container ki chaudai ke hisaab se scale karo (mobile par chhota, desktop par poora)
  useEffect(() => {
    const w = wrap.current; if (!w) return;
    const fit = () => setSc(Math.min(1, w.clientWidth / PL.w));
    fit(); const ro = new ResizeObserver(fit); ro.observe(w); return () => ro.disconnect();
  }, []);

  // poori animation ek GSAP timeline me: form type hota hai -> link bantaa hai -> WhatsApp -> UPI -> Paid
  useEffect(() => {
    const root = scene.current; if (!root) return;
    let io;
    const ctx = gsap.context(() => {
      const q = (x) => root.querySelector(x), qa = (x) => root.querySelectorAll(x);
      const inr = (n) => '₹' + n.toLocaleString('en-IN');
      gsap.set('.pl-create', { opacity: 0 });
      gsap.set('.pl-shared', { opacity: 0 });
      gsap.set('.pl-newrow', { maxHeight: 0, opacity: 0 });
      gsap.set('.pl-sent, .pl-paid', { opacity: 0 });
      gsap.set('.pl-v-co, .pl-v-ap, .pl-v-pr, .pl-v-ok', { opacity: 0 });
      gsap.set('.pl-linkmsg', { opacity: 0, y: 10 });
      gsap.set('.pl-typing', { opacity: 0 });
      gsap.set('.pl-ring', { opacity: 0 });
      gsap.set('.pl-dot', { opacity: .2, scale: .7 });
      gsap.set('.pl-toast', { opacity: 0, y: -12 });
      gsap.set('.pl-tc', { strokeDashoffset: 140 });
      gsap.set('.pl-tp', { strokeDashoffset: 30 });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: .3 });
      const type = (el, txt, at, d) => { const o = { p: 0 }; tl.to(o, { p: 1, duration: d, ease: 'none', onUpdate: () => { el.textContent = txt.slice(0, Math.round(txt.length * o.p)) } }, at) };
      const count = (el, from, to, at, d) => { const o = { v: from }; tl.to(o, { v: to, duration: d, ease: 'power2.out', onUpdate: () => { el.textContent = inr(Math.round(o.v)) } }, at) };
      const press = (sel, at) => tl.to(sel, { scale: .93, duration: .1, yoyo: true, repeat: 1 }, at);
      const swap = (a, b, at) => { tl.to(a, { opacity: 0, duration: .25 }, at); tl.to(b, { opacity: 1, duration: .25 }, at + .1) };

      // scene ka halka fade-in (loop restart par)
      tl.fromTo(root, { opacity: 0 }, { opacity: 1, duration: .5 }, 0);

      // 1) dashboard: form khud type hota hai
      type(q('.pl-t-amount'), '₹2,450.00', .6, .9);
      type(q('.pl-t-purpose'), 'Order 1187', 1.6, .5);
      type(q('.pl-t-name'), 'Priya Nair', 2.2, .5);
      type(q('.pl-t-phone'), '+91 98765 12450', 2.8, .8);
      tl.to('.pl-create', { opacity: 1, duration: .3 }, 3.7);
      press('.pl-create', 4.1);
      tl.to('.pl-create', { opacity: 0, duration: .2 }, 4.35);
      tl.to('.pl-shared', { opacity: 1, duration: .35 }, 4.4);
      // naya row list me aata hai (Created)
      tl.to('.pl-newrow', { maxHeight: 40, opacity: 1, duration: .5, ease: 'power2.out' }, 4.6);
      press('.pl-send', 5.4);
      swap('.pl-created', '.pl-sent', 5.5);

      // 2) phone: WhatsApp chat -> link aata hai
      tl.to('.pl-typing', { opacity: 1, duration: .25 }, 5.8);
      tl.to('.pl-typing', { opacity: 0, duration: .2 }, 6.6);
      tl.to('.pl-linkmsg', { opacity: 1, y: 0, duration: .4, ease: 'power2.out' }, 6.6);
      press('.pl-linkcard', 7.6);

      // 3) checkout: UPI app chuno -> Pay
      tl.to('.pl-v-chat', { opacity: 0, duration: .3 }, 7.9);
      tl.to('.pl-v-co', { opacity: 1, duration: .3 }, 7.9);
      tl.to('.pl-ring', { opacity: 1, duration: .3 }, 8.6);
      press('.pl-pay', 9.3);
      tl.to('.pl-v-co', { opacity: 0, duration: .25 }, 9.55);
      tl.to('.pl-v-ap', { opacity: 1, duration: .25 }, 9.55);
      // UPI PIN ke 4 dots ek-ek karke bharte hain
      tl.to('.pl-dot', { opacity: 1, scale: 1, duration: .15, stagger: .22 }, 10);
      tl.to('.pl-v-ap', { opacity: 0, duration: .25 }, 11);
      tl.to('.pl-v-pr', { opacity: 1, duration: .25 }, 11);
      tl.to('.pl-spin', { rotation: 360 * 2, duration: 1.1, ease: 'none' }, 11);
      tl.to('.pl-v-pr', { opacity: 0, duration: .25 }, 12.1);
      tl.to('.pl-v-ok', { opacity: 1, duration: .25 }, 12.1);
      tl.to('.pl-tc', { strokeDashoffset: 0, duration: .5, ease: 'power2.out' }, 12.3);
      tl.to('.pl-tp', { strokeDashoffset: 0, duration: .3, ease: 'power2.out' }, 12.8);

      // 4) dashboard: Paid + toast + counters
      swap('.pl-sent', '.pl-paid', 13.3);
      tl.to('.pl-toast', { opacity: 1, y: 0, duration: .4, ease: 'power2.out' }, 13.3);
      count(q('.pl-collected'), 48250, 50700, 13.4, 1);
      const o2 = { v: 12 }; tl.to(o2, { v: 13, duration: .4, ease: 'none', onUpdate: () => { q('.pl-paidn').textContent = Math.round(o2.v) } }, 13.4);
      tl.to('.pl-toast', { opacity: 0, y: -8, duration: .3 }, 16);

      // end: scene fade-out, phir loop
      tl.to(root, { opacity: 0, duration: .45 }, 17);

      if (calm()) { tl.pause(14.8); return }
      io = new IntersectionObserver(([e]) => e.isIntersecting ? tl.play() : tl.pause());
      io.observe(root);
    }, root);
    return () => { io && io.disconnect(); ctx.revert() };
  }, []);

  const Field = ({ label, cls }) => <div><p className="text-[9px] font-semibold text-mute mb-1">{label}</p><div className="h-8 rounded-lg border border-line px-2.5 flex items-center text-[11px] font-bold bg-card/60"><span className={cls} /></div></div>;
  const Row = ({ n, sub, amt, pill, cls = '' }) => <div className={`relative flex items-center gap-3 px-1 h-10 border-t border-line/60 ${cls}`}><div className="min-w-0 flex-1"><p className="text-[11px] font-bold leading-tight">{n}</p><p className="text-[9px] text-mute">{sub}</p></div><b className="text-[11px]">{amt}</b>{pill}</div>;
  const pillCls = 'rounded-full px-2 py-0.5 text-[9px] font-bold';

  return <div ref={wrap} className="relative w-full" style={{ height: PL.h * sc }} role="img"
    aria-label="Demo of a Creditfly payment link: the business creates a link for 2,450 rupees in the dashboard and sends it on WhatsApp. The customer taps the link, pays with UPI and sees Payment Successful. The dashboard then marks the link as paid and today's collections increase.">
    <div aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[70%] rounded-full bg-brand/20 blur-3xl pointer-events-none" />
    <div ref={scene} aria-hidden="true" className="absolute left-0 top-0 origin-top-left pointer-events-none select-none" style={{ width: PL.w, height: PL.h, transform: `scale(${sc})` }}>

      {/* ── dashboard window ── */}
      <div className="absolute left-0 top-0 w-[470px] h-[456px] rounded-2xl bg-card border border-line shadow-2xl shadow-black/20 overflow-hidden text-ink text-left">
        <div className="flex items-center gap-3 h-10 px-4 border-b border-line/70 text-[10px]">
          <span className="flex gap-1.5"><i className="w-2.5 h-2.5 rounded-full bg-red-400/80" /><i className="w-2.5 h-2.5 rounded-full bg-amber-400/80" /><i className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" /></span>
          <span className="text-mute">Payments / <b className="text-ink">Payment links</b></span>
          <span className="ml-auto flex items-center gap-2 text-mute">Nova Mart<span className="w-6 h-6 rounded-full grad grid place-items-center text-white text-[8px] font-bold">NM</span></span>
        </div>
        <div className="flex">
          <nav className="w-12 shrink-0 border-r border-line/70 py-3 flex flex-col items-center gap-2.5 text-mute">
            {[Home, Link2, Receipt, BarChart3, Settings].map((I, i) => <span key={i} className={`w-8 h-8 rounded-lg grid place-items-center ${i === 1 ? 'bg-brand/15 text-brand' : ''}`}><I size={16} strokeWidth={1.8} /></span>)}
          </nav>
          <div className="flex-1 min-w-0 p-3.5 grid gap-2.5 content-start">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-line/70 px-3 py-2"><p className="text-[9px] text-mute">Collected today</p><p className="pl-collected text-lg font-extrabold leading-tight">₹48,250</p></div>
              <div className="rounded-xl border border-line/70 px-3 py-2"><p className="text-[9px] text-mute">Links paid</p><p className="text-lg font-extrabold leading-tight"><span className="pl-paidn">12</span><span className="text-[10px] text-mute font-semibold"> of 16</span></p></div>
            </div>
            <div className="rounded-xl border border-line/70 p-3">
              <div className="flex justify-between text-[10px]"><b>New payment link</b><span className="text-mute">Expires in 7 days</span></div>
              <div className="grid grid-cols-2 gap-2 mt-2"><Field label="Amount" cls="pl-t-amount" /><Field label="Purpose" cls="pl-t-purpose" /><Field label="Customer" cls="pl-t-name" /><Field label="Phone" cls="pl-t-phone" /></div>
              <div className="relative h-8 mt-2.5">
                <span className="pl-create absolute left-0 top-0 h-8 px-4 rounded-full grad text-white text-[11px] font-extrabold grid place-items-center">Create link</span>
                <div className="pl-shared absolute inset-0 flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 min-w-0 rounded-lg bg-brand/10 text-brand px-2.5 h-8 text-[10px] font-bold"><Link2 size={12} /><span className="truncate">creditfly.loan/pay/NM2450</span></span>
                  <span className="pl-send h-8 px-3.5 rounded-full grad text-white text-[11px] font-extrabold flex items-center gap-1.5"><Send size={11} />Send</span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] mb-1"><b>Recent links</b><span className="text-mute">Today</span></div>
              <div>
                <div className="pl-newrow overflow-hidden"><Row n="Priya Nair" sub="#1187 · just now" amt="₹2,450.00" cls="!border-t-0" pill={<span className="relative w-14 h-5 shrink-0">
                  <span className={`pl-created absolute inset-0 grid place-items-center bg-slate-500/15 text-mute ${pillCls}`}>Created</span>
                  <span className={`pl-sent absolute inset-0 grid place-items-center bg-amber-400/20 text-amber-600 ${pillCls}`}>Sent</span>
                  <span className={`pl-paid absolute inset-0 grid place-items-center bg-emerald-500/20 text-emerald-600 ${pillCls}`}>Paid</span></span>} /></div>
                <Row n="Rahul Verma" sub="#1186 · 11:52 am" amt="₹860.00" pill={<span className={`w-14 text-center bg-emerald-500/20 text-emerald-600 ${pillCls}`}>Paid</span>} />
                <Row n="Neha Gupta" sub="#1185 · 10:15 am" amt="₹1,200.00" pill={<span className={`w-14 text-center bg-amber-400/20 text-amber-600 ${pillCls}`}>Pending</span>} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── payment received toast ── */}
      <div className="pl-toast absolute left-[150px] top-[50px] z-30 flex items-center gap-2 rounded-xl bg-card border border-line shadow-xl px-3 py-2 text-ink text-left">
        <span className="w-6 h-6 rounded-full bg-emerald-500 grid place-items-center text-white"><Check size={13} strokeWidth={3} /></span>
        <span><b className="block text-[11px] leading-tight">₹2,450.00 received</b><span className="text-[9px] text-mute">Priya Nair · UPI</span></span>
      </div>

      {/* ── phone ── */}
      <div className="absolute right-0 top-[90px] z-20 w-[200px] h-[400px] rounded-[36px] bg-slate-900 p-[6px] shadow-2xl shadow-black/30">
        <div className="relative h-full rounded-[30px] bg-white text-slate-900 overflow-hidden text-left">
          <span className="absolute top-1.5 left-1/2 -translate-x-1/2 w-14 h-3.5 rounded-full bg-slate-900 z-30" />
          <div className="absolute top-0 inset-x-0 h-7 px-5 flex items-center justify-between text-[9px] font-semibold bg-white z-20"><span>12:40</span><span>5G</span></div>

          {/* WhatsApp-style chat */}
          <div className="pl-v pl-v-chat absolute inset-0 pt-7 bg-[#efeae2] flex flex-col">
            <div className="flex items-center gap-2 px-3 py-2 bg-emerald-700 text-white"><span className="w-7 h-7 rounded-full bg-white/25 grid place-items-center text-[9px] font-bold">NM</span><span className="leading-tight"><b className="block text-[11px]">Nova Mart</b><span className="text-[9px] opacity-80">online</span></span></div>
            <div className="relative flex-1 px-2.5 pb-3 flex flex-col justify-end gap-1.5 text-[10.5px]">
              <span className="self-start rounded-lg bg-white px-2.5 py-1.5 shadow-sm max-w-[85%]">Hello Priya, thanks for shopping with Nova Mart!</span>
              <span className="self-end rounded-lg bg-[#8BEFC7] px-2.5 py-1.5 shadow-sm">Hi! Is my order ready?</span>
              <span className="self-start rounded-lg bg-white px-2.5 py-1.5 shadow-sm max-w-[85%]">Yes, it is packed.</span>
              <span className="self-end rounded-lg bg-[#8BEFC7] px-2.5 py-1.5 shadow-sm">Great, how do I pay?</span>
              <div className="pl-linkmsg self-start max-w-[94%] rounded-lg bg-white p-1.5 shadow-sm">
                <p className="px-1 pb-1">Payment link for Order 1187</p>
                <div className="pl-linkcard rounded-md bg-emerald-50 border border-emerald-100 p-2"><p className="flex items-center gap-1 text-[9px] font-semibold text-emerald-700"><Link2 size={11} />creditfly.loan/pay/NM2450</p><p className="mt-1 text-[12px] font-extrabold text-emerald-700">Pay ₹2,450.00</p></div>
              </div>
              <span className="pl-typing absolute left-2.5 bottom-3 rounded-lg bg-white px-3 py-2 shadow-sm flex gap-1"><i className="w-1.5 h-1.5 rounded-full bg-slate-400" /><i className="w-1.5 h-1.5 rounded-full bg-slate-400" /><i className="w-1.5 h-1.5 rounded-full bg-slate-400" /></span>
            </div>
          </div>

          {/* checkout */}
          <div className="pl-v pl-v-co absolute inset-0 pt-7 bg-white flex flex-col">
            <div className="grad text-white px-4 py-3 text-center"><p className="text-[10px] opacity-80">Nova Mart</p><p className="text-xl font-extrabold leading-tight">₹2,450.00</p><p className="text-[10px] opacity-80">Order 1187</p></div>
            <div className="flex gap-1.5 px-3 pt-3 text-[10px] font-bold"><span className="rounded-full bg-emerald-600 text-white px-2.5 py-1">UPI</span><span className="rounded-full border border-slate-200 text-slate-500 px-2.5 py-1">Card</span><span className="rounded-full border border-slate-200 text-slate-500 px-2.5 py-1">Net banking</span></div>
            <div className="grid grid-cols-2 gap-2 px-3 pt-3">{['Google Pay', 'PhonePe', 'Paytm', 'BHIM'].map(n => <span key={n} className="relative rounded-lg border border-slate-200 py-2.5 text-center text-[10px] font-semibold">{n}{n === 'PhonePe' && <span className="pl-ring absolute -inset-px rounded-lg ring-2 ring-emerald-500" />}</span>)}</div>
            <span className="pl-pay mt-auto mb-4 mx-3 rounded-full grad text-white text-center py-2.5 text-xs font-extrabold">Pay ₹2,450</span>
          </div>

          {/* approve in UPI app */}
          <div className="pl-v pl-v-ap absolute inset-0 pt-7 bg-white flex flex-col items-center justify-center gap-2 px-6 text-center">
            <b className="text-xs">Approve in your UPI app</b><span className="text-[10px] text-slate-500">Enter your UPI PIN to pay ₹2,450.00</span>
            <span className="mt-2 flex gap-2.5">{[0, 1, 2, 3].map(i => <i key={i} className="pl-dot w-3 h-3 rounded-full bg-slate-800" />)}</span>
          </div>

          {/* processing */}
          <div className="pl-v pl-v-pr absolute inset-0 pt-7 bg-white flex flex-col items-center justify-center gap-3">
            <span className="pl-spin w-9 h-9 rounded-full border-[3px] border-emerald-200 border-t-emerald-600" /><b className="text-xs">Processing…</b>
          </div>

          {/* success */}
          <div className="pl-v pl-v-ok absolute inset-0 pt-7 bg-white flex flex-col items-center justify-center gap-1.5 px-5 text-center">
            <svg viewBox="0 0 48 48" className="w-14 h-14" fill="none" stroke="#008E5E" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle className="pl-tc" cx="24" cy="24" r="22" strokeDasharray="140" /><path className="pl-tp" d="m15 24.5 6.5 6.5L33.5 18" strokeDasharray="30" /></svg>
            <b className="text-xs">Payment Successful</b><span className="text-lg font-extrabold">₹2,450.00</span>
            <div className="mt-1 w-full grid grid-cols-2 gap-y-1 text-[9px] text-slate-500 text-left border-t border-slate-100 pt-2"><span>Paid to</span><span className="text-slate-900 font-semibold text-right">Nova Mart</span><span>Reference</span><span className="text-slate-900 font-semibold text-right">CF1187872</span></div>
            <span className="mt-2 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold px-3 py-1.5">Download receipt</span>
          </div>
        </div>
      </div>
    </div>
  </div>
}

export function PaymentLinksHero() {
  const { open } = useContact(); const pay = SERVICES[1];
  return <section style={INTER_STYLE} className={`relative isolate overflow-hidden pt-28 md:pt-36 pb-8 md:pb-12 ${SECTION_TYPOGRAPHY}`}>
    <div aria-hidden="true" className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-mint/25 blur-3xl pointer-events-none" />
    <div aria-hidden="true" className="absolute top-40 -right-24 w-[380px] h-[380px] rounded-full bg-brand/15 blur-3xl pointer-events-none" />
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[.9fr_1.1fr] gap-12 lg:gap-8 items-center">
      <div>
        <span className="chip"><Link2 size={13} />Payment Links</span>
        <h1 className="mt-4 text-4xl sm:text-5xl xl:text-[56px] font-extrabold tracking-tight leading-[1.08]">Collect Payments with <span className="grad-text">One Simple Link</span></h1>
        <p className="mt-4 text-mute text-base md:text-lg max-w-lg leading-relaxed">Create a payment link in seconds and share it on WhatsApp or SMS. Customers pay by UPI, card or net banking, with no website or app needed.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link to={soon(pay.slug)} className="btn-p site-button !py-3.5 !px-8">Get Started <ButtonArrow /></Link>
          <button onClick={open} className="site-button inline-flex items-center gap-1 font-extrabold text-brand">Contact Sales <ButtonArrow /></button>
        </div>
        <ul className="mt-10 grid sm:grid-cols-2 gap-x-6 gap-y-3 max-w-md text-sm font-semibold">{['Links in seconds', 'Share on WhatsApp or SMS', 'Live payment tracking', 'UPI, card and net banking'].map(t => <li key={t} className="flex items-center gap-2.5"><span className="w-5 h-5 shrink-0 rounded-full grad grid place-items-center text-white"><Check size={12} strokeWidth={3} /></span>{t}</li>)}</ul>
      </div>
      <PaymentLinkDemo />
    </div>
  </section>
}
// ───────────── END PAYMENT LINKS HERO ─────────────

export function Trusted() {
  const L = [...TRUSTED, ...TRUSTED]; return <section style={INTER_STYLE} className={`py-6 md:py-12 border-y border-line/70 bg-card/30 ${SECTION_TYPOGRAPHY}`} aria-label="Trusted businesses">
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"><div className="marquee gap-10 md:gap-16 pr-10 md:pr-16">{L.map(([n, I], i) => <span key={i} aria-hidden={i >= TRUSTED.length} className="flex items-center gap-2 text-lg md:text-xl font-extrabold text-mute/70 grayscale hover:grayscale-0 hover:text-brand transition-colors duration-300 cursor-default"><I size={22} />{n}</span>)}</div></div></section>
}

// ───────────── FAST PLATFORM v2 (heading + Start Now, 4 transparent cards, neeche aapki images) ─────────────
// Koi naya import nahi chahiye: HandCoins, CreditCard, Users, ShieldCheck, useContact, ButtonArrow
// aapki file me pehle se imported hain.
//
// IMAGES: har card ke `img` me apni image ka path likho.
//   Option 1: public folder:   img: '/fast/approvals.webp'
//   Option 2: src/assets:      import a1 from '../assets/approvals.webp';  ... img: a1
// Best size: 800 x 500 px (16:10 landscape). Image card ke neeche poori chaudai me aati hai.
// Image jab tak nahi lagi, saaf dotted placeholder dikhta hai.

const FP = [
  { t: 'Individuals', d: 'Need money for a personal goal or urgent expense? Apply online with simple documents and clear loan terms.', I: User, chip: 'Approved in minutes', img: '/fast/individuals.jpg' },
  { t: 'Businesses', d: 'Looking to grow your business? Get a business loan and manage payroll, billing, accounting and GST with ready-to-use software.', I: Building2, chip: 'UPI · Card · QR', img: '/fast/business.jpg' },
  { t: 'Merchants and Retailers', d: ' Want to get paid faster? Accept customer payments online, in your store, or through a simple payment link.', I: ShoppingBag, chip: 'Paid on time', img: '/fast/merchant-and-retailors.jpg' },
  { t: 'Developers', d: 'Building a product? Add payments and payouts to your app or website with simple, well-documented integrations.', I: Code2, chip: 'Bank-grade security', img: '/fast/developers.jpg' },
];

export function FastPlatform() {
  const { open } = useContact();
  return <section style={INTER_STYLE} className={`relative px-4 sm:px-6 py-6 md:py-12 ${SECTION_TYPOGRAPHY}`} aria-labelledby="fast-title">
    <div className="max-w-7xl mx-auto">

      {/* heading + Start Now */}
      <div data-r className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div className="max-w-2xl">
          {/* <span className="inline-flex items-center gap-2 text-xs font-bold text-brand"><span className="w-6 h-px bg-brand" />Why teams choose Creditfly</span> */}
          <h2 id="fast-title" className="mt-3 text-2xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">Who Creditfly is <span className="grad-text">Built For</span></h2>
          <p className="mt-3 md:mt-4 max-w-xl text-sm md:text-lg font-normal leading-relaxed text-mute">Whether you're borrowing, selling, or building, Creditfly has solutions made for you.</p>
        </div>
        {/* <button onClick={open} className="btn-p site-button shrink-0 self-start md:self-auto !rounded-full !px-8 !py-3.5">Start Now<ButtonArrow /></button> */}
      </div>

      {/* 4 transparent cards: upar text, neeche image */}
      <div data-stagger className="mt-8 md:mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {FP.map(({ t, d, I, chip, img }, i) => <article key={t}
          className="group flex flex-col overflow-hidden rounded-md border border-line/70 bg-transparent transition-all duration-500 hover:-translate-y-1.5 hover:border-brand/50 hover:shadow-[0_24px_50px_-24px_rgba(0,142,94,.45)]">

          {/* text */}
          <div className="px-5 md:px-6 pt-8 md:pt-6 pb-6 flex-1">
            <div className="flex items-center justify-between">
              <I size={24} strokeWidth={1.7} className="text-brand transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6" />
              <span aria-hidden="true" className="text-xs font-extrabold tabular-nums text-mute/60">
                {/* {String(i + 1).padStart(2, '0')} */}
              </span>
            </div>
            <h3 className="mt-4 text-xl md:text-[22px] font-semibold tracking-tight leading-tight">{t}</h3>
            <p className="mt-2.5 text-sm leading-relaxed text-mute">{d}</p>
          </div>

          {/* image: neeche poori chaudai me, hover par halka zoom */}
          <div className="relative aspect-[16/10] overflow-hidden border-t border-line/60">
            {img
              ? <img src={img} alt={t} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
              : <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-brand/[.05]" style={{ backgroundImage: 'radial-gradient(rgba(0,142,94,.28) 1px, transparent 1.5px)', backgroundSize: '18px 18px' }}>
                <I size={44} strokeWidth={1.2} className="text-brand/40" />
              </div>}
            {/* neeche halka gradient taaki chip saaf dikhe */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/45 to-transparent" />
            <span className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md text-slate-900 text-[11px] md:text-[11px] font-bold px-3 py-1.5 shadow-lg shadow-black/10">
              <span className="w-1.5 h-1.5 rounded-full bg-brand" />{chip}
            </span>
          </div>
        </article>)}
      </div>
    </div>
  </section>
}


// ───────────── DIVISIONS (mobile/tablet = boxless timeline, desktop = spine) ─────────────
// ───────────── DIVISIONS v4: right side me koi box nahi, sirf gauge + orbit rings + floating numbers ─────────────
// Koi naya import nahi chahiye (useState, Link, ArrowRight, Check, DemoTag, calm aapki file me pehle se hain)

const DV_MS = 7;      // ek division kitne second dikhe (auto change)
const DV_C = 565.5;   // gauge circle ki length (2 * pi * 90)

// har division ka demo data: gauge kitna bhare (p), beech ka number, aur 3 chhote numbers
const DV_DATA = [
  { top: 'Pre-approved loan', big: '₹5,00,000', p: .62, s: [['₹44,600', 'Monthly EMI'], ['24 hrs', 'Disbursal'], ['12 months', 'Tenure']] },
  { top: 'Collected today', big: '₹48,250', p: .987, s: [['98.7%', 'Success rate'], ['UPI · Card · QR', 'Accepted modes'], ['128', 'Payments today']] },
  { top: 'November payroll', big: '₹86.5L', p: .85, s: [['248', 'Employees'], ['212', 'Salaries paid'], ['On time', 'Every payday']] },
];
// 3 chhote numbers ki jagah (desktop pe): upar-left, upar-right, neeche-left
const DV_POS = ['md:top-[5%] md:left-0 md:text-left', 'md:top-[24%] md:right-0 md:text-right', 'md:bottom-[7%] md:left-[3%] md:text-left'];

// ───────────── DIVISIONS v8 ─────────────
// - Nav poore section me saath chalta hai: scroll karte hi line agle division tak bharti hai, har ek par jaati hai
//   (desktop: left sticky nav | mobile: upar sticky strip)
// - Font sizes mobile + desktop dono ke liye alag set kiye hain
// Koi naya import nahi chahiye (useEffect, useRef, useState, Link, ArrowRight, Sparkles, Activity, ShieldCheck)

// har division ke mockup ka demo data (naam se match hota hai, isliye SERVICES me kitne bhi items ho chalega)
const DV_MOCKS = {
  all: { title: 'Creditfly platform', a: ['Total activity', '₹4.82Cr'], b: ['Active divisions', '3'], up: '+18.4% this month', spark: [22, 20, 18, 14, 15, 9, 7, 3], phone: 'Overview', pl: [['Loans', '₹2.4Cr'], ['Payments', '₹1.9Cr'], ['Payroll', '₹86.5L']], cta: 'Open dashboard' },
  loan: { title: 'Loan management', a: ['Active loans', '₹5,00,000'], b: ['Approval time', '2m 14s'], up: '+18% vs last month', spark: [22, 18, 24, 12, 16, 8, 10, 4], phone: 'Loan offer', pl: [['Amount', '₹5,00,000'], ['Monthly EMI', '₹44,600'], ['Tenure', '12 months']], cta: 'Get funds' },
  pay: { title: 'Payments', a: ['Collected today', '₹48,250'], b: ['Success rate', '98.7%'], up: '+4.2% vs last week', spark: [20, 22, 14, 18, 10, 12, 6, 5], phone: 'Pay ₹2,450', pl: [['UPI', 'PhonePe'], ['Card', 'Visa ••42'], ['QR', 'Scan to pay']], cta: 'Pay now' },
  roll: { title: 'Payroll', a: ['November payroll', '₹86.5L'], b: ['Salaries paid', '212 / 248'], up: '+9% on-time rate', spark: [24, 20, 21, 15, 17, 9, 11, 5], phone: 'Payslip', pl: [['Basic', '₹62,000'], ['Allowances', '₹8,500'], ['Net pay', '₹66,300']], cta: 'Download' },
};
const dvMock = s => { const n = (s.name + ' ' + (s.key || '')).toLowerCase(); return n.includes('payroll') ? DV_MOCKS.roll : n.includes('payment') ? DV_MOCKS.pay : n.includes('loan') ? DV_MOCKS.loan : DV_MOCKS.all };
const DV_ICONS = [Sparkles, Activity, ShieldCheck]; // 3 points ke icons

// upar-left ki halki line-art
function DvArt() {
  return <svg aria-hidden="true" viewBox="0 0 520 440" fill="none" className="pointer-events-none absolute -top-12 -left-24 md:-left-16 w-[260px] md:w-[340px] text-brand opacity-[.22]">
    <g stroke="currentColor" strokeWidth="1">
      <rect x="150" y="30" width="230" height="110" rx="20" transform="skewX(-38) translate(40 0)" vectorEffect="non-scaling-stroke" />
      <rect x="110" y="150" width="230" height="110" rx="20" transform="skewX(-38) translate(40 0)" vectorEffect="non-scaling-stroke" />
      <circle cx="250" cy="200" r="56" vectorEffect="non-scaling-stroke" />
    </g>
    <path d="M388 318h-14v-1h14v-14h1v14h14v1h-14v14h-1z" fill="currentColor" />
  </svg>;
}

// dashboard window + phone (neeche se fade hote hue)
function DvMock({ m, s }) {
  const pts = m.spark.map((y, i) => `${(i / (m.spark.length - 1)) * 100},${y + 3}`).join(' ');
  return <div aria-hidden="true" className="relative mt-5 md:mt-8 h-[230px] sm:h-[270px] md:h-[320px] overflow-hidden"
    style={{ WebkitMaskImage: 'linear-gradient(#000 60%, transparent)', maskImage: 'linear-gradient(#000 60%, transparent)' }}>

    <div className="absolute top-2 right-0 md:right-3 left-[12%] md:left-[22%] rounded-t-xl bg-white text-slate-900 border border-slate-200 shadow-xl shadow-brand/10">
      <div className="pl-[40%] md:pl-[34%] pr-3 md:pr-6 pt-3 md:pt-5 pb-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[13px] md:text-lg font-bold tracking-tight leading-tight">{m.title}</p>
          <span className="hidden md:flex gap-2 text-[10px] font-semibold"><span className="rounded-full border border-slate-200 px-2.5 py-1">Export</span><span className={`rounded-full text-white px-2.5 py-1 bg-gradient-to-br ${s.g}`}>Add new</span></span>
        </div>
        <div className="mt-2.5 md:mt-4 grid md:grid-cols-2 gap-3 md:gap-6">
          <div>
            <p className="text-[10px] md:text-xs text-slate-500">{m.a[0]}</p>
            <p className="text-lg md:text-3xl font-extrabold tracking-tight leading-tight">{m.a[1]}</p>
            <p className="mt-1 text-[10px] md:text-[11px] font-bold text-emerald-600">{m.up}</p>
          </div>
          <div className="hidden md:block">
            <p className="text-xs text-slate-500">{m.b[0]}</p>
            <p className="text-3xl font-extrabold tracking-tight leading-tight">{m.b[1]}</p>
            <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="mt-2 w-full h-8"><polyline points={pts} fill="none" stroke="#008E5E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>
          </div>
        </div>
        <div className="mt-4 h-2 rounded-full bg-slate-100 w-3/4" /><div className="mt-2 h-2 rounded-full bg-slate-100 w-1/2" />
      </div>
    </div>

    <div className="absolute left-2 md:left-12 top-7 md:top-12 w-[40%] md:w-[28%] max-w-[240px] rounded-t-[26px] border-[5px] border-b-0 border-slate-900 bg-white text-slate-900 shadow-2xl shadow-black/20 px-3 md:px-4 pt-4 pb-10">
      <span className="absolute top-1.5 left-1/2 -translate-x-1/2 w-10 h-2 rounded-full bg-slate-900" />
      <p className="mt-2 text-[11px] md:text-sm font-extrabold">{m.phone}</p>
      <div className="mt-2 divide-y divide-slate-100">{m.pl.map(([k, v]) => <div key={k} className="flex items-center justify-between gap-2 py-1.5 md:py-2 text-[10px] md:text-xs"><span className="text-slate-500">{k}</span><b>{v}</b></div>)}</div>
      <span className={`mt-3 block rounded-full text-white text-center text-[10px] md:text-xs font-extrabold py-1.5 md:py-2 bg-gradient-to-br ${s.g}`}>{m.cta}</span>
    </div>
  </div>;
}

// ───────────── DIVISIONS (loans): ek side content, ek side image, har card me side alternate hoti hai ─────────────
// Data neeche LOANS me hai (chaho to data.js me le jao). Text badalna ho to yahin badlo.
// APNI IMAGE LAGANE KA TARIKA (2 me se koi ek):
//  1) public/divisions/ me image rakho aur LOAN_IMG me path likho: 'personal-loan': '/divisions/personal-loan.webp'
//  2) src/assets me rakho, upar import karo (import personal from '../assets/personal.webp') aur LOAN_IMG me wahi naam do
// Best size: landscape ~900x760 (webp/jpg). Image poore area me fit hoti hai (crop hoti hai, stretch nahi).
// Crop ka focus badalna ho (jaise chehra upar hai) to LOAN_POS me position likho: 'personal-loan': 'top'.
// Jis loan ki image nahi hogi, uske liye animated steps dikhte hain (steps neeche har loan me `steps` me likhe hain).

const LOANS_TITLE = <>Credit That Fits <span className="grad-text">Your Next Move</span></>;
const LOANS_SUB = 'From personal expenses to business expansion, choose the loan built for your goal.';

const LOANS = [
  {
    key: 'personal-loan', slug: 'personal-loan', name: 'Personal Loan', short: 'Personal',
    tagline: "Funds for life's priorities",
    body: 'Get a collateral-free loan for medical expenses, travel, weddings, home improvement, or any personal need. Apply online, upload documents digitally, and track your application in real time.',
    points: ['Digital application', 'Flexible repayment', 'Transparent charges'],
    cta: 'Apply for a Personal Loan',
    result: ['Funds credited', 'Your personal loan is in your account. Use it for what matters.'],
    steps: [['Apply online', 'Fill a short form in minutes'], ['Upload documents', 'Share KYC digitally, no paperwork'], ['Track in real time', 'See every status update live'], ['Get your funds', 'Money lands in your account']],
  },
  {
    key: 'payday-loan', slug: 'payday-loan', name: 'Pay-Day Loan', short: 'Pay-Day',
    tagline: 'A short-term bridge to your next salary',
    body: 'A small-ticket, short-duration loan that covers urgent expenses until your salary arrives. Borrow only what you need and repay on your next pay date.',
    points: ['Quick process', 'Short tenure', 'Minimal documentation'],
    cta: 'Get a Pay-Day Loan',
    result: ['Cash in hand', 'Urgent expenses covered. Repay on your next pay date.'],
    steps: [['Choose your amount', 'Borrow only what you need'], ['Quick check', 'Minimal documentation'], ['Instant disbursal', 'Cash in hand for urgent needs'], ['Repay on pay date', 'Settle on your next salary day']],
  },
  {
    key: 'loan-against-property', slug: 'loan-against-property', name: 'Loan Against Property', short: 'Property',
    tagline: 'Higher value, lower rate',
    body: 'Use your residential or commercial property as security to access a larger loan amount at a competitive interest rate, while you continue to use the property. Suitable for business expansion, education, or large expenses.',
    points: ['High loan amount', 'Longer repayment tenure', 'Competitive rates'],
    cta: 'Check Property Loan Eligibility',
    result: ['Loan disbursed', 'A larger amount at a competitive rate, and your property stays with you.'],
    steps: [['Share property details', 'Residential or commercial'], ['Property valuation', 'Know your eligible amount'], ['Get your offer', 'Large loan at a competitive rate'], ['Receive funds', 'You keep using the property']],
  },
  {
    key: 'business-loans', slug: 'business-loans', name: 'Business Loan', short: 'Business',
    tagline: 'Growth capital for every business size',
    body: 'Funding for MSMEs, small businesses, and large enterprises. Use it for working capital, inventory, equipment, or expansion, with structures designed around your business size and cash flow.',
    points: ['MSME, small, and large business options', 'Flexible ticket sizes', 'Simple documentation'],
    cta: 'Apply for a Business Loan',
    result: ['Growth funded', 'Capital ready for stock, equipment or expansion.'],
    steps: [['Tell us your business', 'MSME, small or large'], ['Pick a structure', 'Built around your cash flow'], ['Simple documentation', 'Submit only what is needed'], ['Fund your growth', 'Working capital, stock or equipment']],
  },
  {
    key: 'two-wheeler-loan', slug: 'two-wheeler-loan', name: 'Two-Wheeler Loan', short: 'Two-Wheeler',
    tagline: 'Finance your ride, not your stress',
    body: 'Offered through our subsidiary, this loan helps you buy a new or used two-wheeler with easy EMIs and a quick approval process.',
    points: ['Easy EMIs', 'Quick approval', 'Minimal paperwork'],
    cta: 'Get a Two-Wheeler Loan',
    result: ['Ready to ride', 'Approved with easy EMIs. Your new ride is waiting.'],
    steps: [['Pick your ride', 'New or used two-wheeler'], ['Choose your EMI', 'Easy monthly payments'], ['Quick approval', 'Minimal paperwork'], ['Ride home', 'Finance your ride, not your stress']],
  },
  {
    key: 'loan-against-mutual-funds', slug: 'loan-against-mutual-funds', name: 'Loan Against Mutual Funds', short: 'Mutual Funds',
    tagline: 'Up to 90% of your investment value',
    body: 'Get instant liquidity without redeeming your mutual funds. Your investments stay invested and continue to grow while you access the funds you need.',
    points: ['Up to 90% loan value', 'No need to sell your investments', 'Fully digital process'],
    cta: 'Borrow Against Mutual Funds',
    result: ['Funds unlocked', 'Liquidity in your account while your investments keep growing.'],
    steps: [['Select your funds', 'Choose mutual funds to pledge'], ['Pledge digitally', 'Fully digital, no selling'], ['Get up to 90%', 'Instant liquidity on their value'], ['Stay invested', 'Your funds keep growing']],
  },
];

// card ki image (slug ke hisaab se). Khaali ho to mock-UI art dikhta hai
const LOAN_IMG = {
  // 'personal-loan': '/divisions/personal-loan.webp',
  // 'payday-loan': '/divisions/payday-loan.webp',
  // 'loan-against-property': '/divisions/loan-against-property.webp',
  // 'business-loans': '/divisions/business-loans.webp',
  // 'two-wheeler-loan': '/divisions/two-wheeler-loan.webp',
  // 'loan-against-mutual-funds': '/divisions/loan-against-mutual-funds.webp',
};
// image ka crop focus (optional): 'center' (default), 'top', 'bottom', 'left', 'right'
const LOAN_POS = {};
// image area ke halke rang (cycle hote hain)
const LOAN_TINT = ['bg-brand/10', 'bg-mint/25', 'bg-brand/[.16]', 'bg-mint/15'];

// ───── animated steps: image ki jagah (jab LOAN_IMG me image na ho) ─────
// Timeline: 4 steps ek ke baad ek highlight hote hain (sirf active step halka card jaisa dikhta hai, baaki khule).
// Aakhir me steps fade hokar us loan ka "complete" screen aata hai: tick + confetti + result (har loan me `result` me likha hai).
// Steps tab shuru hote hain jab scroll karke card aadha dikhne lage (screen se bahar jaane par reset, wapas aane par pehle step se); reduced-motion par seedha complete screen static dikhta hai.
// Speed: STEP_MS (har step) aur HOLD_MS (complete screen kitni der rukhe).
const STEP_MS = 1300;
const HOLD_MS = 3400;

// confetti: tick ke center se bahar ki taraf phootta hai aur fade hokar neeche girta hai (ek baar, jab complete ho)
// har piece: [x, y (px), ghoomna (deg), size (px), rang, delay (ms), gol?]
const CONFETTI = Array.from({ length: 22 }, (_, k) => {
  const ang = (k / 22) * Math.PI * 2 + (k % 3) * .22;
  const dist = 78 + ((k * 37) % 5) * 12; // 78..126px
  return [Math.round(Math.cos(ang) * dist), Math.round(Math.sin(ang) * dist * .8), (k * 53) % 360, 5 + (k % 3) * 2, ['bg-brand', 'bg-mint', 'bg-brand/70', 'bg-mint/80'][k % 4], (k % 5) * 40, k % 2 === 0];
});
const LN_CSS = `
@keyframes lnConf{0%{transform:translate(0,0) rotate(0) scale(.3);opacity:0}12%{opacity:1}65%{opacity:1}100%{transform:translate(var(--x),calc(var(--y) + 26px)) rotate(var(--r)) scale(1);opacity:0}}
@keyframes lnRing{0%{transform:scale(1);opacity:.5}100%{transform:scale(1.9);opacity:0}}
.ln-conf{animation:lnConf 1500ms cubic-bezier(.22,1,.36,1) both}
.ln-ring{animation:lnRing 900ms ease-out 250ms both}
@media (prefers-reduced-motion:reduce){.ln-conf,.ln-ring{display:none}}`;

function LoanSteps({ steps, result, name, n }) {
  const box = useRef(null);
  const total = steps.length;
  const [a, setA] = useState(() => (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? total : -1));
  const [vis, setVis] = useState(false);
  const still = useRef(a === total); // reduced-motion: animation band

  useEffect(() => {
    const el = box.current; if (!el) return;
    if (!('IntersectionObserver' in window)) { setVis(true); return; }
    // card ka aadha hissa dikhe tab shuru; poora bahar nikle tab reset (wapas aane par pehle step se)
    const io = new IntersectionObserver(([e]) => { if (e.intersectionRatio >= .5) setVis(true); else if (!e.isIntersecting) setVis(false) }, { threshold: [0, .5] });
    io.observe(el); return () => io.disconnect();
  }, []);

  // a = -1: abhi shuru nahi hua | a = 0..total-1: us step par kaam chal raha hai | a = total: complete screen (thodi der ruk kar wapas shuru)
  // dikhne par thodi der (350ms) baad pehla step shuru hota hai; screen se bahar jaane par wapas -1
  useEffect(() => {
    if (still.current) return;
    if (!vis) { setA(-1); return; }
    const t = setTimeout(() => setA(0), 350);
    return () => clearTimeout(t);
  }, [vis]);
  useEffect(() => {
    if (!vis || still.current || a < 0) return;
    const t = setTimeout(() => setA(x => (x >= total ? 0 : x + 1)), a >= total ? HOLD_MS : STEP_MS);
    return () => clearTimeout(t);
  }, [vis, a, total]);

  const done = a >= total;
  const ease = 'ease-[cubic-bezier(.22,1,.36,1)]';
  return <div ref={box} className="relative md:absolute md:inset-0 flex flex-col justify-center overflow-hidden px-6 sm:px-10 md:px-12 py-6 md:py-4">
    <style>{LN_CSS}</style>
    {/* halka dot-pattern + glow + bada number (bas background) */}
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 text-brand/30 opacity-70" style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1.3px)', backgroundSize: '20px 20px', WebkitMaskImage: 'radial-gradient(ellipse at 75% 15%, #000, transparent 70%)', maskImage: 'radial-gradient(ellipse at 75% 15%, #000, transparent 70%)' }} />
    <span aria-hidden="true" className="pointer-events-none absolute -top-12 -left-12 h-52 w-52 rounded-full bg-white/40 blur-3xl dark:bg-white/5" />
    <span aria-hidden="true" className="pointer-events-none absolute right-5 top-1 select-none text-[88px] md:text-[120px] font-extrabold leading-none tracking-tighter text-brand/10">{n}</span>

    {/* dono layer ek hi jagah par: steps fade out, complete screen fade in */}
    <div className="relative grid [&>*]:col-start-1 [&>*]:row-start-1">

      {/* layer 1: steps timeline */}
      <div aria-hidden={done} className={`transition-all duration-500 ${ease} motion-reduce:transition-none ${done ? 'pointer-events-none scale-95 opacity-0 blur-[2px]' : 'scale-100 opacity-100'}`}>
        <div className="flex items-center justify-between gap-3">
          <b className="truncate text-[11px] font-extrabold uppercase tracking-[.16em] text-mute">{name}</b>
          <span className="shrink-0 text-[11px] font-bold tabular-nums text-brand dark:text-mint">{Math.min(Math.max(a, 0) + 1, total)} / {total}</span>
        </div>
        <ol className="mt-3" aria-label={`${name}: steps`}>
          {steps.map(([t, d], k) => {
            const st = k < a ? 'done' : k === a ? 'on' : 'wait';
            return <li key={t} aria-current={st === 'on' ? 'step' : undefined}
              className="relative -mx-3 flex items-start gap-3 px-3 py-2">
              {k < total - 1 && <span aria-hidden="true" className="absolute left-[27px] top-[40px] bottom-[-8px] z-[1] w-0.5 overflow-hidden rounded bg-line">
                <span className="block w-full bg-brand" style={{ height: st === 'wait' ? '0%' : '100%', transition: st === 'on' ? `height ${STEP_MS}ms linear` : 'none' }} />
              </span>}
              <span className={`relative z-[2] grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs font-extrabold transition-all duration-500 ${st === 'done' ? 'bg-brand text-white' : st === 'on' ? 'scale-110 border-2 border-brand bg-card text-brand shadow-[0_0_0_5px_rgba(0,142,94,.15)] dark:text-mint' : 'border-2 border-line bg-card text-mute'}`}>
                {st === 'done'
                  ? <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  : k + 1}
              </span>
              <div className={`min-w-0 pt-0.5 transition-opacity duration-500 ${st === 'wait' ? 'opacity-55' : 'opacity-100'}`}>
                <b className="block text-[14px] leading-tight text-ink">{t}</b>
                <span className="mt-0.5 block text-[12px] leading-snug text-mute">{d}</span>
              </div>
            </li>;
          })}
        </ol>
      </div>

      {/* layer 2: complete screen (tick + confetti + us loan ka result) */}
      <div aria-hidden={!done} role="status" className={`flex flex-col items-center justify-center text-center transition-opacity duration-500 ${done ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        <div className="relative h-[76px] w-[76px]">
          {done && <span aria-hidden="true" className="ln-ring absolute inset-0 rounded-full bg-brand/30" />}
          <span aria-hidden="true" className={`absolute -inset-3 rounded-full border border-brand/25 transition-all duration-700 ${ease} motion-reduce:transition-none ${done ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`} />
          <span className={`relative grid h-full w-full place-items-center rounded-full bg-gradient-to-br from-brand to-mint text-white shadow-lg shadow-brand/30 transition-transform duration-500 ${ease} motion-reduce:transition-none ${done ? 'scale-100' : 'scale-50'}`}>
            <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12.5l4.5 4.5L19 7.5" pathLength="1" style={{ strokeDasharray: 1, strokeDashoffset: done ? 0 : 1, transition: 'stroke-dashoffset 600ms ease-out 250ms' }} />
            </svg>
          </span>
          {done && CONFETTI.map(([x, y, r, sz, c, dl, round], k) => <span key={k} aria-hidden="true"
            className={`ln-conf absolute left-1/2 top-1/2 ${c} ${round ? 'rounded-full' : 'rounded-[2px]'}`}
            style={{ width: sz, height: sz, marginLeft: -sz / 2, marginTop: -sz / 2, '--x': `${x}px`, '--y': `${y}px`, '--r': `${r}deg`, animationDelay: `${dl}ms` }} />)}
        </div>

        <h4 className={`mt-5 text-xl md:text-2xl font-extrabold tracking-tight text-ink transition-all duration-500 delay-300 motion-reduce:transition-none ${done ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>{result[0]}</h4>
        <p className={`mt-1.5 max-w-[260px] text-[13px] leading-snug text-mute transition-all duration-500 delay-[400ms] motion-reduce:transition-none ${done ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>{result[1]}</p>
        <span className={`mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-3 py-1 text-[11px] font-bold text-brand transition-all duration-500 delay-500 motion-reduce:transition-none dark:text-mint ${done ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brand" />All {total} steps complete
        </span>
      </div>
    </div>
  </div>;
}

// image side: real image ho to wahi, warna animated steps
function LoanArt({ n, name, steps, result, img, pos }) {
  if (img) return <>
    <img src={img} alt={name} loading="lazy" decoding="async" style={{ objectPosition: pos || 'center' }} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 motion-reduce:transition-none group-hover:scale-105" />
    <span aria-hidden="true" className="absolute left-4 top-4 rounded-md bg-black/45 px-2.5 py-1 text-[11px] font-extrabold tracking-[.16em] text-white backdrop-blur-sm">{n}</span>
  </>;
  return <LoanSteps steps={steps} result={result} name={name} n={n} />;
}

export function Divisions() {
  const [act, setAct] = useState(0);
  const col = useRef(null), vFill = useRef(null), hFill = useRef(null), cards = useRef([]), actRef = useRef(0), strip = useRef(null), tabs = useRef([]);
  const [pos, setPos] = useState([]); // har card ka top (col ke upar se) aur height

  // cards ki jagah naapo (line me dots/labels inhi par rakhe jaate hain)
  useEffect(() => {
    const m = () => { const c = col.current; if (!c) return; const t = c.getBoundingClientRect().top; setPos(cards.current.map(el => el ? { top: el.getBoundingClientRect().top - t, h: el.offsetHeight } : { top: 0, h: 0 })) };
    m(); const ro = new ResizeObserver(m); if (col.current) ro.observe(col.current); window.addEventListener('resize', m);
    return () => { ro.disconnect(); window.removeEventListener('resize', m) };
  }, []);

  // scroll par: kaun sa card active hai + line us tak bharti hai (agle card ki taraf smoothly)
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const els = cards.current.filter(Boolean); if (!els.length || !col.current) return;
      const vh = window.innerHeight, line = vh * .4;
      const tops = els.map(el => el.getBoundingClientRect().top);
      let i = 0; tops.forEach((t, k) => { if (t <= line) i = k });
      const cr = col.current.getBoundingClientRect();
      const total = Math.max(0, Math.min(1, (line - cr.top) / cr.height)); // poore section ke hisaab se
      if (vFill.current) vFill.current.style.transform = `scaleY(${total})`;
      if (hFill.current) hFill.current.style.transform = `scaleX(${total})`;
      // mobile/tablet: section screen par ho to main nav hide (html par dv-focus class), strip top par chipak jaati hai
      const focus = window.innerWidth < 1024 && cr.top < 80 && cr.bottom > 220;
      document.documentElement.classList.toggle('dv-focus', focus);
      if (i !== actRef.current) { actRef.current = i; setAct(i) }
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc) };
    calc();
    window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); document.documentElement.classList.remove('dv-focus') };
  }, []);

  // mobile strip: active tab ko beech me le aao
  useEffect(() => {
    const b = tabs.current[act], st = strip.current; if (!b || !st) return;
    st.scrollTo({ left: b.offsetLeft - st.clientWidth / 2 + b.clientWidth / 2, behavior: 'smooth' });
  }, [act]);

  const go = i => { const el = cards.current[i]; if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: 'smooth' }) };

  // NOTE: overflow-clip (hidden nahi) taaki sticky nav poore section me kaam kare
  return <section id="divisions" style={INTER_STYLE} className={`relative isolate overflow-x-clip py-6 md:py-12 ${SECTION_TYPOGRAPHY}`}>
    {/* mobile/tablet: section par hone par main nav (header) upar hide, strip top:0 par */}
    <style>{`
      .dv-strip{top:68px;transition:top .3s ease}
      @media (max-width:1023px){
        html.dv-focus header{transform:translateY(-100%)!important;transition:transform .3s ease}
        html.dv-focus .dv-strip{top:0}
      }
    `}</style>
    <DvArt />

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6">

      {/* mobile + tablet: upar sticky strip (poore section me saath rehti hai) */}
      <div className="dv-strip lg:hidden sticky z-30 -mx-4 sm:-mx-6 mb-6 bg-card/85 backdrop-blur-xl border-b border-line/60">
        <div ref={strip} className="flex gap-1 overflow-x-auto hide-sb px-4 sm:px-6" role="tablist" aria-label="Loans">
          {LOANS.map((s, i) => <button key={s.key} ref={el => { tabs.current[i] = el }} role="tab" aria-selected={act === i} onClick={() => go(i)}
            className={`shrink-0 whitespace-nowrap px-3 py-3 text-[13px] sm:text-sm transition-colors duration-300 ${act === i ? 'text-ink font-bold' : 'text-mute font-medium'}`}>{s.short}</button>)}
        </div>
        <span aria-hidden="true" className="absolute left-0 right-0 bottom-0 h-[2px] bg-line/60"><span ref={hFill} className="block h-full w-full origin-left bg-brand" style={{ transform: 'scaleX(0)' }} /></span>
      </div>

      <div className="grid lg:grid-cols-[210px_1fr] gap-8 lg:gap-16">

        {/* desktop: left sticky nav (poore section me saath chalta hai) */}
        <aside className="hidden lg:block relative z-10">
          {/* poore section jitni lambi line: scroll ke saath niche tak bharti jaati hai */}
          <span aria-hidden="true" className="absolute left-[4px] top-0 bottom-0 w-px bg-line" />
          <span ref={vFill} aria-hidden="true" className="absolute left-[4px] top-0 bottom-0 w-px origin-top bg-brand" style={{ transform: 'scaleY(0)' }} />
          <p className="absolute top-1 left-6 text-[13px] font-semibold text-brand">Our loans</p>

          {/* har loan ka dot + naam apne card ke saath; card dikhne tak sticky rehta hai */}
          {LOANS.map((s, i) => pos[i] && <div key={s.key} className="absolute left-0 right-0" style={{ top: pos[i].top, height: pos[i].h + 32 }}>
            <button onClick={() => go(i)} aria-current={act === i} className="sticky top-28 flex items-center w-full h-10 pl-6 text-left">
              <span aria-hidden="true" className={`absolute left-0 w-[9px] h-[9px] rounded-full transition-all duration-300 ${act >= i ? 'bg-brand' : 'bg-card border-2 border-line'} ${act === i ? 'scale-125 shadow-[0_0_0_4px_rgba(0,142,94,.2)]' : ''}`} />
              <span className={`text-[15px] leading-tight transition-colors duration-300 ${act === i ? 'text-ink font-semibold' : 'text-mute hover:text-ink'}`}>{s.name}</span>
            </button>
          </div>)}
        </aside>

        {/* right: heading + cards */}
        <div ref={col} className="min-w-0">
          <h2 className="text-2xl leading-tight md:text-5xl font-extrabold tracking-tight max-w-4xl">{LOANS_TITLE}</h2>
          <p className="mt-3 md:mt-4 max-w-3xl text-sm md:text-lg font-normal leading-relaxed text-mute">{LOANS_SUB}</p>
          <div className="h-8 md:h-12" />

          <div className="grid gap-5 md:gap-8">
            {LOANS.map((s, i) => {
              const n = String(i + 1).padStart(2, '0');
              const flip = i % 2 === 1; // odd cards me image left side par
              return <article key={s.key} id={`division-${s.key}`} ref={el => { cards.current[i] = el }}
                className="group grid md:grid-cols-2 overflow-hidden rounded-md border border-brand/25 bg-brand/[.06]">

                {/* image/steps side: mobile par content ke NEECHE; desktop par alternate */}
                <div className={`relative order-2 md:min-h-[300px] overflow-hidden ${LOAN_TINT[i % LOAN_TINT.length]} ${flip ? 'md:order-1' : 'md:order-2'}`}>
                  <LoanArt n={n} name={s.name} steps={s.steps} result={s.result} img={LOAN_IMG[s.slug]} pos={LOAN_POS[s.slug]} />
                </div>

                {/* content side */}
                <div className={`order-1 flex flex-col justify-center p-5 sm:p-6 md:p-8 ${flip ? 'md:order-2' : 'md:order-1'}`}>
                  {/* <span className="text-[11px] font-extrabold uppercase tracking-[.16em] text-brand dark:text-mint">{n}</span> */}
                  <h3 className="mt-2 text-xl sm:text-2xl lg:text-[22px] font-extrabold tracking-tight leading-tight">{s.name}</h3>
                  <p className="mt-1.5 text-[15px] md:text-lg font-semibold leading-snug text-brand dark:text-mint">{s.tagline}</p>
                  <p className="mt-3 text-sm md:text-[15px] leading-relaxed text-mute">{s.body}</p>

                  {/* <ul className="mt-4 flex flex-wrap gap-2">
                    {s.points.map(p => <li key={p} className="inline-flex items-center gap-2 rounded-md border border-line/70 bg-card/80 px-3 py-1.5 text-[12px] md:text-[13px] font-semibold leading-snug">
                      <span aria-hidden="true" className="w-1.5 h-1.5 shrink-0 rounded-full bg-brand" />{p}
                    </li>)}
                  </ul> */}

                  <Link to={soon(s.slug)} className="site-button mt-5 inline-flex w-fit max-w-full items-center gap-1 text-[13px] font-bold text-brand dark:text-mint hover:underline underline-offset-4">{s.cta}<ButtonArrow /></Link>
                </div>
              </article>;
            })}
          </div>
        </div>
      </div>
    </div>
  </section>
}
// ───────────── END DIVISIONS ─────────────
// export function Why() {
//   // bina boxes ke: patli lines se bante rows/columns, hover par upar gradient line bharti hai aur icon gradient ho jata hai
//   return <Section id="why" eyebrow="Why Creditfly" title="Why Choose Creditfly" sub="One ecosystem built around simplicity, speed and trust." className="bg-card/30">
//     <div data-stagger className="grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-12 xl:gap-x-16 border-b border-line/70">
//       {WHY.map(([t, d, I], i) => <div key={t} className="group relative flex items-start gap-4 md:block py-6 md:py-10 border-t border-line/70">
//         <span aria-hidden="true" className="absolute left-0 -top-px h-[2px] w-0 bg-gradient-to-r from-brand to-mint transition-all duration-700 group-hover:w-full" />
//         <div className="flex items-center justify-between md:mb-6 shrink-0">
//           <span className="w-12 h-12 md:w-14 md:h-14 rounded-full grid place-items-center border border-line text-brand transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand group-hover:to-mint group-hover:text-white group-hover:border-transparent group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-brand/30"><I size={22} strokeWidth={1.7} /></span>
//           <span aria-hidden="true" className="hidden md:block text-5xl font-extrabold tabular-nums text-transparent transition-colors duration-300 group-hover:text-brand/10" style={{ WebkitTextStroke: '1.5px rgba(120,135,150,.28)' }}>{String(i + 1).padStart(2, '0')}</span>
//         </div>
//         <div className="min-w-0">
//           <h3 className="text-lg md:text-xl font-extrabold tracking-tight transition-transform duration-300 group-hover:translate-x-1">{t}</h3>
//           <p className="mt-1.5 text-sm md:text-[15px] text-mute leading-relaxed">{d}</p>
//         </div>
//       </div>)}
//     </div>
//   </Section>
// }

// Har tab: k = image ka naam (public/business/<k>.jpg), n = tab, t = card title [normal, green], d = description
const SOL = [
  {
    k: 'retail', n: 'Retail & E-commerce', t: ['Sell anywhere.', 'Get paid faster.'],
    d: 'Accept payments online and in-store, receive quick settlements, and generate bills with ease.'
  },
  {
    k: 'education', n: 'Education', t: ['Fees collected', 'on time.'],
    d: 'Recurring fee collection, payment links, and clear receipts for schools and institutes.'
  },
  {
    k: 'subscriptions', n: 'Subscriptions & Digital Services', t: ['Revenue that', 'renews itself.'],
    d: 'Automated recurring payments for memberships, OTT platforms, and services.'
  },
  {
    k: 'msme', n: 'MSMEs & Enterprises', t: ['Funding and tools to', 'keep operations running.'],
    d: 'Business loans, payouts, and software for payroll, accounting, and GST to support day-to-day needs.'
  },
  {
    k: 'professional', n: 'Professional Services', t: ['Bill clients.', 'Get paid sooner.'],
    d: 'Create invoices, share payment links, and manage GST with dedicated tools.'
  },
];

// background image: public/business/<k>.jpg. Image na ho to halka gradient + hint dikhta hai
function SegBg({ k }) {
  const [bad, setBad] = useState(false);
  return <>
    {/* {!bad && <img src={`/business/${k}.jpg`} alt="" loading="lazy" onError={() => setBad(true)} className="absolute inset-0 w-full h-full object-cover" />} */}
    {!bad && <img src={`/business/${k}.jpg`} alt="" loading="lazy" onError={() => setBad(true)} className="absolute inset-0 w-full h-full object-cover object-[70%_50%] md:object-right" />}
    {bad && <div className="absolute inset-0 bg-gradient-to-br from-brand/15 to-mint/25 grid place-items-center text-center p-4">
      <span className="text-xs text-mute">Add image: public/business/{k}.jpg</span>
    </div>}
  </>;
}

export function BusinessSolutions() {
  const [k, setK] = useState(SOL[0].k); const box = useRef(null); const seg = SOL.find(s => s.k === k); const first = useRef(true); const { open } = useContact();
  useEffect(() => { if (first.current) { first.current = false; return } if (box.current && !calm()) gsap.fromTo(box.current, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .5, ease: 'power3.out', clearProps: 'transform,opacity' }) }, [k]);

  return <section id="business" style={INTER_STYLE} className={`relative py-6 md:py-12 ${SECTION_TYPOGRAPHY}`}>
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      {/* heading: left side */}
      <div className="max-w-3xl text-left">
        <h2 className="text-2xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">Built for the Way Your <br /> <span className="grad-text">Industry Moves Money</span></h2>
      </div>

      {/* underline tabs (left) */}
      <div role="tablist" aria-label="Industries" className="mt-8 flex gap-6 md:gap-8 overflow-x-auto border-b border-line/70 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {SOL.map(s => <button key={s.k} role="tab" aria-selected={k === s.k} onClick={() => setK(s.k)}
          className={`shrink-0 whitespace-nowrap pb-3 -mb-px text-[15px] md:text-base font-semibold border-b-[3px] transition-colors ${k === s.k ? 'border-brand text-ink' : 'border-transparent text-mute hover:text-ink'}`}>{s.n}</button>)}
      </div>

      {/* panel: background image + upar safed card. Height badhani ho to md:min-h-[400px] badlo */}
      <div ref={box} role="tabpanel" className="relative mt-6 overflow-hidden rounded-md border border-line/60 md:min-h-[400px]">
        <div className="relative h-[200px] md:absolute md:inset-0 md:h-auto"><SegBg key={k} k={k} /></div>

        <div className="relative -mt-8 mx-3 mb-3 md:m-0 md:absolute md:inset-y-6 md:left-6 md:w-[min(480px,48%)] md:flex md:flex-col md:justify-between rounded-md border border-line/60 bg-card p-5 md:p-8 shadow-[0_8px_28px_rgba(49,49,51,.15)]">
          {/* upar: title + subtitle. neeche: button (dono ke beech kam se kam mt-6/md:mt-8 ka gap) */}
          <div>
            <h3 className="text-2xl md:text-[32px] font-extrabold tracking-tight leading-[1.15]">{seg.t[0]} <br className="hidden md:block" />
              <span className="text-brand dark:text-white">{seg.t[1]}</span>
            </h3>
            {/* <h3 className="text-2xl md:text-[34px] font-extrabold tracking-tight leading-[1.15]">{seg.t[0]} <br className="hidden md:block" />
              <span className="text-brand dark:text-mint">{seg.t[1]}</span>
              <span className="text-white">{seg.t[1]}</span>
            </h3> */}
            <p className="mt-3 text-sm md:text-[18px] font-normal text-mute leading-relaxed">{seg.d}</p>
          </div>
          <button onClick={open} className="btn-p site-button mt-6 md:mt-8 md:self-start !py-2.5">Talk to us<ButtonArrow /></button>
        </div>
      </div>
    </div>
  </section>
}

// ───────────── TECH / DEVELOPERS section ─────────────
// Left: API code card (3 tabs: Payouts / Collections / Webhooks). Section dikhne par code type hota hai, response aane par status chip
//       aur "Webhook" toast aata hai, phir agla tab apne aap chalta hai (tab click karne par wahi tab loop hota hai).
// Card THEME ke saath badalta hai: dark me night, light me white surface + gehre syntax colors (dark: variants).
// Top-left: sirf title + subtitle. Neeche do column: left API code card, right 3 points (icon tile + text, koi box nahi) + 2 buttons.
// Koi nayi import ki zaroorat nahi: sirf wahi cheezein use hui hain jo tumhari file me pehle se hain (useState, useEffect, useRef, Link, ButtonArrow).
//
// UPDATES (is version me):
//  1) Mobile par code text box ke andar wrap hota hai (kat-na / horizontal scroll nahi)
//  2) Box ke top ki green typing-progress line hata di
//  3) Copy button: clipboard API fail ho to purana tarika (fallback) chalta hai; fail hone par "Failed" dikhta hai

// syntax colors: [light mode, dark mode]. Sab ek jagah, taaki badalna aasaan ho
const C = {
  kw: 'text-brand dark:text-mint font-bold',               // POST
  url: 'text-slate-900 dark:text-white',                    // path / url
  pun: 'text-slate-500 dark:text-white/60',                 // { } : ,
  key: 'text-sky-700 dark:text-sky-300',                    // "amount"
  str: 'text-amber-700 dark:text-amber-200',                // "1000"
  ok: 'text-emerald-700 dark:text-emerald-300 font-bold',   // → 202 Accepted
  res: 'text-slate-700 dark:text-white/80',                 // response body
};

// Illustrative example. Replace with your actual API format
// har line = [[text, color-class], ...]. Aakhri line hamesha response hoti hai. Har tab me 7 lines rakho (taaki card ki height na uchhale).
const API_RAW = [
  {
    key: 'payouts', file: 'payouts.http', code: '202 Accepted', event: 'payout.processed',
    lines: [
      [['POST', C.kw], [' /v1/payouts', C.url]],
      [['{', C.pun]],
      [['  "amount"', C.key], [': ', C.pun], ['"1000"', C.str], [',', C.pun]],
      [['  "mode"', C.key], [': ', C.pun], ['"IMPS"', C.str], [',', C.pun]],
      [['  "referenceId"', C.key], [': ', C.pun], ['"PAY-10021"', C.str]],
      [['}', C.pun]],
      [['→ 202 Accepted', C.ok], ['  { "status": "INITIATED" }', C.res]],
    ],
  },
  {
    key: 'collections', file: 'collections.http', code: '201 Created', event: 'payment.captured',
    lines: [
      [['POST', C.kw], [' /v1/collections', C.url]],
      [['{', C.pun]],
      [['  "amount"', C.key], [': ', C.pun], ['"2500"', C.str], [',', C.pun]],
      [['  "method"', C.key], [': ', C.pun], ['"UPI"', C.str], [',', C.pun]],
      [['  "referenceId"', C.key], [': ', C.pun], ['"COL-20457"', C.str]],
      [['}', C.pun]],
      [['→ 201 Created', C.ok], ['  { "status": "CREATED" }', C.res]],
    ],
  },
  {
    key: 'webhooks', file: 'webhooks.http', code: '200 OK', event: 'event.delivered',
    lines: [
      [['POST', C.kw], [' https://yourapp.com/webhooks', C.url]],
      [['{', C.pun]],
      [['  "event"', C.key], [': ', C.pun], ['"payout.processed"', C.str], [',', C.pun]],
      [['  "referenceId"', C.key], [': ', C.pun], ['"PAY-10021"', C.str], [',', C.pun]],
      [['  "status"', C.key], [': ', C.pun], ['"SUCCESS"', C.str]],
      [['}', C.pun]],
      [['→ 200 OK', C.ok], ['  { "received": true }', C.res]],
    ],
  },
];
// total = kul characters (+1 = har line ka newline) | resAt = response line shuru hone se pehle ke characters
const lineLen = l => l.reduce((b, [t]) => b + t.length, 0) + 1;
const API_TABS = API_RAW.map(t => ({ ...t, total: t.lines.reduce((a, l) => a + lineLen(l), 0), resAt: t.lines.slice(0, -1).reduce((a, l) => a + lineLen(l), 0) }));

// right side ke 3 points: [title, description, icon (svg paths)]
const DEV_POINTS = [
  ['API integrations', 'Collections, payouts, and banking through structured endpoints.', <path d="M8 6l-5 6 5 6M16 6l5 6-5 6" />],
  ['Developer documentation', 'References, authentication, and integration guides.', <><path d="M4 4.5A2.5 2.5 0 016.5 2H20v17H6.5A2.5 2.5 0 004 21.5v-17z" /><path d="M8 7h8M8 11h6" /></>],
  ['Webhooks and events', 'Real-time status updates for payments and payouts.', <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />],
];

// text clipboard me daalo: pehle modern API, na chale to purana tarika (http / kuch mobile browsers me wahi chalta hai)
async function copyText(text) {
  try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true } } catch { }
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;pointer-events:none';
    document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy'); document.body.removeChild(ta); return ok;
  } catch { return false }
}

// code card: typewriter + tabs. Section screen par aane par type hona shuru (aadha dikhe tab), bahar jaane par reset
function CodeType() {
  const box = useRef(null), manual = useRef(false), ct = useRef(0);
  const [ti, setTi] = useState(0);         // kaun sa tab
  const [n, setN] = useState(0);           // kitne characters type ho chuke
  const [on, setOn] = useState(false);     // section dikh raha hai?
  const [copied, setCopied] = useState(0); // 0 = normal, 1 = copy ho gaya, 2 = fail
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tab = API_TABS[ti];

  useEffect(() => {
    const el = box.current;
    if (!el || !('IntersectionObserver' in window)) { setOn(true); return }
    const io = new IntersectionObserver(([e]) => { if (e.intersectionRatio >= .35) setOn(true); else if (!e.isIntersecting) setOn(false) }, { threshold: [0, .35] });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => () => clearTimeout(ct.current), []);

  // screen se bahar jaane par pehle tab par wapas (wapas aane par shuru se)
  useEffect(() => { if (!on) { manual.current = false; setTi(0) } }, [on]);

  useEffect(() => {
    if (reduce) { setN(tab.total); return }
    if (!on) { setN(0); return }
    let i = 0, t; setN(0);
    const tick = () => {
      if (i < tab.total) { i++; setN(i); t = setTimeout(tick, 18 + Math.random() * 28) }      // insaan jaisi tez-dheemi typing
      else t = setTimeout(() => {                                                              // poora hone par thodi der ruk kar
        if (manual.current) { i = 0; setN(0); t = setTimeout(tick, 500) }                      // tab click kiya tha: wahi tab dobara
        else setTi(x => (x + 1) % API_TABS.length);                                            // warna agla tab apne aap
      }, 3600);
    };
    t = setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, [on, ti, reduce, tab.total]);

  // n characters tak ka text, line-by-line
  const lines = []; let rem = n;
  for (let li = 0; li < tab.lines.length && rem > 0; li++) {
    const parts = [];
    for (const [t, c] of tab.lines[li]) {
      if (rem <= 0) break;
      const s = t.slice(0, rem); rem -= s.length;
      parts.push(<span key={parts.length} className={c}>{s}</span>);
    }
    rem -= 1; lines.push(parts);
  }
  if (!lines.length) lines.push([]); // type hone se pehle bhi cursor dikhe
  const typing = n < tab.total, done = n >= tab.total, gotRes = n > tab.resAt;

  const copy = async () => {
    const text = tab.lines.slice(0, -1).map(l => l.map(p => p[0]).join('')).join('\n'); // sirf request copy hoti hai (response nahi)
    const ok = await copyText(text);
    setCopied(ok ? 1 : 2); clearTimeout(ct.current); ct.current = setTimeout(() => setCopied(0), 1800);
  };

  return <div ref={box} className="relative isolate">
    {/* card ke peeche halka glow */}
    <span aria-hidden="true" className="pointer-events-none absolute -inset-3 -z-10 rounded-[1.25rem] bg-gradient-to-br from-brand/20 via-transparent to-mint/20 blur-2xl" />

    {/* card: light me white surface, dark me night */}
    <div className="relative overflow-hidden rounded-md bg-card text-slate-900 shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/10 dark:bg-night dark:text-white dark:shadow-2xl dark:shadow-brand/20 dark:ring-white/10">
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-16 h-64 w-64 rounded-full bg-brand/15 blur-3xl dark:bg-brand/25" />

      {/* window bar: dots + file tabs + copy */}
      <div className="relative flex items-stretch gap-3 border-b border-slate-900/10 pl-4 pr-2 sm:pl-5 dark:border-white/10">
        <div className="flex shrink-0 items-center gap-1.5 self-center" aria-hidden="true">
          <i className="h-2.5 w-2.5 rounded-full bg-rose-400/80" /><i className="h-2.5 w-2.5 rounded-full bg-amber-300/80" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div role="tablist" aria-label="API examples" className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {API_TABS.map((t, k) => <button key={t.key} type="button" role="tab" aria-selected={ti === k} onClick={() => { manual.current = true; setTi(k) }}
            className={`-mb-px shrink-0 whitespace-nowrap border-b-2 px-3 py-3.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand dark:focus-visible:outline-mint ${ti === k ? 'border-brand text-slate-900 dark:border-mint dark:text-white' : 'border-transparent text-slate-400 hover:text-slate-700 dark:text-white/45 dark:hover:text-white/80'}`}>{t.file}</button>)}
        </div>
        <button type="button" onClick={copy} aria-label={copied === 1 ? 'Request copied' : copied === 2 ? 'Copy failed' : 'Copy request'}
          className={`relative z-10 inline-flex shrink-0 items-center gap-1.5 self-center rounded-md px-2.5 py-1.5 text-[11px] font-bold transition-colors hover:bg-slate-900/5 focus-visible:outline-2 focus-visible:outline-brand dark:hover:bg-white/10 dark:focus-visible:outline-mint ${copied === 2 ? 'text-rose-600 dark:text-rose-300' : copied === 1 ? 'text-brand dark:text-mint' : 'text-slate-500 hover:text-slate-900 dark:text-white/60 dark:hover:text-white'}`}>
          {copied === 1
            ? <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            : <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 012-2h9" /></svg>}
          <span className="hidden sm:inline">{copied === 1 ? 'Copied' : copied === 2 ? 'Failed' : 'Copy'}</span>
        </button>
      </div>

      {/* code: mobile par wrap hota hai taaki poora box me dikhe (scroll / kat-na nahi). Height reserved, taaki typing me layout na hile */}
      <pre aria-label={`Example ${tab.key} API request and response`} className="relative m-0 min-h-[272px] overflow-hidden whitespace-normal px-4 py-5 font-mono text-[12px] leading-6 sm:min-h-[252px] sm:px-6 sm:py-6 sm:text-sm sm:leading-7">
        {lines.map((parts, li) => <div key={li} className="flex min-h-6 sm:min-h-7">
          <span aria-hidden="true" className="mr-3 w-4 shrink-0 select-none text-right text-slate-300 sm:mr-4 dark:text-white/25">{li + 1}</span>
          <span className="min-w-0 flex-1 whitespace-pre-wrap break-words">
            {parts}
            {li === lines.length - 1 && <span aria-hidden="true" className={`ml-0.5 inline-block h-[1.15em] w-[7px] align-middle bg-brand dark:bg-mint ${typing ? '' : 'animate-pulse'}`} />}
          </span>
        </div>)}
      </pre>

      {/* footer: note + response status chip (jagah hamesha reserved, taaki layout na hile) */}
      <div className="relative flex items-center justify-between gap-3 border-t border-slate-900/10 px-4 py-3 text-[11px] sm:px-6 dark:border-white/10">
        <span className="text-slate-400 dark:text-white/40">Illustrative example</span>
        <span className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 font-bold text-emerald-700 transition-all duration-300 dark:bg-emerald-400/15 dark:text-emerald-300 ${gotRes ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'}`}>
          <i className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-300" />{tab.code}
        </span>
      </div>
    </div>

    {/* webhook toast: poora type hone ke baad card ke kone par aata hai (theme tokens, theme ke saath badalta hai) */}
    <div aria-hidden="true" className={`pointer-events-none absolute -bottom-5 right-4 z-10 flex items-center gap-2 rounded-md border border-line/60 bg-card px-3 py-2 text-xs font-bold text-ink shadow-lg transition-all duration-500 motion-reduce:transition-none ${done ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}>
      <span className="grid h-5 w-5 place-items-center rounded-full bg-brand text-white">
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </span>
      <span><span className="font-semibold text-mute">Webhook</span> · {tab.event}</span>
    </div>
  </div>;
}

export function Tech() {
  return <section id="technology" style={INTER_STYLE} className={`relative px-4 sm:px-6 py-6 md:py-12 bg-card/30 ${SECTION_TYPOGRAPHY}`}>
    <div className="max-w-7xl mx-auto">
      {/* top-left: sirf title + subtitle */}
      <div data-r className="max-w-3xl">
        {/* <h2 className="text-2xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">From First API Call to <span className="dark:text-mint grad-text">Go-Live</span></h2> */}
        <h2 className="text-2xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">From First API Call to <span className="grad-text">Go-Live</span></h2>
        <p className="mt-4 text-sm md:text-lg font-normal text-mute leading-relaxed">Build payments and payouts into your product with developer-friendly APIs, clear documentation, and event-driven workflows.</p>
      </div>

      <div className="mt-10 lg:mt-14 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        {/* left: code + typewriter (mobile par points ke baad) */}
        <div data-r className="order-2 lg:order-1 min-w-0 pb-5 lg:pb-0"><CodeType /></div>

        {/* right: points + buttons */}
        <div data-stagger className="order-1 lg:order-2">
          {/* points: icon tile + text, line se alag (box nahi) */}
          <ul className="divide-y divide-line/60">
            {DEV_POINTS.map(([t, d, ic]) => <li key={t} className="group flex items-start gap-4 py-4 first:pt-0 last:pb-0">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-brand/10 text-brand transition-colors duration-300 group-hover:bg-brand/20 dark:text-mint">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ic}</svg>
              </span>
              <div><b className="block font-extrabold text-base md:text-lg">{t}</b><span className="block mt-0.5 text-sm md:text-base text-mute leading-relaxed">{d}</span></div>
            </li>)}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/online-payments/payment-gateway" className="btn-p site-button !py-2.5">Explore Payment Gateway<ButtonArrow /></Link>
          </div>
        </div>
      </div>
    </div>
  </section>
}
// export function Security() {
//   return <Section id="security" eyebrow="Trust & security" title="Your Financial Operations Deserve Confidence." sub="Security and privacy are part of how every division is designed."><div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 items-center"><div data-r className="relative grid place-items-center py-8"><div className="absolute w-64 h-64 rounded-full border border-brand/30 animate-ping [animation-duration:3.5s]" /><div className="absolute w-48 h-48 rounded-full border border-brand/40" /><div className="absolute w-80 h-80 max-w-full rounded-full border border-brand/15" /><div data-float className="relative w-28 h-28 rounded-[32px] grad grid place-items-center text-white shadow-2xl shadow-brand/40"><ShieldCheck size={52} /></div></div>
//     <div data-stagger className="grid sm:grid-cols-2 gap-4">{TRUST.map(([t, d, I], i) => <div key={t} className={`glass lift group rounded-3xl p-5 flex gap-4 items-start ${i === 4 ? 'sm:col-span-2' : ''}`}><IconBox icon={I} tone={['from-emerald-500 to-teal-600', 'from-brand to-mint', 'from-brand to-mint', 'from-amber-400 to-orange-500', 'from-brand to-mint'][i]} /><div><h3 className="font-extrabold">{t}</h3><p className="mt-1 text-sm text-mute">{d}</p></div></div>)}</div></div><p className="text-xs text-mute text-center mt-6">No compliance certifications are claimed here. Verified credentials will be listed once independently confirmed.</p></Section>
// }
export function Testimonials() {
  const [i, setI] = useState(0); const [pause, setPause] = useState(false); const x = useRef(0); const card = useRef(null); const n = REVIEWS.length; const first = useRef(true);
  useEffect(() => { if (pause || calm()) return; const t = setInterval(() => setI(v => (v + 1) % n), 6500); return () => clearInterval(t) }, [pause, n]);
  useEffect(() => { if (first.current) { first.current = false; return } if (card.current && !calm()) gsap.fromTo(card.current, { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: .6, ease: 'power3.out', clearProps: 'transform,opacity' }) }, [i]);
  const [nm, co, q] = REVIEWS[i];
  return <Section id="testimonials" eyebrow="Testimonials" title="Trusted by Teams That Move Forward" sub="Names and quotes below are placeholders." tight className={`!py-6 md:!py-12 bg-card/30 [font-family:'Inter',sans-serif] max-md:[&>div>div>h2]:text-2xl max-md:[&>div>div>p]:text-sm ${SECTION_TYPOGRAPHY}`}><div data-r className="max-w-3xl mx-auto" onMouseEnter={() => setPause(true)} onMouseLeave={() => setPause(false)} onPointerDown={e => { x.current = e.clientX }} onPointerUp={e => { const d = e.clientX - x.current; if (Math.abs(d) > 50) setI(v => (v + (d < 0 ? 1 : n - 1)) % n) }}>
    <figure ref={card} className="glass rounded-[28px] p-6 md:p-10 relative" aria-live="polite"><Quote size={34} className="text-brand/30 absolute top-5 right-6" /><div className="flex gap-1 text-amber-400">{[...Array(5)].map((_, s) => <Star key={s} size={18} fill="currentColor" />)}</div><blockquote className="mt-4 text-lg md:text-xl font-semibold leading-relaxed">“{q}”</blockquote><figcaption className="mt-6 flex items-center gap-3"><span className="w-12 h-12 rounded-full grad grid place-items-center text-white font-extrabold ring-2 ring-brand/30" title="Profile image placeholder">{nm[0]}</span><span><b className="block">{nm}</b><span className="text-sm text-mute">{co}</span></span></figcaption></figure>
    <div className="mt-5 flex items-center justify-center gap-3"><button aria-label="Previous testimonial" onClick={() => setI((i + n - 1) % n)} className="w-10 h-10 rounded-full glass grid place-items-center hover:border-brand"><ChevronLeft size={18} /></button>{REVIEWS.map((_, k) => <button key={k} aria-label={`Show testimonial ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} className={`h-2 rounded-full transition-all ${k === i ? 'w-7 bg-brand' : 'w-2 bg-line'}`} />)}<button aria-label="Next testimonial" onClick={() => setI((i + 1) % n)} className="w-10 h-10 rounded-full glass grid place-items-center hover:border-brand"><ChevronRight size={18} /></button></div></div></Section>
}
// export function Faq({ items = FAQS, id = 'faq', title = 'Frequently Asked Questions', bg = false }) {
//   const [o, setO] = useState(0); return <Section id={id} eyebrow="FAQ" title={title} className={bg ? 'bg-card/30' : ''}><div data-stagger className="max-w-3xl mx-auto grid gap-3">{items.map(([q, a], k) => <div key={q} className="glass rounded-2xl"><h3><button id={`${id}q${k}`} aria-expanded={o === k} aria-controls={`${id}a${k}`} onClick={() => setO(o === k ? -1 : k)} className="w-full flex items-center justify-between gap-4 text-left p-4 md:p-5 font-bold">{q}<ChevronDown size={20} className={`shrink-0 text-brand transition-transform duration-300 ${o === k ? 'rotate-180' : ''}`} /></button></h3>
//     <div id={`${id}a${k}`} role="region" aria-labelledby={`${id}q${k}`} className={`grid transition-all duration-300 ${o === k ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="overflow-hidden"><p className="px-4 md:px-5 pb-5 text-mute text-sm md:text-base leading-relaxed">{a}</p></div></div></div>)}</div></Section>
// }

// ───────────── FAQ ─────────────
// Left: sticky heading + subtitle + "Still have questions?" (contact button).
// Right: hairline accordion (box nahi): 01, 02 numbers, question, + icon (khulne par × ban jata hai), ek time par ek hi khula.
// Sirf theme tokens (ink / mute / line / brand) use hue hain, isliye light + dark dono me apne aap badalta hai.
// Props pehle jaise hi: items = [[question, answer], ...], id, title, bg. Naya (optional): sub = subtitle
export function Faq({ items = FAQS, id = 'faq', title = 'Frequently Asked Questions', sub = 'Quick answers to what people ask most about Creditfly.', bg = false }) {
  const { open: openContact } = useContact();
  const [o, setO] = useState(-1); // -1 = koi bhi khula nahi (pehla khula chahiye to 0 kardo)
  const words = title.trim().split(' '), last = words.pop(); // title ka aakhri shabd brand color me

  // "Still have questions?" block: desktop par left me, mobile par list ke neeche
  const ask = cls => <div className={cls}>
    {/* <b className="block text-base font-extrabold">Still have questions?</b>
    <p className="mt-1 text-sm text-mute">Our team will help you find the right fit.</p>
    <button onClick={openContact} className="btn-p site-button mt-4">Talk to our team<ButtonArrow /></button> */}
  </div>;

  return <section id={id} aria-labelledby={`${id}-title`} style={INTER_STYLE} className={`relative px-4 sm:px-6 py-6 md:py-12 ${bg ? 'bg-card/30' : ''} ${SECTION_TYPOGRAPHY}`}>
    <div className="max-w-7xl mx-auto grid lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.4fr)] gap-10 lg:gap-18">

      {/* left: heading (desktop par sticky) */}
      <div data-r className="lg:sticky lg:top-28 lg:self-start">
        {/* <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-brand dark:text-mint">
          <span aria-hidden="true" className="h-px w-6 bg-current" />FAQ</span>
        <h2 id={`${id}-title`} className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">{words.join(' ')} <span className="text-brand dark:text-mint">{last}</span></h2>
        <p className="mt-4 max-w-md md:text-lg text-mute leading-relaxed">{sub}</p> */}
        <div data-r className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${id}-title`} className="text-2xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">{words.join(' ')} <span className="grad-text">{last}</span></h2>
          <p className="mt-4 max-w-md text-sm md:text-lg font-normal text-mute leading-relaxed">{sub}</p>
        </div>
        {/* {ask('mt-8 hidden border-t border-line/70 pt-6 lg:block')} */}
      </div>

      {/* right: accordion */}
      <div className="min-w-0">
        <ul data-stagger className="border-t border-line/70">
          {items.map(([q, a], k) => {
            const on = o === k;
            return <li key={q} className="relative border-b border-line/70">
              {/* khule hue item par left accent line */}
              <span aria-hidden="true" className={`absolute left-0 top-0 h-full w-[3px] origin-top rounded-full bg-brand transition-transform duration-500 ${on ? 'scale-y-100' : 'scale-y-0'}`} />
              <h3>
                <button id={`${id}q${k}`} type="button" aria-expanded={on} aria-controls={`${id}a${k}`} onClick={() => setO(on ? -1 : k)}
                  className="group flex w-full items-start gap-4 py-5 pl-4 pr-1 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand sm:gap-6 sm:pl-6 md:py-6">
                  <span aria-hidden="true" className={`w-7 shrink-0 pt-0.5 text-sm font-extrabold tabular-nums transition-colors duration-300 ${on ? 'text-brand dark:text-mint' : 'text-mute/60'}`}>{String(k + 1).padStart(2, '0')}</span>
                  <span className={`min-w-0 flex-1 text-base font-bold leading-snug transition-colors duration-300 group-hover:text-brand dark:group-hover:text-mint md:text-lg ${on ? 'text-brand dark:text-mint' : 'text-ink'}`}>{q}</span>
                  <span aria-hidden="true" className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${on ? 'rotate-45 border-brand bg-brand text-white' : 'border-line text-mute group-hover:border-brand/50 group-hover:text-brand'}`}><Plus size={18} /></span>
                </button>
              </h3>
              {/* jawab: grid-rows se smooth height, text halka fade-in. pl = number + gap ke baraabar, taaki question ke neeche seedha aaye */}
              <div id={`${id}a${k}`} role="region" aria-labelledby={`${id}q${k}`} className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden">
                  <p className={`pb-6 pl-[3.75rem] pr-12 text-sm leading-relaxed text-mute transition-opacity duration-300 sm:pl-[4.75rem] md:text-base ${on ? 'opacity-100 delay-100' : 'opacity-0'}`}>{a}</p>
                </div>
              </div>
            </li>;
          })}
        </ul>

        {ask('mt-8 lg:hidden')}
      </div>
    </div>
  </section>
}

// ───────────── FINAL CTA ─────────────
// Card ab THEME ke saath badalta hai: dark me pehle jaisa (night), light me white surface + dark text (dark: variants).
// Left: title (grad-text) + subtitle + 2 buttons. Right: AADHA dark phone (card ke neeche se uthta hua), andar "Creditfly team" contact card.
// Phone dono themes me dark rehta hai (light card par dark phone saaf alag dikhta hai).
// Koi nayi import nahi: wahi cheezein jo pehle thi (useContact, Link, ButtonArrow, btn / btn-p / site-button).

// Optional: email / working hours bharo to phone me dikhengi (khaali chhodo to hide rehti hain)
const CTA_EMAIL = '';   // e.g. 'hello@creditfly.in'
const CTA_HOURS = '';   // e.g. 'Mon–Fri 9 AM–6 PM IST'

// phone ke andar ke rows: to = Link, act: 'open' = contact modal, href = mailto
const Ic = p => <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">{p.children}</svg>;
const CTA_ROWS = [
  { t: 'Explore solutions', d: 'Lending, payments and payroll', to: '/#divisions', icon: <Ic><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></Ic> },
  { t: 'Apply for a loan', d: 'Apply online, track in real time', to: '/#divisions', icon: <Ic><circle cx="12" cy="12" r="9" /><path d="M9 8h6M9 11.5h6M10 8c3.5 0 3.5 5 0 5l4.5 3.5" /></Ic> },
  { t: 'Book a Demo', d: 'Let\'s discuss your requirements.', act: 'open', icon: <Ic><path d="M21 12a8 8 0 01-11.6 7.1L4 20l1-4.6A8 8 0 1121 12z" /></Ic> },
  ...(CTA_EMAIL ? [{ t: 'Email us', d: CTA_EMAIL, href: `mailto:${CTA_EMAIL}`, icon: <Ic><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Ic> }] : []),
];

// phone ke andar ki rows (phone dark hai, isliye yahan colors fixed light-on-dark hi rehte hain)
function CtaRow({ r, open }) {
  const cls = 'group flex w-full items-center gap-3 rounded-lg px-2 py-3 text-left transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-mint';
  const inner = <>
    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-brand/20 text-mint transition-colors duration-300 group-hover:bg-brand group-hover:text-white">{r.icon}</span>
    <span className="min-w-0 flex-1"><b className="block text-[12.5px] leading-tight text-white">{r.t}</b><span className="mt-0.5 block truncate text-[10.5px] leading-snug text-white/55">{r.d}</span></span>
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-white/35 transition-colors duration-300 group-hover:text-mint" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
  </>;
  if (r.to) return <Link to={r.to} className={cls}>{inner}</Link>;
  if (r.href) return <a href={r.href} className={cls}>{inner}</a>;
  return <button type="button" onClick={open} className={cls}>{inner}</button>;
}

// AADHA phone: dark frame + dark screen (brand shades). Poora phone andar bana hai, par bahar wala box (overflow-hidden)
// sirf upar ka hissa dikhata hai aur neeche card ke rang me fade hota hai (light me card ka rang, dark me night).
// Kitna phone dikhe: neeche wali `h-[300px] md:h-[330px]` badlo (zyada = zyada phone dikhega).
function CtaPhone({ open }) {
  return <div className="relative mx-auto h-[300px] w-[256px] overflow-hidden md:h-[330px]">
    <div className="absolute inset-x-0 top-0 rounded-t-[2.2rem] bg-[#13231c] p-[5px] pb-0 ring-1 ring-slate-900/20 dark:ring-white/25">
      <div className="relative min-h-[520px] overflow-hidden rounded-t-[1.8rem] bg-gradient-to-b from-[#0d1a15] to-[#060d0b] ring-1 ring-white/10">
        <span aria-hidden="true" className="absolute left-1/2 top-1.5 z-10 h-[14px] w-[52px] -translate-x-1/2 rounded-full bg-black" />
        <div aria-hidden="true" className="flex items-center justify-between px-5 pt-2 text-[8.5px] font-bold tabular-nums text-white/60"><span>9:41</span><span>●●●</span></div>

        {/* header: avatar + naam + Available now */}
        <div className="mt-3 flex items-center gap-3 border-b border-white/10 px-4 pb-3">
          <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand to-mint text-[15px] font-extrabold text-white">
            C
            <i aria-hidden="true" className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#060d0b]" />
          </span>
          <div className="min-w-0">
            <b className="block text-[13px] leading-tight text-white">Creditfly team</b>
            <span className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-400">
              <span className="relative flex h-1.5 w-1.5"><i className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60 motion-reduce:animate-none" /><i className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" /></span>
              Available now
            </span>
          </div>
        </div>

        {CTA_HOURS && <p className="border-b border-white/10 px-4 py-2 text-[10px] text-white/50">{CTA_HOURS}</p>}

        {/* quick actions */}
        <ul className="divide-y divide-white/10 px-2 py-1">
          {CTA_ROWS.map(r => <li key={r.t}><CtaRow r={r} open={open} /></li>)}
        </ul>
      </div>
    </div>
    {/* neeche halka fade: card ke rang me (light: card, dark: night) taaki phone card ke andar se nikalta dikhe */}
    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-card via-card/60 to-transparent dark:from-night dark:via-night/60" />
  </div>;
}

export function FinalCTA() {
  const { open } = useContact();
  return <section style={INTER_STYLE} className={`px-4 sm:px-6 py-6 md:py-12 ${SECTION_TYPOGRAPHY}`}>
    {/* data-r hata diya — section ki scroll-reveal animation band */}
    <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-md bg-card text-ink shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/10 dark:bg-night dark:text-white dark:shadow-2xl dark:shadow-brand/20 dark:ring-white/10">
      {/* background: sirf halke glows + dot texture (koi SVG nahi) */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent dark:via-mint/60" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 text-slate-900/10 dark:text-white/15" style={{ backgroundImage: 'radial-gradient(currentColor 1px, transparent 1.3px)', backgroundSize: '22px 22px', WebkitMaskImage: 'radial-gradient(ellipse at 80% 30%, #000, transparent 65%)', maskImage: 'radial-gradient(ellipse at 80% 30%, #000, transparent 65%)' }} />
      <div aria-hidden="true" className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-brand/15 blur-3xl dark:bg-brand/30" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-mint/25 blur-3xl dark:bg-mint/15" />

      {/* neeche ka padding nahi, taaki aadha phone card ke kinare se chipka rahe */}
      <div className="relative grid items-stretch px-6 pt-10 sm:px-10 md:grid-cols-[1.2fr_.8fr] md:gap-10 md:px-14 md:pt-12">
        {/* left: text + buttons */}
        <div className="pb-8 md:self-center md:pb-12">
          <h2 className="text-2xl md:text-5xl font-extrabold leading-[1.1] tracking-tight">Ready to fund your plans <br /><span className="grad-text">or grow your business?</span></h2>
          <p className="mt-4 max-w-xl text-sm md:text-lg font-normal text-mute">Explore loans, payment solutions, and business tools built for you.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link to="/#divisions" className="btn-p site-button !py-2.5 justify-center">Talk to our team<ButtonArrow /></Link>
            <button onClick={open} className="btn site-button !py-2.5 justify-center border border-slate-900/15 bg-slate-900/5 text-ink hover:bg-slate-900/10 dark:border-white/25 dark:bg-white/10 dark:text-white dark:hover:bg-white/20">Get Started<ButtonArrow /></button>
          </div>
        </div>

        {/* right: aadha phone, card ke neeche ke kinare se chipka (peeche halka glow) */}
        <div className="relative flex items-end justify-center">
          <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 h-56 w-56 -translate-x-1/2 translate-y-1/4 rounded-full bg-brand/20 blur-3xl dark:bg-brand/30" />
          <CtaPhone open={open} />
        </div>
      </div>
    </div>
  </section>
}
// ───────────── END FINAL CTA ─────────────

// ───────────── PLATFORM SHOWCASE (Razorpay-style: heading + sticky tabs bar (navbar ko dhak leti hai) + stacked panels) ─────────────
// 1) heading: title + subtitle + "N connected areas" box
// 2) scroll karne par heading nikal jaye to tabs bar screen ke top par aati hai aur main navbar upar slide hokar chhip jata hai
// 3) har category ek panel: header + underline tabs + product cards carousel. Panels ek ke upar ek stack hote hain
// 4) card: upar image, neeche title + text. Hover par buttons (Get Started / Know More) slide-in hote hain
// Data MENU_SERVICES (data.js) se aata hai; text / images / tags neeche PS_* me hain.
//
// HEADER: ab main header ko bilkul nahi chhedte (na class, na style). Tabs bar header ki jagah par uske UPAR aa kar usse
// poora dhak leti hai (same height, opaque, z-[60]). Isliye refresh par ya top par header me koi gadbad nahi hoti.

// Loans abhi band hai (sirf 4 services). Wapas laane ke liye neeche wali line comment karo aur uske neeche wali uncomment karo
const PS_LIST = MENU_SERVICES.filter(s => s.key !== 'loans');
// const PS_LIST = MENU_SERVICES;

// quick-link / tab ka text (Loans abhi comment)
const PS_META = {
  // loans: { cta: 'Get a Loan' },
  online: { cta: 'Accept Online Payments' },
  instore: { cta: 'Take In-Store Payments' },
  payouts: { cta: 'Make Payouts' },
  software: { cta: 'Run Payroll & Billing' },
};
// har card ki chhoti description (slug ke hisaab se)
const PS_DESC = {
  // ── Loans (abhi comment) ──
  // 'personal-loan': 'Quick pay-day and personal loans for your immediate needs.',
  // 'loan-against-property': 'Unlock funds from your property with a loan against it.',
  // 'business-loans': 'Financing for SMEs, mid-size and large businesses.',
  // 'two-wheeler-loan': 'Easy financing to bring your two-wheeler home.',
  // 'loan-against-mutual-funds': 'Get a loan of up to 90% against your mutual funds.',
  'payin-solutions': 'Accept UPI, cards, net banking, and wallets through one integration.',
  'subscriptions': ' Automated recurring payments for fees, OTT plans, and memberships.',
  'upi-payments': 'Static QR, Dynamic QR, UPI Intent, and UPI Autocollect for fast, trackable UPI collections.',
  'standard-checkout': 'A ready checkout with all payment modes and multiple page layouts you can customise to your brand.',
  'payment-links': 'Share a link by SMS, WhatsApp, or email, with no website needed.',
  'instant-settlements': 'Get collected funds into your bank account quickly.',
  'scan-to-pay-qr-stand': 'A durable QR stand for scan-and-pay at your counter.',
  'smart-speaker': 'Announces each successful payment by voice.',
  'smart-pos': 'Accepts card payments by swipe or tap on one compact machine.',
  'dynamic-qr-with-callback': 'Generates a QR for the exact bill amount and confirms payment instantly.',
  'instant-payouts': 'Transfer to bank accounts in seconds, including instant customer refunds.',
  'bulk-payout': 'Pay hundreds of people at once by uploading an Excel sheet.',
  'payout-connected-banking': 'Automate banking operations through API integration.',
  'payout-virtual-accounts': 'Assign unique account numbers to customers or transactions for easy reconciliation.',
  'payroll-software': 'Salary calculation, deductions, and payslips.',
  'billing-software': 'Quick, accurate billing at the counter or online.',
  'accounting-software': 'Up-to-date books and clear financial reports.',
  'gst-software': 'GST data management and filing support.',
  'invoices': 'Create, send, and track professional invoices.',
};
// card ki image: public/menu/ me image rakho (portrait, ~568x600 best) aur yahan path likho,
// e.g. 'payment-links': '/menu/payment-links.webp'. Jab tak image nahi hai, mock-UI art dikhta hai
// const PS_IMG = {};
const PS_IMG = {
  // Online Payments
  'payin-solutions': '/menu/payin-solutions.jpg',
  'subscriptions': '/menu/subscriptions.jpg',
  'upi-payments': '/menu/upi-payments.jpg',
  'standard-checkout': '/menu/standard-checkout.jpg',
  'payment-links': '/menu/payment-links.jpg',
  'instant-settlements': '/menu/instant-settlements.jpg',
  // In-Store Payments
  'scan-to-pay-qr-stand': '/menu/qr-payments.jpg',
  'smart-speaker': '/menu/smart-speaker.jpg',
  'smart-pos': '/menu/pos-machine.jpg',
  'dynamic-qr-with-callback': '/menu/dynamic-qr.jpg',
  // Payouts
  'instant-payouts': '/menu/payout-solutions.jpg',
  'bulk-payout': '/menu/bulk-payout.jpg',
  'payout-connected-banking': '/menu/connected-banking.jpg',
  'payout-virtual-accounts': '/menu/virtual-account.jpg',
  // Software
  'payroll-software': '/fast/payroll.jpg',
  'billing-software': '/fast/billing-software.jpg',
  'accounting-software': '/fast/accounting-software.jpg',
  'gst-software': '/fast/gst-software.jpg',
  'invoices': '/fast/invoices.jpg',
};
// card ke corner ka chhota tag (optional)
// const PS_TAG = { 'payment-links': 'No code' };

// in categories me "Top Products" tab nahi dikhega (key: 'online', 'instore', 'payouts', 'software')
const PS_NO_TOP = ['loans', 'online', 'instore', 'payouts', 'software'];

// card ke image area ke halke rang (cycle hote hain)
const PS_TINT = ['bg-brand/10', 'bg-mint/25', 'bg-brand/[.16]', 'bg-mint/15'];

let PS_H = 0; // header ki asli (naapi hui) jagah: top gap + height. Naapne se pehle default chalta hai
const PS_NAV = () => PS_H || (window.innerWidth >= 1280 ? 76 : 68); // main navbar ki height (px)

// tab click par us panel tak scroll (tabs bar ki height + stack ka offset)
const psGoTo = (key, i) => {
  const el = document.getElementById(`ps-${key}`); if (!el) return;
  const off = PS_NAV() + (window.innerWidth >= 768 ? i * 18 : 0) + 16;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: 'smooth' });
};

// card ki image: real image ho to wahi, warna mock-UI art
// function PsArt({ Icon, title, i, img }) {
//   if (img) return <img src={img} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />;
function PsArt({ Icon, title, i, img }) {
  const [bad, setBad] = useState(false);
  if (img && !bad) return <img src={img} alt="" loading="lazy" onError={() => setBad(true)} className="absolute inset-0 w-full h-full object-cover" />;
  return <>
    <span aria-hidden="true" className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-white/40 blur-2xl" />
    <div aria-hidden="true" className="absolute inset-x-6 top-6 bottom-[-30px] rounded-t-xl bg-white text-slate-900 shadow-xl shadow-black/10 p-3 transition-transform duration-500 group-hover:-translate-y-1">
      <div className="flex items-center gap-2">
        <span className="w-8 h-8 shrink-0 rounded-lg grid place-items-center text-white bg-gradient-to-br from-brand to-mint"><Icon size={16} /></span>
        <b className="text-[11px] leading-tight line-clamp-2">{title}</b>
      </div>
      <div className="mt-3 grid gap-1.5">
        {[0, 1, 2, 3].map(k => <div key={k} className="flex items-center gap-2 rounded-md bg-slate-100 px-2 py-1.5">
          <i className="w-3 h-3 shrink-0 rounded-full bg-slate-300" />
          <i className="h-1.5 rounded-full bg-slate-300" style={{ width: `${70 - ((k + i) % 3) * 16}%` }} />
        </div>)}
      </div>
      <div className="mt-3 h-6 rounded-md bg-gradient-to-br from-brand to-mint" />
    </div>
  </>;
}

// ek product card (fixed height).
// Hover FIX: image area ka size kabhi nahi badalta. Sirf transform/opacity animate hote hain:
//   - neeche ka text block 56px upar slide hota hai
//   - buttons ka bar card ke neeche se slide-in hota hai
// NOTE: 56px = buttons bar ki height. Badalni ho to -translate-y-[56px] aur h-[56px] dono jagah badlo.
// Mobile / touch (hover nahi) par buttons hamesha dikhte hain.
function PsCard({ title, Icon, slug, i, onStart }) {
  // const tag = PS_TAG[slug];
  return <article className="group relative shrink-0 snap-start w-[262px] md:w-[284px] h-[330px] md:h-[340px] flex flex-col overflow-hidden rounded bg-card border border-line/60 shadow-[0_2px_16px_rgba(49,49,51,.10)] transition-shadow duration-300 hover:shadow-[0_8px_28px_rgba(49,49,51,.18)]">
    <Link to={soon(slug)} aria-label={title} className="flex-1 min-h-0 flex flex-col">
      <div className={`relative flex-1 min-h-0 overflow-hidden ${PS_TINT[i % PS_TINT.length]}`}>
        <PsArt Icon={Icon} title={title} i={i} img={PS_IMG[slug]} />
        {/* {tag && <span className="absolute top-2 right-2 z-10 rounded bg-white/75 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase text-slate-600">{tag}</span>} */}
      </div>
      {/* text block: hover/focus par 56px upar slide hota hai, buttons ke liye jagah banane */}
      <div className="relative z-10 bg-card px-4 pt-4 pb-4 shadow-[0_-2px_4px_rgba(0,0,0,.04)] will-change-transform transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none max-md:-translate-y-[56px] [@media(hover:none)]:-translate-y-[56px] md:group-hover:-translate-y-[56px] md:group-focus-within:-translate-y-[56px]">
        <h4 className="text-[15px] md:text-base font-bold leading-tight">{title}</h4>
        <p className="mt-1.5 text-[13px] leading-[18px] text-mute line-clamp-2">{PS_DESC[slug] || ''}</p>
      </div>
    </Link>
    {/* buttons bar: card ke neeche se slide-in. `invisible` hidden state me tab-focus rokta hai;
        card par focus aate hi (group-focus-within) ye khul jata hai */}
    <div className="absolute inset-x-0 bottom-0 z-20 h-[56px] bg-card px-4 flex items-center gap-4 invisible opacity-0 translate-y-full will-change-transform transition-[transform,opacity,visibility] duration-300 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none max-md:visible max-md:opacity-100 max-md:translate-y-0 [@media(hover:none)]:visible [@media(hover:none)]:opacity-100 [@media(hover:none)]:translate-y-0 md:group-hover:visible md:group-hover:opacity-100 md:group-hover:translate-y-0 md:group-focus-within:visible md:group-focus-within:opacity-100 md:group-focus-within:translate-y-0">
      <button onClick={onStart} className="btn-p site-button !px-4 !py-2 !text-[13px]">Get Started<ButtonArrow /></button>
      <Link to={soon(slug)} className="site-button inline-flex items-center gap-1 text-[13px] font-bold text-brand dark:text-mint hover:underline underline-offset-4">Know More<ButtonArrow /></Link>
    </div>
  </article>;
}

// ek category ka panel: header + underline tabs + cards carousel (desktop par sticky = stack hota hai)
function PsPanel({ s, i, onStart, reg }) {
  const ref = useRef(null);
  const [tab, setTab] = useState(0);
  const [st, setSt] = useState({ prev: false, next: true });
  const links = s.links;
  // tab chuno to wahi card sabse pehle aa jata hai, baaki uske peeche
  // const list = tab === 0 ? links : [links[tab - 1], ...links.filter((_, k) => k !== tab - 1)];
  // const tabs = ['Top Products', ...links.map(l => l[0])];

  const tabs = links.map(l => l[0]);
  const list = [links[tab], ...links.filter((_, k) => k !== tab)];

  const upd = () => {
    const el = ref.current; if (!el) return;
    setSt({ prev: el.scrollLeft > 4, next: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  };
  useEffect(() => {
    upd(); const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(upd); ro.observe(el); return () => ro.disconnect();
  }, []);
  useEffect(() => { const el = ref.current; if (el) el.scrollTo({ left: 0, behavior: 'smooth' }) }, [tab]);
  const go = d => { const el = ref.current; el && el.scrollBy({ left: d * Math.min(el.clientWidth * .8, 620), behavior: 'smooth' }) };
  const Arrow = ({ d, ok, Ic, label, side }) => <button onClick={() => go(d)} disabled={!ok} tabIndex={ok ? 0 : -1} aria-label={label}
    className={`hidden sm:grid absolute ${side} top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[rgba(11,10,13,.28)] text-white backdrop-blur-sm place-items-center transition-all hover:bg-[rgba(11,10,13,.5)] ${ok ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}><Ic size={20} /></button>;

  const Icon = s.icon;
  return <div ref={reg} style={{ top: `calc(var(--ps-top) + ${i * 18}px)` }}
    className="md:sticky origin-top will-change-transform rounded-md border border-line/60 bg-card shadow-[0_2px_16px_rgba(49,49,51,.08)] px-4 sm:px-6 md:px-12 pt-5 md:pt-8 pb-5 md:pb-8 mb-5 md:mb-8 last:mb-0">
    <div className="flex items-center gap-3">
      <span className="w-11 h-11 shrink-0 rounded-md bg-brand/10 text-brand dark:text-mint grid place-items-center"><Icon size={20} /></span>
      <div className="min-w-0">
        {/* <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-mute">Explore division</p> */}
        <h3 className="text-xl md:text-[24px] font-extrabold tracking-tight">{s.nav}</h3>
      </div>
      {/* <span className="ml-auto shrink-0 rounded-md bg-brand/10 px-3 py-1.5 text-[11px] font-bold text-brand dark:text-mint">{links.length} solutions</span> */}
    </div>

    {/* underline tabs */}
    <div role="tablist" aria-label={s.nav} className="mt-5 md:mt-6 flex gap-6 md:gap-8 overflow-x-auto border-b border-line/70 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {tabs.map((t, k) => <button key={t} role="tab" aria-selected={tab === k} onClick={() => setTab(k)}
        className={`shrink-0 whitespace-nowrap pb-3 -mb-px text-[15px] md:text-base font-semibold border-b-[3px] transition-colors ${tab === k ? 'border-brand text-ink' : 'border-transparent text-mute hover:text-ink'}`}>{t}</button>)}
    </div>

    {/* cards carousel */}
    <div className="relative mt-6 md:mt-7">
      <div ref={ref} onScroll={upd} className="flex gap-4 overflow-x-auto snap-x snap-mandatory pt-1 pb-5 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {list.map(([title, Icon, slug]) => <PsCard key={slug} title={title} Icon={Icon} slug={slug} i={links.findIndex(l => l[2] === slug)} onStart={onStart} />)}
      </div>
      <Arrow d={-1} ok={st.prev} Ic={ChevronLeft} label="Previous" side="left-5" />
      <Arrow d={1} ok={st.next} Ic={ChevronRight} label="Next" side="right-5" />
    </div>
  </div>;
}

export function PlatformShowcase() {
  const { open } = useContact();
  const panels = useRef([]), anchors = useRef([]), head = useRef(null), wrap = useRef(null);
  const [active, setActive] = useState(0);
  const [bar, setBar] = useState(false);
  const [z, setZ] = useState(60); // tabs bar ka z-index (header se ek upar, neeche effect me naapa jata hai)
  const [nav, setNav] = useState({ top: 0, h: 0 }); // header ki asli top-gap aur height (mobile/desktop dono par alag ho sakti hai)
  const tabsBox = useRef(null), tabEls = useRef([]);
  const act = useRef(0), barOn = useRef(false);

  // scroll par: tabs bar dikhao (navbar ki jagah) + active tab + stack effect (pichhla panel thoda chhota hokar peeche)
  useEffect(() => {
    let raf = 0;
    const upd = () => {
      raf = 0;
      // tabs bar tab dikhti hai jab heading navbar ke neeche se nikal jaye aur panels ka section abhi baaki ho (page top par kabhi nahi)
      const h = head.current, w = wrap.current;
      let show = false;
      if (h && w && window.scrollY > 80) { // page ke top par header hamesha dikhe
        const hb = h.getBoundingClientRect().bottom, nav = PS_NAV();
        const inside = w.getBoundingClientRect().bottom > 60;
        show = inside && (barOn.current ? hb < nav + 40 : hb < nav); // +40 = thoda gap, taaki upar-neeche flicker na ho
      }
      if (show !== barOn.current) { barOn.current = show; setBar(show) }
      // active tab: jo panel upar tak aa chuka hai
      let a = 0;
      anchors.current.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= PS_NAV() + 56 + i * 18) a = i });
      if (a !== act.current) { act.current = a; setActive(a) }
      // stack effect (sirf desktop)
      const els = panels.current, md = window.matchMedia('(min-width: 768px)').matches && !calm();
      els.forEach((el, i) => {
        if (!el) return;
        let p = 0; const nx = els[i + 1];
        if (nx && md) {
          const stk = parseFloat(getComputedStyle(nx).top) || 0;
          p = Math.max(0, Math.min(1, 1 - (nx.getBoundingClientRect().top - stk) / el.offsetHeight));
        }
        el.style.transform = p > 0 ? `scale(${1 - .05 * p})` : '';
      });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(upd) };
    upd();
    window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf) };
  }, []);

  // header ko SIRF padhte hain (kabhi chhedte nahi): uska z-index, top gap aur height.
  // Bar usi jagah, usi size me aati hai, isliye mobile par bhi header poora dhak jata hai
  useEffect(() => {
    const read = () => {
      const h = document.getElementById('topbar'); if (!h) return;
      let m = 0, el = h;
      while (el && el !== document.body) { const v = parseInt(getComputedStyle(el).zIndex, 10); if (!isNaN(v)) m = Math.max(m, v); el = el.parentElement }
      setZ(Math.max(60, m + 1));
      const top = Math.max(0, parseFloat(getComputedStyle(h).top) || 0), hh = h.offsetHeight;
      if (hh > 0) { PS_H = Math.round(top + hh); setNav({ top, h: hh }) }
    };
    read(); window.addEventListener('resize', read);
    const t = setTimeout(read, 400); // fonts / layout settle hone ke baad ek baar aur
    return () => { window.removeEventListener('resize', read); clearTimeout(t) };
  }, []);

  // active tab ko bar me beech me le aao (mobile par tabs scroll hote hain)
  useEffect(() => {
    const b = tabEls.current[active], c = tabsBox.current; if (!b || !c) return;
    c.scrollTo({ left: b.offsetLeft - c.clientWidth / 2 + b.clientWidth / 2, behavior: 'smooth' });
  }, [active, bar]);

  // NOTE: overflow-x-clip (hidden nahi), taaki sticky kaam kare
  return <section id="platform" style={INTER_STYLE} className={`relative overflow-x-clip px-4 sm:px-6 py-6 md:py-12 bg-brand/[.04] ${SECTION_TYPOGRAPHY}`}>
    <div className="max-w-7xl mx-auto">
      {/* heading: sirf title + subtitle (+ connected areas box) */}
      <div ref={head} className="grid gap-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div className="max-w-4xl">
          <h2 className="mt-4 max-w-3xl text-2xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">
            Collect. Pay Out.
            {/* <span className="text-brand dark:text-mint">Collect. Pay Out. Manage.</span> */}
            <span className="grad-text"> Manage.</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm md:text-lg font-normal leading-relaxed text-mute">
            Dedicated solutions for accepting payments, sending money, and handling your business finances.
          </p>
        </div>
        <div className="hidden md:flex items-center gap-3 rounded-md border border-line/70 bg-card/70 px-4 py-3">
          <div className="flex -space-x-2">
            {PS_LIST.map(({ key, icon: Icon }) => <span key={key} className="w-8 h-8 rounded-md border border-card bg-bg text-brand dark:text-mint grid place-items-center"><Icon size={14} /></span>)}
          </div>
          <span className="text-xs font-bold text-ink">{PS_LIST.length} connected areas</span>
        </div>
      </div>

      {/* tabs bar + panels ek hi parent me (taaki sticky + stack chale). --ps-top = tabs bar ki height + gap */}
      <div ref={wrap} className="mt-8 md:mt-10" style={{ '--ps-top': `${(nav.top + nav.h || (typeof window !== 'undefined' && window.innerWidth >= 1280 ? 76 : 68)) + 16}px` }}>
        {/* anchor + panel ek ke baad ek, bina wrapper ke (wrapper se sticky toot jata hai) */}
        {PS_LIST.flatMap((s, i) => [
          <span key={`a-${s.key}`} id={`ps-${s.key}`} ref={el => { anchors.current[i] = el }} aria-hidden="true" className="block h-0" />,
          <PsPanel key={s.key} s={s} i={i} onStart={open} reg={el => { panels.current[i] = el }} />,
        ])}
      </div>
    </div>

    {/* tabs bar: <body> me portal se (fixed). Isse koi parent ka z-index/transform ise header ke neeche nahi dabata.
        Header ki jagah, usi height me, usse poora dhak leti hai */}
    {typeof document !== 'undefined' && createPortal(
      <div style={{ zIndex: z, height: nav.top + nav.h || undefined, paddingTop: nav.top || undefined }} {...(bar ? {} : { inert: '' })}
        className={`fixed inset-x-0 top-0 ${nav.h ? '' : 'h-[68px] xl:h-[76px]'} bg-card border-b border-line/70 shadow-sm transition-all duration-300 ${bar ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="h-full max-w-7xl mx-auto px-3 sm:px-6 flex items-center justify-between gap-3">
          <div ref={tabsBox} role="tablist" aria-label="Services" className="flex h-full min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {PS_LIST.map((s, i) => <button key={s.key} ref={el => { tabEls.current[i] = el }} role="tab" aria-selected={active === i} onClick={() => psGoTo(s.key, i)}
              className={`shrink-0 whitespace-nowrap h-full px-3 md:px-5 text-[13px] md:text-[15px] font-semibold border-b-[3px] transition-colors ${active === i ? 'border-brand text-ink' : 'border-transparent text-mute hover:text-ink'}`}>{s.nav}</button>)}
          </div>
          <button onClick={open} className="btn-p site-button hidden md:inline-flex shrink-0 !px-5 !py-2.5 !text-sm">Get Started Now<ButtonArrow /></button>
        </div>
      </div>, document.body)}
  </section>;
}
// ───────────── END PLATFORM SHOWCASE ─────────────
