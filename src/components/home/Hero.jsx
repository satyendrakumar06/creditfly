import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { ArrowRight, ChevronRight, Sparkles, X } from 'lucide-react';
import { gsap, useGSAP, calm } from '../../animations/gsap';
import { SERVICES, MENU_SERVICES, soon } from '../../data';
import { useContact } from '../../context/ContactContext';
import { MorphWord } from './MorphWord';
import { MobileHome } from './MobileHome';

// ───────────── HERO (header jitna chauda bowl: content andar, 5 services ek row me, paani jaisi lines) ─────────────
// typewriter me chalne wale phrases (headline ki doosri line)
const WORDS = ['Smarter Lending', 'Seamless Payments', 'Effortless Payroll', 'Unified Finance'];

// bowl ke andar neeche, ek hi row me (horizontal) dikhne wali 5 services (menu wali categories)
const ROW = MENU_SERVICES;
const MOBILE_ROW_NAMES = {
  loans: 'Loans',
  online: 'Online',
  instore: 'In-Store',
  payouts: 'Payouts',
  software: 'Software',
};

// ── settings (apni pasand se badal sakte ho) ──
const FX = {
  color: '0,142,94', // lines ka color (r,g,b)
  alpha: .22,         // lines kitni gehri dikhen (0 se 1)
  gap: 7,             // do lines ke beech doori (px). Chhota = zyada ghani lines
  step: 10,           // line kitni smooth curve banaye (chhota = smooth, par heavy)
  // click
  part: 26,           // click ke neeche lines kitni upar/neeche hatti hain (px)
  reach: 120,         // hatne wale area ka size (px)
  ripple: 7,          // bahar jaati lehron ki height (px)
  speed: 380,         // lehar kitni tezi se faile (px/sec)
  width: 120,         // lehar ki motai (px)
  life: 2.6,          // poora effect kitni der me khatam ho (sec)
  // hover
  hoverPush: 14,      // cursor se lines kitni door jhukti hain (px)
  hoverR: 110,        // hover area ka radius (px)
  trail: 70,          // mouse itne px chalne par ek chhoti lehar chhodta hai
};

// headline ko akshar-akshar todta hai taaki har letter alag animate ho
function Split({ text }) {
  return <>
    <span className="sr-only">{text}</span>
    <span aria-hidden="true">{text.split(' ').map((w, i) =>
      <span key={i} className="inline-block whitespace-nowrap mr-[.28em] last:mr-0">{[...w].map((c, k) => <span key={k} className="ch inline-block will-change-transform">{c}</span>)}</span>)}</span>
  </>;
}

