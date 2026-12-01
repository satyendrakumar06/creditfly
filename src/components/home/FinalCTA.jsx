import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useContact } from '../../context/ContactContext';
import { Deco3D } from './Deco3D';

export function FinalCTA() {
  const { open } = useContact(); return <section className="px-4 sm:px-6 py-8 md:py-16"><div data-r className="relative max-w-6xl mx-auto rounded-[32px] md:rounded-[44px] overflow-hidden grad text-white text-center px-5 py-14 md:py-20" style={{ backgroundSize: '200% 200%', animation: 'gshift 10s ease infinite' }}><style>{`@keyframes gshift{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}`}</style>
    <div className="absolute inset-0 opacity-65"><Deco3D variant="network" count={3} /></div><div data-float className="absolute -top-10 -left-10 w-48 h-48 rounded-full bg-white/15 blur-2xl" /><div data-float className="absolute -bottom-12 -right-8 w-56 h-56 rounded-full bg-accent/25 blur-2xl" />
    <div className="relative"><h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Your Financial World.<br />One Powerful Connection.</h2><p className="mt-3 md:text-lg text-white/85 max-w-xl mx-auto">Bring lending, payments and payroll together with Creditfly.</p><div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"><Link to="/#divisions" className="btn bg-white text-deep !py-3.5 hover:shadow-2xl">Explore Solutions<ArrowRight size={16} /></Link><button onClick={open} className="btn bg-white/15 text-white border border-white/30 !py-3.5 hover:bg-white/25">Contact Us</button></div></div></div></section>
}
