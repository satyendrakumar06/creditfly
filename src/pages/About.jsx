import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers, ShieldCheck, Users } from 'lucide-react';
import { SERVICES, soon } from '../data';
import { IconBox, Section } from '../components/ui';
import ButtonArrow from '../components/ButtonArrow';
import { useContact } from '../context/ContactContext';

const PRINCIPLES = [
  {
    title: 'Make finance clearer',
    description: 'Present important financial tasks and information in a way people can understand and act on.',
    icon: Compass,
  },
  {
    title: 'Connect essential workflows',
    description: 'Bring lending, payment collection, and payroll into one broader financial experience.',
    icon: Layers,
  },
  {
    title: 'Design for people',
    description: 'Build practical tools for individuals, businesses, employees, and the teams that support them.',
    icon: Users,
  },
];

export default function About() {
  const { open } = useContact();

  return (
    <main>
      <section className="relative pt-28 md:pt-36 pb-12 md:pb-20 overflow-hidden">
        <div className="grid-bg absolute inset-0 pointer-events-none" />
        <div className="absolute -top-20 right-0 w-96 h-96 rounded-full bg-brand/20 blur-3xl pointer-events-none" />
        <div className="absolute top-40 -left-24 w-72 h-72 rounded-full bg-mint/20 blur-3xl pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.05fr_.95fr] gap-8 lg:gap-12 items-center">
          <div data-r>
            <h1 className="page-title mt-4">
              Financial tools,
              <br />
              <span className="grad-text">working better together.</span>
            </h1>
            <p className="mt-5 text-base md:text-lg text-mute max-w-xl">
              Creditfly brings digital lending, payment services, and payroll management together in one connected financial ecosystem.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link to="/#divisions" className="btn-p site-button !py-3.5">
                Explore our services <ButtonArrow />
              </Link>
              <button onClick={open} className="btn-g site-button !py-3.5">Contact us</button>
            </div>
          </div>

          <div data-r className="glass glass-strong rounded-[32px] p-5 sm:p-7 border border-brand/20">
            <p className="text-xs font-bold uppercase tracking-widest text-brand dark:text-mint">One connected experience</p>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight">The financial essentials, together.</h2>
            <p className="mt-2 text-sm text-mute">Explore the Creditfly divisions and find the tools that fit your needs.</p>
            <div className="mt-6 grid gap-3">
              {SERVICES.filter(service => service.key !== 'services').map(service => (
                <Link
                  key={service.key}
                  to={soon(service.slug)}
                  className="group flex items-center gap-3 rounded-2xl glass p-3.5 hover:border-brand/40 transition-colors"
                >
                  <IconBox icon={service.icon} tone={service.g} size="w-11 h-11" iconSize={20} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold">{service.name}</span>
                    <span className="block text-xs text-mute">{service.desc}</span>
                  </span>
                  <ArrowRight size={16} className="shrink-0 text-brand transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section
        eyebrow="What guides us"
        title="Built around clarity, connection, and people."
        sub="We focus on making essential financial workflows easier to understand and manage."
        className="bg-card/30"
      >
        <div className="grid md:grid-cols-3 gap-4 md:gap-5" data-stagger>
          {PRINCIPLES.map(({ title, description, icon }) => (
            <article key={title} className="glass lift rounded-3xl p-5 md:p-6">
              <IconBox icon={icon} />
              <h3 className="mt-4 text-lg font-extrabold">{title}</h3>
              <p className="mt-2 text-sm text-mute leading-relaxed">{description}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Our approach"
        title="A more connected financial journey."
        sub="Different needs call for different tools. Creditfly is designed to bring those tools into a more coherent experience."
      >
        <div className="max-w-4xl mx-auto glass rounded-[28px] p-6 md:p-9" data-r>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              ['Explore', 'Find the financial service that fits your current need.'],
              ['Manage', 'Use focused tools to handle day-to-day financial workflows.'],
              ['Connect', 'Move between services within one familiar Creditfly experience.'],
            ].map(([title, description], index) => (
              <div key={title} className="relative">
                <span className="w-10 h-10 rounded-full grad text-white font-extrabold grid place-items-center">{index + 1}</span>
                <h3 className="mt-3 font-extrabold">{title}</h3>
                <p className="mt-1 text-sm text-mute leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <section className="px-4 sm:px-6 py-6 md:py-12">
        <div className="relative max-w-6xl mx-auto rounded-[32px] md:rounded-[40px] grad text-white text-center px-5 py-12 md:py-16 overflow-hidden" data-r>
          <div className="absolute -top-12 -left-10 w-48 h-48 rounded-full bg-white/15 blur-3xl" />
          <div className="relative">
            <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">Let’s build a clearer financial experience.</h2>
            <p className="mt-3 text-white/85 max-w-xl mx-auto">Explore Creditfly’s services or get in touch with our team.</p>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/#divisions" className="btn site-button bg-white text-deep !py-3.5">
                Explore services <ButtonArrow />
              </Link>
              <button onClick={open} className="btn site-button bg-white/15 text-white border border-white/30 !py-3.5">Contact us</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