export function Hero() {
  const ref = useRef(null), ov = useRef(null), btn = useRef(null), cv = useRef(null), closeRef = useRef(null);
  const waves = useRef([]), raf = useRef(0), size = useRef({ w: 0, h: 0 });
  const mouse = useRef({ x: 0, y: 0, tx: 0, ty: 0, k: 0, target: 0, lx: -999, ly: -999, lt: 0 });
  const [on, setOn] = useState(false);
  const { open: openContact } = useContact();

  // page khulte hi halka sa reveal (bowl -> letters -> typewriter -> text/button -> services)
  useGSAP(() => {
    if (calm()) return;
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .from('[data-bowl]', { scaleY: .82, opacity: 0, transformOrigin: '50% 0%', duration: 1.1, clearProps: 'transform,opacity' })
      .from('.ch', { yPercent: 120, rotateX: -80, opacity: 0, duration: .9, stagger: .035, ease: 'back.out(1.5)', clearProps: 'transform,opacity' }, '-=.8')
      .from('.tw', { y: 24, opacity: 0, duration: .7, clearProps: 'transform,opacity' }, '-=.4')
      .from('.hs', { y: 22, opacity: 0, duration: .8, stagger: .12, clearProps: 'transform,opacity' }, '-=.5')
      .from('[data-pill]', { y: 20, scale: .9, opacity: 0, duration: .7, stagger: .1, ease: 'back.out(1.4)', clearProps: 'transform,opacity' }, '-=.5');
  }, { scope: ref });

  // ───── water-surface lines: click/hover par paani ki tarah hilti hain (sirf upar-neeche, taaki lines cross na hon) ─────
  const draw = (now) => {
    const c = cv.current; if (!c) return;
    const { w, h } = size.current; if (!w) return;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, w, h);

    // hover: cursor ko smoothly follow + fade in/out
    const m = mouse.current;
    m.k += (m.target - m.k) * .12;
    m.x += (m.tx - m.x) * .18;
    m.y += (m.ty - m.y) * .18;
    const hov = !calm() && m.k > .01;

    const act = calm() ? [] : waves.current
      .map(v => ({ ...v, t: (now - v.t0) / 1000 }))
      .filter(v => v.t >= 0 && v.t < FX.life);

    ctx.lineWidth = 1;
    ctx.strokeStyle = `rgba(${FX.color},${FX.alpha})`;
    ctx.beginPath();
    for (let j = -1, y0 = -FX.gap; y0 <= h + FX.gap; j++, y0 += FX.gap) {
      for (let x = 0; x <= w + FX.step; x += FX.step) {
        // resting shape: paani ki sataah jaisi halki lehar (static)
        let px = x, py = y0 + Math.sin(x * .009 + j * .45) * 3.5;

        // hover: lines cursor se door jhukti hain (sirf vertical)
        if (hov) {
          const dx = px - m.x, dy = py - m.y, d2 = dx * dx + dy * dy;
          py += (dy / Math.sqrt(d2 + 900)) * FX.hoverPush * m.k * Math.exp(-d2 / (FX.hoverR * FX.hoverR));
        }

        // click / trail waves (sirf vertical)
        for (const v of act) {
          const dx = px - v.x, dy = py - v.y, d2 = dx * dx + dy * dy, d = Math.sqrt(d2) || 1, tt = v.t / FX.life;
          // 1) click ke neeche paani hatta hai, phir wapas bharta hai
          let s = (dy / Math.sqrt(d2 + 1600)) * FX.part * Math.sin(Math.PI * tt) ** 2 * Math.exp(-d2 / (FX.reach * FX.reach));
          // 2) bahar ki taraf jaati lehren, samay aur doori ke saath halki hoti hui
          const ph = (d - FX.speed * v.t) / FX.width;
          if (ph > -3 && ph < 3) s += FX.ripple * Math.cos(ph * 2.4) * Math.exp(-ph * ph * .5) * (1 - tt) ** 2 / (1 + d / 260);
          py += s * v.k;
        }
        x === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
      }
    }
    ctx.stroke();
  };

  const loop = (now) => {
    raf.current = 0;
    draw(now);
    waves.current = waves.current.filter(v => now - v.t0 < FX.life * 1000);
    const m = mouse.current;
    if ((waves.current.length || m.target || m.k > .01) && !calm()) raf.current = requestAnimationFrame(loop);
    else draw(now); // effect khatam: lines poori tarah apni jagah par
  };
  const startLoop = () => { if (!raf.current && !calm()) raf.current = requestAnimationFrame(loop) };
  const addWave = (x, y, k = 1, delay = 0) => {
    waves.current.push({ x, y, k, t0: performance.now() + delay });
    if (waves.current.length > 8) waves.current.shift();
    startLoop();
  };

  useEffect(() => {
    const c = cv.current; if (!c) return;
    const fit = () => {
      const r = c.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = r.width * dpr; c.height = r.height * dpr;
      c.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
      size.current = { w: r.width, h: r.height }; draw(performance.now());
    };
    fit(); const ro = new ResizeObserver(fit); ro.observe(c);
    return () => { ro.disconnect(); cancelAnimationFrame(raf.current); raf.current = 0 };
  }, []);

  // hero me kahin bhi click (button/link/dialog ko chhod kar)
  const onBg = e => {
    if (on || calm() || e.target.closest('button,a,[role="dialog"]')) return;
    const r = cv.current.getBoundingClientRect();
    addWave(e.clientX - r.left, e.clientY - r.top, 1);
  };

  // hover: mouse ke saath paani jhukta hai (touch par band)
  const onMove = e => {
    if (on || calm() || e.pointerType !== 'mouse' || !cv.current) return;
    const r = cv.current.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top, m = mouse.current;
    if (m.target === 0) { m.x = x; m.y = y; } // pehli entry par jump nahi
    m.tx = x; m.ty = y; m.target = 1;
    // chalte waqt chhoti lehron ka trail
    const now = performance.now();
    if (Math.hypot(x - m.lx, y - m.ly) > FX.trail && now - m.lt > 90) {
      m.lx = x; m.ly = y; m.lt = now;
      addWave(x, y, .3);
    }
    startLoop();
  };
  const onLeave = () => { mouse.current.target = 0; mouse.current.lx = -999; startLoop(); };

  // ───── Get Started: button se poori screen par circular reveal ─────
  const toggle = (go) => {
    setOn(go);
    if (go) onLeave(); // overlay khulte hi hover band
    if (calm()) { gsap.set(ov.current, { autoAlpha: go ? 1 : 0, clipPath: 'none' }); return }
    const cr = cv.current.getBoundingClientRect(), b = btn.current.getBoundingClientRect();
    const x = b.left + b.width / 2, y = b.top + b.height / 2, R = Math.hypot(window.innerWidth, window.innerHeight);
    const from = `circle(0px at ${x}px ${y}px)`, to = `circle(${R}px at ${x}px ${y}px)`;
    if (go) {
      addWave(x - cr.left, y - cr.top, 1); // button se bhi paani hatta hai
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

  return <section ref={ref} className="relative isolate overflow-hidden">
    {/* hero stage: onClick/hover yahin, taaki overlay (portal) ke events yahan na aayen */}
    <div onClick={onBg} onPointerMove={onMove} onPointerLeave={onLeave} className="relative pt-28 md:pt-32 pb-24 md:pb-14 md:min-h-[640px]">
      {/* bowl ka box: desktop pe bilkul header ki width (max-w-7xl, header jaisa hi side gap). mobile pe screen se chauda */}
      <div className="absolute top-0 bottom-7 left-1/2 -translate-x-1/2 w-[165vw] md:w-[calc(100%-3rem)] md:max-w-7xl">
        {/* bowl: half-circle (curve neeche), andar paani jaisi lines, rim par halka brand glow */}
        <div data-bowl aria-hidden="true" className="absolute inset-0 overflow-hidden border border-t-0 border-brand/25 pointer-events-none"
          style={{
            borderRadius: '0 0 50% 50% / 0 0 100% 100%',
            background: 'linear-gradient(to bottom, rgb(var(--card)) 55%, rgba(0,142,94,.10))',
            boxShadow: '0 14px 50px -18px rgba(0,142,94,.45)',
          }}>
          <canvas ref={cv} className="absolute inset-0 w-full h-full"
            style={{ WebkitMaskImage: 'radial-gradient(ellipse 80% 100% at 50% 0%, #000 40%, transparent 100%)', maskImage: 'radial-gradient(ellipse 80% 100% at 50% 0%, #000 40%, transparent 100%)' }} />
        </div>
      </div>

      {/* bowl ke andar: headline + text + button + 5 services (horizontal) */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h1 className="hero-heading text-[30px] leading-[1.08] sm:text-5xl lg:text-[56px] 2xl:text-[64px] font-extrabold tracking-tight">
          <span className="block overflow-hidden pb-2 leading-[1.2]"><Split text="One Platform." /></span>
          {/* typewriter line: screen reader ko poori line milti hai */}
          <span className="tw block pb-3">
            <span className="block pb-1">
              <span className="sr-only">Three Powerful Financial Solutions.</span>
              <MorphWord words={WORDS} />
            </span>
          </span>
        </h1>
        <p className="hs mt-3 md:mt-4 text-[15px] leading-relaxed md:text-lg text-mute max-w-2xl mx-auto">From digital lending to seamless payments and smarter payroll, Creditfly brings your entire financial ecosystem together in one beautifully simple platform.</p>
        <div className="hs mt-6 md:mt-7">
          <button ref={btn} onClick={() => toggle(true)} aria-expanded={on} aria-haspopup="dialog" className="btn-p !py-3.5 !px-8">
            <span className="flex items-center gap-1">Get Started <ChevronRight size={16} /></span>
          </button>
        </div>

        {/* 5 services ek hi row me (horizontal). Chhote screen par wrap ho jaati hain */}
        <div className="mt-7 md:mt-9 flex flex-wrap lg:flex-nowrap items-stretch justify-center gap-2 sm:gap-3">
          {ROW.map(s => <Link key={s.key} to={soon(s.slug)} aria-label={s.nav} className="group">
            <span data-pill className="h-full flex items-center gap-2.5 rounded-2xl glass glass-strong pl-2 pr-4 py-2 shadow-lg shadow-brand/10 transition-transform duration-300 group-hover:-translate-y-1">
              <span className="w-9 h-9 md:w-10 md:h-10 shrink-0 rounded-xl grid place-items-center text-white bg-gradient-to-br from-brand to-mint"><s.icon size={18} /></span>
              <b className="text-[11px] md:text-sm leading-tight whitespace-nowrap"><span className="md:hidden">{MOBILE_ROW_NAMES[s.key]}</span><span className="hidden md:inline">{s.nav}</span></b>
            </span>
          </Link>)}
        </div>
      </div>
    </div>

    <div className="relative z-10 px-4 sm:px-6 pt-4 pb-6"><MobileHome /></div>

    {/* Get Started layer: portal me, poori screen par (upar-neeche se katta nahi, zarurat par scroll hota hai) */}
    {typeof document !== 'undefined' && createPortal(
      <div ref={ov} role="dialog" aria-modal="true" aria-label="Choose a Creditfly solution" onClick={() => toggle(false)}
        style={{ opacity: 0, visibility: 'hidden' }}
        className="fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-card/75 backdrop-blur-2xl">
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
                <Link to="/#divisions" onClick={() => toggle(false)} className="btn-p !py-3">Explore Solutions <ArrowRight size={16} /></Link>
                <button onClick={() => { toggle(false); openContact() }} className="btn-g !py-3">Contact Us</button>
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
                <span className="w-10 h-10 shrink-0 rounded-full border border-line grid place-items-center text-mute transition-all duration-300 group-hover:bg-brand group-hover:border-brand group-hover:text-white group-hover:translate-x-1"><ArrowRight size={18} /></span>
                <span aria-hidden="true" className="absolute left-0 -bottom-px h-px w-0 bg-gradient-to-r from-brand to-mint transition-all duration-500 group-hover:w-full" />
              </Link>)}
            </div>
          </div>
        </div>
      </div>, document.body)}
  </section>
}