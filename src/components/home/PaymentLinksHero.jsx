import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ChevronRight, Home, Link2, Receipt, BarChart3, Settings, Send } from 'lucide-react';
import { gsap, calm } from '../../animations/gsap';
import { SERVICES, soon } from '../../data';
import { useContact } from '../../context/ContactContext';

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
  return <section className="relative isolate overflow-hidden pt-28 md:pt-36 pb-16 md:pb-24">
    <div aria-hidden="true" className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-mint/25 blur-3xl pointer-events-none" />
    <div aria-hidden="true" className="absolute top-40 -right-24 w-[380px] h-[380px] rounded-full bg-brand/15 blur-3xl pointer-events-none" />
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[.9fr_1.1fr] gap-12 lg:gap-8 items-center">
      <div>
        <span className="chip"><Link2 size={13} />Payment Links</span>
        <h1 className="hero-heading mt-4 text-4xl sm:text-5xl xl:text-[56px] font-extrabold tracking-tight leading-[1.08]">Collect Payments with <span className="grad-text">One Simple Link</span></h1>
        <p className="mt-4 text-mute text-base md:text-lg max-w-lg leading-relaxed">Create a payment link in seconds and share it on WhatsApp or SMS. Customers pay by UPI, card or net banking, with no website or app needed.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link to={soon(pay.slug)} className="btn-p !py-3.5 !px-8">Get Started <ChevronRight size={16} /></Link>
          <button onClick={open} className="group inline-flex items-center gap-1 font-extrabold text-brand">Contact Sales <ChevronRight size={16} className="transition-transform group-hover:translate-x-1" /></button>
        </div>
        <ul className="mt-10 grid sm:grid-cols-2 gap-x-6 gap-y-3 max-w-md text-sm font-semibold">{['Links in seconds', 'Share on WhatsApp or SMS', 'Live payment tracking', 'UPI, card and net banking'].map(t => <li key={t} className="flex items-center gap-2.5"><span className="w-5 h-5 shrink-0 rounded-full grad grid place-items-center text-white"><Check size={12} strokeWidth={3} /></span>{t}</li>)}</ul>
      </div>
      <PaymentLinkDemo />
    </div>
  </section>
}
// ───────────── END PAYMENT LINKS HERO ─────────────
