import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { SVC, MENU, MENU_SERVICES, menuKeyFor, soon } from '../data';
import { MENU_FEATURES } from '../menuFeatures';
import ButtonArrow from './ButtonArrow';

const KEYS = MENU_SERVICES.map(s => s.key);

export default function ServiceTabs({ open }) {
  const { pathname } = useLocation();
  const fromPath = () => menuKeyFor(pathname) || KEYS[0];

  const [active, setActive] = useState(fromPath);
  const pane = useRef(null);
  const side = useRef(null);
  const first = useRef(true);
  const tabs = useRef([]);

  // Menu khulne par current page wali category active ho, warna Loans
  useEffect(() => { if (open) setActive(fromPath()); }, [open, pathname]);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (pane.current) gsap.fromTo(pane.current.querySelectorAll('a'), { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: .3, stagger: .04, ease: 'power2.out', overwrite: true });
    if (side.current) gsap.fromTo(side.current.children, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .35, stagger: .07, ease: 'power2.out', overwrite: true });
  }, [active]);

  const onKey = (e, i) => {
    const next = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
    if (!next) return;
    e.preventDefault();
    const n = (i + next + KEYS.length) % KEYS.length;
    setActive(KEYS[n]); tabs.current[n]?.focus();
  };

  const svc = MENU[active];
  const theme = SVC.loans; // sabhi tabs ke liye loans wala color
  const F = MENU_FEATURES[active]?.feature;

  // Links 2 columns me, column-wise flow
  const links = svc.links;
  const rows = Math.ceil(links.length / 2);

  // Icon bina background ke, hover par halka highlight
  const renderLink = ([title, Icon, slug]) => (
    <Link
      key={slug}
      role="menuitem"
      to={soon(slug)}
      className="group flex items-center gap-3 rounded-xl px-2 py-3 hover:bg-brand/10 transition-colors duration-200"
    >
      <Icon size={20} className="shrink-0 text-brand dark:text-mint" />
      <b className="min-w-0 flex-1 text-[13px] leading-tight">{title}</b>
      <ArrowRight size={14} className="shrink-0 opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0 transition-all hidden md:block" />
    </Link>
  );

  return (
    <div
      className={`fixed inset-x-3 top-[72px] md:absolute md:inset-x-auto md:top-full md:left-1/2 md:-translate-x-1/2 md:ml-16 md:w-[1100px] md:max-w-[calc(100vw-24px)] md:pt-3 transition-all duration-300 origin-top ${open ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'}`}
    >
      <div
        className="rounded-[24px] md:rounded-[28px] p-2 md:p-3 border border-brand/20 backdrop-blur-xl shadow-2xl grid grid-cols-1 md:grid-cols-[220px_1fr_290px] gap-2 md:gap-3 max-h-[calc(100vh-96px)] overflow-y-auto"
        style={{ background: 'rgb(var(--card) / 0.98)' }}
      >
        {/* Tabs (compact): mobile = horizontal scroll row, desktop = vertical list */}
        <div role="tablist" aria-label="Services" aria-orientation="vertical" className="flex md:flex-col gap-1.5 overflow-x-auto md:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {MENU_SERVICES.map((s, i) => {
            const Icon = s.icon; const on = active === s.key;
            return (
              <button
                key={s.key}
                ref={el => tabs.current[i] = el}
                role="tab"
                id={`svc-tab-${s.key}`}
                aria-selected={on}
                aria-controls="svc-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(s.key)}
                onKeyDown={e => onKey(e, i)}
                className={`group shrink-0 w-[92px] md:w-auto flex flex-col md:flex-row items-center gap-1.5 md:gap-2.5 rounded-2xl px-2 py-2.5 md:px-3 md:py-3.5 text-center md:text-left transition-all duration-200 ${on ? `text-white bg-gradient-to-br ${theme.g}` : 'hover:bg-brand/10'}`}
              >
                <Icon size={20} className={`shrink-0 ${on ? 'text-white' : 'text-brand dark:text-mint'}`} />
                <b className="min-w-0 md:flex-1 text-[10px] md:text-[12px] leading-tight">{s.nav}</b>
                <ChevronRight size={14} className={`hidden md:block transition-all ${on ? 'opacity-90 translate-x-0' : 'opacity-0 -translate-x-1 group-hover:opacity-50 group-hover:translate-x-0'}`} />
              </button>
            );
          })}
        </div>

        {/* Middle: poora panel (heading + links + Explore all) ek box me. Vertical borders hata diye */}
        {/* <div
          role="tabpanel"
          id="svc-panel"
          aria-labelledby={`svc-tab-${active}`}
          className="min-w-0 flex flex-col rounded-2xl md:rounded-3xl border border-brand/20 bg-transparent p-3 md:p-5"
        >
          <span className="hidden md:block px-2 pb-2 text-[11px] font-extrabold tracking-[.18em] uppercase text-mute">{svc.nav}</span>
          <div
            ref={pane}
            style={{ '--r': rows }}
            className="grid grid-cols-1 md:grid-cols-2 md:grid-flow-col gap-x-2 gap-y-1 flex-1 content-start md:[grid-template-rows:repeat(var(--r),auto)]"
          >
            {links.map(renderLink)}
          </div>
          <Link to={soon(svc.slug)} className={`site-button mt-auto pt-4 px-2 inline-flex items-center gap-1.5 text-sm font-bold ${theme.txt}`}>Explore all {svc.nav}<ButtonArrow /></Link>
        </div> */}
        <div
          role="tabpanel"
          id="svc-panel"
          aria-labelledby={`svc-tab-${active}`}
          className="relative min-w-0 flex flex-col rounded-2xl md:rounded-3xl border border-brand/20 bg-transparent p-3 md:p-5"
        >
          <span className="hidden md:block md:absolute md:top-5 md:left-7 text-[11px] font-extrabold tracking-[.18em] uppercase text-mute">{svc.nav}</span>
          <div
            ref={pane}
            style={{ '--r': rows }}
            className="grid grid-cols-1 md:grid-cols-2 md:grid-flow-col gap-x-2 gap-y-1 flex-1 content-center md:py-10 md:[grid-template-rows:repeat(var(--r),auto)]"
          >
            {links.map(renderLink)}
          </div>
          <Link to={soon(svc.slug)} className={`site-button mt-3 px-2 inline-flex items-center gap-1.5 text-sm font-bold md:absolute md:bottom-5 md:left-5 md:mt-0 ${theme.txt}`}>Explore all {svc.nav}<ButtonArrow /></Link>
        </div>

        {/* Right: featured card box me (image box + text + button). No glow, no shadow. Sirf desktop par */}
        {F && (
          <aside ref={side} aria-label={`${svc.nav} highlights`} className="hidden md:flex flex-col min-w-0">
            <Link
              role="menuitem"
              to={soon(F.slug)}
              className="group flex-1 flex flex-col overflow-hidden rounded-3xl border border-brand/20 bg-transparent hover:border-brand/40 transition-colors duration-300"
            >
              {/* Image box */}
              {F.img && (
                <div className="h-24 mt-3 mx-2 flex items-center justify-center overflow-hidden">
                  <img
                    src={F.img}
                    alt={F.title}
                    loading="lazy"
                    className="h-full w-auto max-w-[60%] object-contain p-1 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              )}

              {/* Text + CTA */}
              <div className="px-4 pb-4 pt-2 flex-1 flex flex-col">
                <span className="text-[11px] font-extrabold tracking-[.18em] uppercase text-brand dark:text-mint">Featured</span>
                <h4 className="mt-1 text-[14px] font-extrabold leading-tight">{F.title}</h4>
                <p className="mt-1.5 text-[12px] text-mute leading-snug flex-1 line-clamp-3">{F.desc}</p>
                <span className={`site-button mt-4 self-start inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-br ${theme.g}`}>
                  {F.cta}<ButtonArrow />
                </span>
              </div>
            </Link>
          </aside>
        )}
      </div>
    </div>
  );
}