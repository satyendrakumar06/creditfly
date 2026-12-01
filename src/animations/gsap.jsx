import {useEffect,useRef} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {useGSAP} from '@gsap/react';
gsap.registerPlugin(ScrollTrigger,useGSAP);export {gsap,ScrollTrigger,useGSAP};
export const calm=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
// Page-wide scroll motion. Marks: [data-r] reveal, [data-stagger] children stagger, [data-parallax] parallax, [data-float] floating. Re-runs per route and cleans up.
export function useMotion(scope,dep){useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{
 gsap.utils.toArray('[data-r]').forEach(el=>gsap.from(el,{y:30,opacity:0,duration:.8,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:el,start:'top 92%',once:true}}));
 gsap.utils.toArray('[data-stagger]').forEach(p=>gsap.from(p.children,{y:36,opacity:0,duration:.7,stagger:.09,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:p,start:'top 90%',once:true}}));
 gsap.utils.toArray('[data-parallax]').forEach(el=>gsap.to(el,{yPercent:+el.dataset.parallax||-20,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:.6}}));
 if(!matchMedia('(pointer: coarse)').matches)gsap.utils.toArray('[data-float]').forEach((el,i)=>gsap.to(el,{y:i%2?10:-12,duration:2.6+i*.35,repeat:-1,yoyo:true,ease:'sine.inOut'}));
});return()=>mm.revert()},{scope,dependencies:[dep],revertOnUpdate:true})}
// Count up to a number when scrolled into view.
export function Counter({to,prefix='',suffix='',dec=0}){const r=useRef(null);useEffect(()=>{const el=r.current;const o={v:0};const f=v=>prefix+v.toLocaleString('en-IN',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suffix;el.textContent=f(calm()?to:0);if(calm())return;
 const t=gsap.to(o,{v:to,duration:1.6,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 96%',once:true},onUpdate:()=>{el.textContent=f(o.v)}});return()=>{t.scrollTrigger&&t.scrollTrigger.kill();t.kill()}},[to,prefix,suffix,dec]);return <span ref={r}/>}
