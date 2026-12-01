import { useEffect, useRef } from 'react';
import { gsap, calm } from '../../animations/gsap';

// letter-flip morph (accosis jaisa): har akshar left se right ek-ek karke patla hota hai (scaleX -> 0),
// naya akshar bankar wapas chauda hota hai. Akshar absolute + transform(x) se chalte hain aur box ki width
// ek hi tween me badalti hai, isliye page/layout hilta nahi aur word smoothly slide hokar center me rehta hai.
export function MorphWord({ words }) {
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
      sp.className = 'absolute top-0 left-0 inline-block bg-gradient-to-r from-brand to-mint bg-clip-text text-transparent pb-[.12em]';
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
