import { Link, Navigate, useParams } from 'react-router-dom'; import { ArrowLeft, Hammer, MessageCircle } from 'lucide-react'; import { SERVICES, SOON_TITLES, ROUTES } from '../data'; import { IconBox } from '../components/ui'; import { useContact } from '../context/ContactContext';
// Temporary landing for navigation links whose dedicated pages are built in a later phase.
export default function ComingSoon() {
    const { slug = '' } = useParams(); const { open } = useContact();
    if (ROUTES[slug]) return <Navigate to={ROUTES[slug]} replace />; // page ban chuka hai: seedha asli page par bhejo
    const title = SOON_TITLES[slug] || (slug ? slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : 'Page not found');
    const svc = SERVICES.find(s => s.slug === slug || s.mega.links.some(l => l[3] === slug));
    return <section className="relative pt-32 md:pt-44 pb-24 min-h-[80vh] overflow-hidden"><div className="grid-bg absolute inset-0 pointer-events-none" /><div className={`absolute top-24 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full blur-3xl pointer-events-none ${svc ? svc.blob : 'bg-brand/25'}`} />
        <div className="relative max-w-xl mx-auto px-4 text-center"><div className="flex justify-center"><IconBox icon={svc ? svc.icon : Hammer} tone={svc ? svc.g : 'from-brand to-mint'} size="w-20 h-20" iconSize={34} /></div><h1 className="page-title mt-6"><span className="grad-text">{title}</span></h1><p className="mt-4 text-mute md:text-lg">This page is part of the next development phase. Meanwhile, explore the Creditfly homepage or get in touch with our team.</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center"><Link to="/" className="btn-p"><ArrowLeft size={16} />Back to home</Link><button onClick={open} className="btn-g"><MessageCircle size={16} />Contact Us</button></div></div></section>
}