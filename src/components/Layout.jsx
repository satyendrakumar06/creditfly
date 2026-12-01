import {useEffect,useRef,useState} from 'react';import {Outlet,useLocation} from 'react-router-dom';import Lenis from 'lenis';import {gsap,ScrollTrigger,useGSAP,useMotion,calm} from '../animations/gsap';import {Navbar,BottomNav} from './Navbar';import Footer from './Footer';import { FinalCTA } from './sections';
let lenis=null;
// App-style launch screen: mobile/tablet only, once per browser session.
function Splash(){const [on,setOn]=useState(()=>{try{return innerWidth<1280&&!sessionStorage.getItem('cf-splash')}catch{return false}});
 useEffect(()=>{if(!on)return;try{sessionStorage.setItem('cf-splash','1')}catch{}const t=setTimeout(()=>setOn(false),calm()?400:1900);return()=>clearTimeout(t)},[on]);
 if(!on)return null;
 return <div className="splash fixed inset-0 z-[100] grid place-items-center xl:hidden grad" aria-hidden="true"><div className="text-center"><div className="splash-icon mx-auto w-28 h-28 rounded-[32px] bg-white grid place-items-center shadow-2xl shadow-black/20"><img src="/logos/creditfly-icon.png" alt="" className="w-20 h-auto"/></div><p className="splash-tag mt-5 text-white text-2xl font-extrabold tracking-tight">Creditfly</p><p className="splash-tag text-white/80 text-sm mt-1">Loans · Payments · Payroll</p></div></div>}
export default function Layout(){const {pathname,hash}=useLocation();const ref=useRef(null);const [menu,setMenu]=useState(false);
 useMotion(ref,pathname);
 useGSAP(()=>{if(!calm())gsap.from('#topbar',{y:-40,opacity:0,duration:.8,ease:'power3.out',delay:.1})},[]);
 useEffect(()=>{// Lenis smooth scroll driven by GSAP's ticker, so ScrollTrigger stays in sync
  if(calm()||matchMedia('(pointer: coarse)').matches)return;lenis=new Lenis({lerp:.1,smoothWheel:true});lenis.on('scroll',ScrollTrigger.update);const tick=t=>lenis.raf(t*1000);gsap.ticker.add(tick);gsap.ticker.lagSmoothing(0);
  return()=>{gsap.ticker.remove(tick);lenis.destroy();lenis=null}},[]);
 useEffect(()=>{if(hash){const t=setTimeout(()=>{const el=document.getElementById(hash.slice(1));if(!el)return;lenis?lenis.scrollTo(el,{offset:-90}):el.scrollIntoView({behavior:'smooth'})},150);return()=>clearTimeout(t)}lenis?lenis.scrollTo(0,{immediate:true}):scrollTo(0,0)},[pathname,hash]);
 useEffect(()=>{const t=setTimeout(()=>ScrollTrigger.refresh(),450);return()=>clearTimeout(t)},[pathname]);
 useEffect(()=>{if(calm()||!matchMedia('(hover:hover)').matches)return;const on=e=>{const b=e.target.closest?.('.btn');if(b)gsap.to(b,{y:-3,scale:1.03,duration:.25,ease:'power2.out',overwrite:'auto'})};const off=e=>{const b=e.target.closest?.('.btn');if(b)gsap.to(b,{y:0,scale:1,duration:.3,ease:'power2.out',overwrite:'auto'})};
  document.addEventListener('mouseover',on);document.addEventListener('mouseout',off);return()=>{document.removeEventListener('mouseover',on);document.removeEventListener('mouseout',off)}},[]);
 return <><a href="#main" className="sr-only focus:not-sr-only fixed z-[110] top-2 left-2 btn-p">Skip to content</a><Splash/><Navbar menu={menu} setMenu={setMenu}/><main id="main" ref={ref} key={pathname} className="page-in"><Outlet/><FinalCTA/></main><Footer/><BottomNav/></>}
