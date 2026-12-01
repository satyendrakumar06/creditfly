import { lazy, Suspense } from 'react';
import { ArrowRight, CreditCard, HandCoins, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES, soon } from '../data';
import { IconBox, Section } from '../components/ui';
import ButtonArrow from '../components/ButtonArrow';

const DIVISIONS = SERVICES.filter(service => service.key !== 'services');
const FinanceScene = lazy(() => import('../components/Scene3D').then(module => ({ default: module.FinanceScene })));
const SERVICE_BADGES = [
  { title: 'Loans', icon: HandCoins, position: 'left-0 top-[14%]' },
  { title: 'Payments', icon: CreditCard, position: 'right-0 top-[38%]' },
  { title: 'Payroll', icon: Users, position: 'left-[8%] bottom-[10%]' },
];

export default function Services() {
  return (
    <main>
      <section className="relative pt-28 md:pt-36 pb-12 md:pb-16 overflow-hidden">
        <div className="grid-bg absolute inset-0 pointer-events-none" />
        <div className="absolute -top-20 right-0 w-96 h-96 rounded-full bg-brand/20 blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          <div data-r>
            <h1 className="page-title mt-4">
              Everything Finance.
              <br />
              <span className="grad-text">One Powerful Platform.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-mute max-w-xl">
              Explore Creditfly Loans, Payments, and Payroll, along with the services available in each division.
            </p>
            <a href="#all-services" className="btn-p site-button mt-7 !py-3.5">Browse all services <ButtonArrow /></a>
          </div>
          <div className="relative h-[290px] sm:h-[360px] lg:h-[420px]" data-r>
            <div className="absolute inset-5 rounded-full bg-brand/10 blur-3xl" />
            <Suspense fallback={null}><FinanceScene /></Suspense>
            {SERVICE_BADGES.map(({ title, icon: Icon, position }) => (
              <div key={title} className={`absolute ${position} z-10 glass glass-strong rounded-2xl px-3 py-2.5 flex items-center gap-2 shadow-lg`}>
                <span className="w-8 h-8 rounded-xl grad text-white grid place-items-center"><Icon size={16} /></span>
                <span className="text-sm font-bold">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section
        id="all-services"
        eyebrow="Explore all services"
        title="Find the right financial tools for you."
        sub="Browse each Creditfly division and open a service to learn more."
      >
        <div className="grid lg:grid-cols-3 gap-5 md:gap-6" data-stagger>
          {DIVISIONS.map(service => (
            <article key={service.key} className="relative glass lift rounded-[28px] p-5 md:p-6 overflow-hidden flex flex-col">
              <div className={`absolute -top-20 -right-20 w-56 h-56 rounded-full blur-3xl opacity-60 ${service.blob}`} />
              <div className="relative flex-1">
                <div className="flex items-center justify-between gap-3">
                  <IconBox icon={service.icon} tone={service.g} size="w-12 h-12" iconSize={22} />
                  <span className={`text-[11px] font-bold rounded-full px-3 py-1 ${service.tint}`}>{service.tag}</span>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight">{service.name}</h2>
                <p className="mt-2 text-sm text-mute leading-relaxed">{service.desc}</p>

                <div className="mt-5 grid gap-2">
                  {service.mega.links.map(([title, description, Icon, slug]) => (
                    <Link
                      key={slug}
                      to={soon(slug)}
                      className="group flex items-center gap-3 rounded-2xl glass p-3 hover:border-brand/40 transition-colors"
                    >
                      <span className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 ${service.tint}`}>
                        <Icon size={17} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold">{title}</span>
                        <span className="block text-xs text-mute">{description}</span>
                      </span>
                      <ArrowRight size={15} className="shrink-0 text-brand transition-transform group-hover:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </div>

              <Link to={soon(service.slug)} className={`relative mt-5 btn site-button text-white bg-gradient-to-r ${service.g} shadow-lg shadow-black/10`}>
                Explore {service.short} <ButtonArrow />
              </Link>
            </article>
          ))}
        </div>
      </Section>
    </main>
  );
}
