import { Link } from 'react-router-dom'; import { Facebook, Linkedin, Github, Instagram, Building2 } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import ButtonArrow from './ButtonArrow';
import { MENU_SERVICES, SOCIAL, soon } from '../data'; import { useContact } from '../context/ContactContext';
const ICONS = [['facebook', Facebook, 'Facebook'], ['twitter', FaXTwitter, 'X'], ['linkedin', Linkedin, 'LinkedIn'], ['instagram', Instagram, 'Instagram']];
const LEGAL = [['Privacy Policy', 'privacy'], ['Terms & Conditions', 'terms'], ['Disclaimers', 'disclaimer'], ['Refunds', 'refunds'], ['Grievance', 'grievance']];
// footer link: chhota dot + text, hover par dot bada aur text white
const FL = 'group inline-flex items-center gap-2 text-[13.5px] text-white/60 hover:text-white transition-colors';
const Dot = () => <span aria-hidden="true" className="w-1 h-1 rounded-full bg-brand/70 transition-transform duration-300 group-hover:scale-[2] group-hover:bg-mint" />;
// column heading: icon (halke green box me) + title
const Head = ({ icon: I, children }) => <b className="flex items-center gap-2.5 text-sm font-bold">
  <span className="w-7 h-7 rounded-lg grid place-items-center bg-brand/15 text-mint shrink-0"><I size={15} /></span>{children}
</b>;

export default function Footer() {
  const { open } = useContact();
  return <footer className="relative bg-night text-white pt-16 pb-[calc(7.5rem+env(safe-area-inset-bottom))] xl:pb-10 overflow-hidden rounded-t-[32px] md:rounded-t-[48px]">
    {/* background glow + bada faded "Creditfly" watermark */}
    <div aria-hidden="true" className="absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-64 rounded-full bg-brand/25 blur-3xl pointer-events-none" />
    <div aria-hidden="true" className="absolute -bottom-24 -right-16 w-72 h-72 rounded-full bg-violet-500/10 blur-3xl pointer-events-none" />
    <span aria-hidden="true" className="pointer-events-none select-none absolute inset-x-0 -bottom-[2.5vw] block text-center text-[17vw] leading-none font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/[.07] to-transparent">Creditfly</span>

    <div className="relative max-w-7xl mx-auto px-5 sm:px-6">
      {/* top: brand (left) + contact & social (right) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="max-w-md">
          <img src="/logos/creditfly-horizontal-dark.png" alt="Creditfly" className="h-10 w-auto" width="160" height="48" loading="lazy" />
          <p className="mt-4 text-sm text-white/65 leading-relaxed">One platform for digital lending, seamless payments and smarter payroll — the entire financial ecosystem, together.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          <div className="flex gap-2.5">{ICONS.map(([k, I, l]) => SOCIAL[k]
            ? <a key={k} href={SOCIAL[k]} target="_blank" rel="noreferrer" aria-label={l} className="social-link w-10 h-10 rounded-full border border-white/10 bg-white/5 grid place-items-center"><I size={17} /></a>
            : <span key={k} aria-hidden="true" className="social-link w-10 h-10 rounded-full border border-white/5 bg-white/[.03] grid place-items-center text-white/35"><I size={17} /></span>)}</div>
          {/* <button onClick={open} className="btn-p site-button">Contact Us<ButtonArrow /></button> */}
        </div>
      </div>

      <div aria-hidden="true" className="my-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      {/* links: 5 service columns + Company, poori width me */}
      <nav aria-label="Footer" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-10">
        {MENU_SERVICES.map(s => <div key={s.key} className="min-w-0">
          <Link to={soon(s.slug)} className="hover:text-mint transition-colors"><Head icon={s.icon}>{s.nav}</Head></Link>
          <ul className="mt-4 space-y-2.5">{s.links.map(([t, , sl]) => <li key={sl}><Link className={FL} to={soon(sl)}><Dot />{t}</Link></li>)}</ul>
        </div>)}
        <div className="min-w-0">
          <div className="transition-colors hover:text-mint"><Head icon={Building2}>Company</Head></div>
          <ul className="mt-4 space-y-2.5">
            <li><Link className={FL} to="/about"><Dot />About Us</Link></li>
            <li><button onClick={open} className={FL}><Dot />Contact</button></li>
          </ul>
        </div>
      </nav>

      {/* bottom bar: copyright + legal + CIN */}
      <div className="mt-14 pt-6 border-t border-white/10 text-xs text-white/50 flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
        <span>© {new Date().getFullYear()} Creditfly Technologies Pvt. Ltd. All rights reserved.</span>
        <span className="flex flex-wrap gap-x-4 gap-y-2">{LEGAL.map(([t, k]) => <Link key={k} className="hover:text-mint transition-colors" to={soon(k)}>{t}</Link>)}</span>
        <span className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/60">CIN: U51109WB2005PTC104854</span>
      </div>
    </div>
  </footer>
}