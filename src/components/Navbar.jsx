import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Sun, Moon, Home, Menu, X, ChevronDown, ArrowRight, MessageCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useContact } from '../context/ContactContext';
import ButtonArrow from './ButtonArrow';
import { NAV, SVC, MENU, MENU_SERVICES, menuKeyFor, soon, svcActive } from '../data'; import { Logo } from './ui';
import ServiceTabs from './ServiceTabs';
export function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme(); const d = theme === 'dark';
  return <button onClick={toggle} aria-label={d ? 'Switch to light mode' : 'Switch to dark mode'} aria-pressed={d} className={`relative w-10 h-10 rounded-full glass grid place-items-center overflow-hidden hover:border-brand active:scale-90 transition-transform ${className}`}><Sun size={18} className={`absolute transition-all duration-500 ${d ? 'rotate-90 scale-0 opacity-0' : 'text-amber-500'}`} /><Moon size={18} className={`absolute transition-all duration-500 ${d ? 'text-mint' : '-rotate-90 scale-0 opacity-0'}`} /></button>
}
const IconBoxS = ({ s, size = 'w-11 h-11', is = 19 }) => <span className={`ic ${size} shrink-0 rounded-2xl bg-gradient-to-br ${s.g} text-white grid place-items-center shadow-lg shadow-black/10`}><s.icon size={is} /></span>;
function Mega({ s, open }) {
  return <div role="menu" aria-label={s.nav} className={`absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px] transition-all duration-300 origin-top ${open ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'}`}><div className="glass glass-strong rounded-[28px] p-2.5 shadow-2xl grid grid-cols-[.9fr_1.4fr] gap-2.5">
    <div className={`relative overflow-hidden rounded-3xl p-5 text-white bg-gradient-to-br ${s.g} flex flex-col`}><div className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full bg-white/20 blur-2xl" /><span className="w-11 h-11 rounded-2xl bg-white/20 grid place-items-center"><s.icon size={22} /></span><h3 className="mt-4 text-lg font-extrabold leading-tight">{s.name}</h3><p className="mt-1.5 text-sm text-white/85 flex-1">{s.mega.blurb}</p><Link role="menuitem" to={soon(s.slug)} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold">Explore all<ArrowRight size={15} /></Link></div>
    <div className="grid gap-0.5 content-start">{s.mega.links.map(([t, d, I, sl]) => <Link role="menuitem" key={sl} to={soon(sl)} className="group flex items-center gap-3 rounded-2xl p-2.5 hover:bg-brand/10 transition-colors"><span className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${s.tint}`}><I size={18} /></span><span className="min-w-0"><b className="block text-sm">{t}</b><span className="block text-xs text-mute truncate">{d}</span></span><ArrowRight size={14} className="ml-auto opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0 transition-all" /></Link>)}</div></div></div>
}

// Mobile drawer: Services accordion, 5 category tabs (horizontal scroll) + unki sub-categories.
function MobileServices({ open, onToggle, pathname }) {
  const fromPath = () => menuKeyFor(pathname) || MENU_SERVICES[0].key;
  const [tab, setTab] = useState(fromPath);
  useEffect(() => { setTab(fromPath()) }, [pathname]);
  const sv = MENU[tab]; const theme = SVC.loans;
  return <div className="glass rounded-2xl overflow-hidden">
    <button onClick={onToggle} aria-expanded={open} className="w-full flex items-center gap-3 px-4 py-3.5 font-bold text-left"><IconBoxS s={SVC.services} size="w-9 h-9" is={17} />Services<ChevronDown size={16} className={`ml-auto transition-transform ${open ? 'rotate-180' : ''}`} /></button>
    <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}><div className="overflow-hidden"><div className="px-2 pb-3">
      <div role="tablist" aria-label="Services" className="flex gap-1.5 mb-2 overflow-x-auto snap-x pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MENU_SERVICES.map(s => {
          const I = s.icon; const on = tab === s.key;
          return <button key={s.key} role="tab" aria-selected={on} onClick={() => setTab(s.key)} className={`snap-start shrink-0 w-[92px] flex flex-col items-center gap-1.5 rounded-2xl px-1.5 py-2.5 text-center transition-all ${on ? `text-white shadow-lg bg-gradient-to-br ${theme.g}` : 'bg-brand/5 active:bg-brand/10'}`}>
            <I size={20} className={on ? 'text-white' : 'text-brand dark:text-mint'} />
            <b className="text-[11px] leading-tight">{s.nav}</b></button>
        })}
      </div>
      <div role="tabpanel">{sv.links.map(([t, I, sl]) => <Link key={sl} to={soon(sl)} className="flex items-center gap-3 rounded-xl px-2 py-2.5 active:bg-brand/10">
        <I size={18} className="shrink-0 text-brand dark:text-mint" />
        <b className="min-w-0 text-sm">{t}</b></Link>)}</div>
    </div></div></div></div>
}

export function Navbar({ menu, setMenu }) {
  const [s, setS] = useState(false); const [onHero, setOnHero] = useState(false); const [mega, setMega] = useState(null); const [acc, setAcc] = useState(null); const { pathname } = useLocation(); const { open: contact } = useContact(); const t = useRef(); const wrap = useRef(null);
  useEffect(() => { const f = () => { setS(scrollY > 12); const h = document.querySelector('[data-hero]'); setOnHero(!!h && h.getBoundingClientRect().bottom > 80) }; f(); addEventListener('scroll', f, { passive: true }); addEventListener('resize', f); return () => { removeEventListener('scroll', f); removeEventListener('resize', f) } }, [pathname]);
  useEffect(() => { setMega(null); setMenu(false) }, [pathname, setMenu]);
  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; return () => { document.body.style.overflow = '' } }, [menu]);
  useEffect(() => { const k = e => { if (e.key === 'Escape') { setMega(null); setMenu(false) } }; const c = e => { if (wrap.current && !wrap.current.contains(e.target)) setMega(null) }; addEventListener('keydown', k); addEventListener('pointerdown', c); return () => { removeEventListener('keydown', k); removeEventListener('pointerdown', c) } }, [setMenu]);
  const cls = a => `px-3 py-2 text-[13px] 2xl:text-sm font-semibold rounded-full transition-colors flex items-center gap-1 whitespace-nowrap ${a ? 'text-brand bg-brand/10' : 'text-mute hover:text-ink hover:bg-brand/5'}`;
  const active = k => k === 'services' ? !!menuKeyFor(pathname) : svcActive(k, pathname);
  return <><header id="topbar" className={`fixed top-0 inset-x-0 z-50 px-3 sm:px-6 ${onHero ? 'dark text-white' : ''}`} style={{ paddingTop: 'calc(env(safe-area-inset-top) + .5rem)' }}>
    <div ref={wrap} className={`relative mx-auto max-w-7xl h-14 lg:h-16 rounded-2xl glass flex items-center gap-3 px-3 lg:px-5 ${s ? 'glass-strong shadow-xl' : ''}`}>
      <Link to="/" aria-label="Creditfly home" className="shrink-0"><Logo dark={onHero} /></Link>
      <nav className="hidden lg:flex items-center gap-0.5 lg:absolute lg:left-1/2 lg:-translate-x-1/2" aria-label="Main">{NAV.map(it => it.mega ? <div key={it.n} className="relative" onMouseEnter={() => { clearTimeout(t.current); setMega(it.mega) }} onMouseLeave={() => { t.current = setTimeout(() => setMega(null), 140) }}><button aria-haspopup="menu" aria-expanded={mega === it.mega} onClick={() => setMega(mega === it.mega ? null : it.mega)} className={cls(active(it.mega) || mega === it.mega)}>{it.n}<ChevronDown size={14} className={`transition-transform duration-300 ${mega === it.mega ? 'rotate-180' : ''}`} /></button>{it.mega === 'services' ? <ServiceTabs open={mega === it.mega} /> : <Mega s={SVC[it.mega]} open={mega === it.mega} />}</div> : it.contact ? <button key={it.n} onClick={contact} className={cls(false)}>{it.n}</button> : <NavLink key={it.n} to={it.p} end className={({ isActive }) => cls(isActive)}>{it.n}</NavLink>)}</nav>
      <div className="ml-auto flex items-center gap-2"><ThemeToggle /><button onClick={contact} className="hidden lg:inline-flex btn-p site-button !py-2.5">Contact Us<ButtonArrow /></button><button onClick={() => setMenu(true)} aria-label="Open menu" aria-expanded={menu} className="lg:hidden w-10 h-10 rounded-full glass grid place-items-center active:scale-90 transition-transform"><Menu size={19} /></button></div></div></header>
    <div className={`lg:hidden fixed inset-0 z-[70] ${menu ? '' : 'pointer-events-none'}`} aria-hidden={!menu}><div onClick={() => setMenu(false)} className={`absolute inset-0 bg-night/55 backdrop-blur-sm transition-opacity duration-300 ${menu ? 'opacity-100' : 'opacity-0'}`} />
      <div role="dialog" aria-modal="true" aria-label="Menu" data-lenis-prevent className={`absolute right-0 top-0 bottom-0 w-[88%] max-w-sm glass glass-strong !rounded-r-none rounded-l-[28px] p-5 overflow-y-auto transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${menu ? 'translate-x-0' : 'translate-x-full'}`} style={{ paddingTop: 'calc(env(safe-area-inset-top) + 1.25rem)', paddingBottom: 'calc(env(safe-area-inset-bottom) + 1.25rem)' }}>
        <div className="flex items-center justify-between mb-5"><Logo /><button onClick={() => setMenu(false)} aria-label="Close menu" className="w-10 h-10 rounded-full glass grid place-items-center"><X size={18} /></button></div>
        <nav className="grid gap-2" aria-label="Menu"><NavLink to="/" end className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3.5 font-bold ${isActive ? 'bg-brand/10 text-brand' : 'glass'}`}><Home size={18} />Home</NavLink>
          <MobileServices open={acc === 'services'} onToggle={() => setAcc(acc === 'services' ? null : 'services')} pathname={pathname} />
          {NAV.filter(i => i.p && i.p !== '/').map(i => <NavLink key={i.n} to={i.p} className={({ isActive }) => `flex items-center justify-between rounded-2xl px-4 py-3.5 font-bold ${isActive ? 'bg-brand/10 text-brand' : 'glass'}`}>{i.n}<ArrowRight size={15} className="opacity-40" /></NavLink>)}</nav>
        <button onClick={() => { setMenu(false); contact() }} className="btn-p site-button w-full mt-5 !py-3.5"><MessageCircle size={16} />Contact Us<ButtonArrow /></button></div></div></>
}
export function BottomNav() {
  const { pathname } = useLocation(); const [openService, setOpenService] = useState(null);
  useEffect(() => { setOpenService(null) }, [pathname]);
  const activeService = menuKeyFor(pathname);
  const selectedService = MENU_SERVICES.find(service => service.key === openService);
  const MOBILE_SERVICE_NAMES = {
    loans: 'Loans',
    online: 'Online',
    instore: 'In-Store',
    payouts: 'Payouts',
    software: 'Software',
  };
  return <>
    {selectedService && <div id="mobile-service-options" role="region" aria-label={`${selectedService.nav} pages`} className="lg:hidden fixed inset-x-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-40 max-h-[calc(100dvh-120px)] overflow-y-auto rounded-2xl border border-brand/20 glass glass-strong p-3 shadow-2xl">
      <div className="mb-2 flex items-center justify-between px-1">
        <h2 className="text-sm font-extrabold">{selectedService.nav}</h2>
        <button type="button" onClick={() => setOpenService(null)} aria-label="Close service options" className="grid h-8 w-8 place-items-center rounded-full hover:bg-brand/10"><X size={16} /></button>
      </div>
      <div className="grid gap-1">
        {selectedService.links.map(([label, Icon, slug]) => <Link key={slug} to={soon(slug)} onClick={() => setOpenService(null)} className="flex min-h-11 items-center gap-3 rounded-xl px-2.5 py-2 hover:bg-brand/10">
          <Icon size={18} className="shrink-0 text-brand dark:text-mint" />
          <span className="min-w-0 flex-1 text-sm font-semibold">{label}</span>
          <ArrowRight size={14} className="shrink-0 text-mute" />
        </Link>)}
      </div>
    </div>}
    <nav aria-label="Main services" className="lg:hidden fixed bottom-2 inset-x-2 z-50 h-[58px] rounded-[20px] glass glass-strong grid grid-cols-5 items-stretch shadow-2xl" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
      {MENU_SERVICES.map(service => {
        const Icon = service.icon;
        const active = activeService === service.key;
        const expanded = openService === service.key;
        return <button key={service.key} type="button" aria-expanded={expanded} aria-controls={expanded ? 'mobile-service-options' : undefined} aria-pressed={active} onClick={() => setOpenService(expanded ? null : service.key)} className={`relative flex min-w-0 flex-col items-center justify-center gap-1 px-0.5 py-1.5 text-center text-[8px] font-semibold leading-[1.05] whitespace-nowrap transition-colors active:scale-95 ${active || expanded ? 'text-brand dark:text-mint' : 'text-mute'}`}>
          {(active || expanded) && <span className="tab-pill" />}
          <Icon size={19} strokeWidth={active || expanded ? 2.5 : 2} className="relative shrink-0" />
          <span className="relative block max-w-full truncate">{MOBILE_SERVICE_NAMES[service.key]}</span>
        </button>;
      })}
    </nav>
  </>;
}