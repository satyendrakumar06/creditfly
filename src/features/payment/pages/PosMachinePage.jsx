import {Link} from 'react-router-dom';
import {ArrowRight,Check,CircleCheck,Clock3,CreditCard,ReceiptText,ShieldCheck,Smartphone,Store,Wifi} from 'lucide-react';
import {DemoBanner,Faq,PayCTA,PayHero,Section} from '../components/PayKit';
import ButtonArrow from '../../../components/ButtonArrow';
import {P} from '../data/content';

function TerminalPreview(){
 const keys=['1','2','3','4','5','6','7','8','9','⌫','0','↵'];
 return <div className="relative mx-auto grid min-h-[410px] w-full max-w-[480px] place-items-center sm:min-h-[470px]">
  <div aria-hidden="true" className="absolute inset-8 rounded-full bg-brand/10 blur-3xl"/>
  <div aria-hidden="true" className="absolute h-64 w-64 rounded-full border border-brand/20 sm:h-80 sm:w-80"/>
  <div aria-hidden="true" className="absolute h-52 w-52 rounded-full border border-dashed border-line sm:h-64 sm:w-64"/>
  <div className="absolute left-0 top-12 z-20 hidden items-center gap-2 rounded-2xl glass glass-strong px-3 py-2.5 text-xs font-bold shadow-xl sm:flex">
   <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand/10 text-brand"><Store size={16}/></span>
   Retail checkout concept
  </div>
  <div className="absolute bottom-12 right-0 z-20 hidden items-center gap-2 rounded-2xl glass glass-strong px-3 py-2.5 text-xs shadow-xl sm:flex">
   <Clock3 size={16} className="text-brand"/>
   <span><b className="block">Provider response</b><span className="text-mute">Shown when integrated</span></span>
  </div>
  <div data-float className="relative z-10 w-[218px] -rotate-3 rounded-[34px] bg-[#172821] p-2.5 shadow-2xl shadow-brand/20 ring-1 ring-white/30 sm:w-[250px]">
   <div className="overflow-hidden rounded-[26px] bg-[#f5fbf7] text-[#2F7455]">
    <div className="flex items-center justify-between bg-white px-4 pb-3 pt-4">
     <span className="text-xs font-extrabold tracking-tight">creditfly</span>
     <span className="rounded-full bg-brand/10 px-2 py-1 text-[8px] font-bold uppercase tracking-wider text-brand">Preview</span>
    </div>
    <div className="px-4 pb-4 pt-3 text-center">
     <p className="text-[10px] font-semibold text-[#54756a]">Sale amount</p>
     <p className="mt-1 text-3xl font-extrabold tracking-tight">₹1,250</p>
     <div className="mt-4 rounded-2xl bg-white px-3 py-3 shadow-sm">
      <div className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-brand/10 text-brand"><CreditCard size={19}/></div>
      <p className="mt-2 text-[10px] font-bold">Tap, insert or scan</p>
      <p className="mt-1 text-[9px] text-[#54756a]">Methods depend on your provider</p>
     </div>
    </div>
   </div>
   <div className="mx-auto mt-3 grid w-[82%] grid-cols-3 gap-2">
    {keys.map((key,i)=><span key={key} className={`grid h-8 place-items-center rounded-lg text-[10px] font-bold ${i===11?'bg-brand text-white':'bg-[#263a32] text-white/90'}`}>{key}</span>)}
   </div>
   <div className="mx-auto mb-1 mt-3 h-1 w-12 rounded-full bg-white/25"/>
  </div>
 </div>
}

function FeatureCards({items}){
 const icons=[CreditCard,Wifi,ShieldCheck,ReceiptText];
 return <div data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
  {items.map(([title,description],i)=>{const Icon=icons[i%icons.length];return <article key={title} className="glass lift rounded-3xl p-5">
   <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand/10 text-brand dark:text-mint"><Icon size={19}/></span>
   <h3 className="mt-4 font-extrabold">{title}</h3>
   <p className="mt-1.5 text-sm leading-relaxed text-mute">{description}</p>
  </article>})}
 </div>
}

export default function PosMachinePage({d}){
 return <>
  <PayHero chip={d.name} icon={d.icon} title={d.title} sub={d.sub} ctas={<>
   <Link to={`${P}/merchant-onboarding`} className="btn-p site-button !py-3.5">Get Started <ButtonArrow /></Link>
   <a href="#workflow" className="btn-g !py-3.5">Explore the workflow</a>
  </>}>
   <TerminalPreview/>
  </PayHero>

  <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
   <DemoBanner>Concept preview only. No live POS terminal or payment processing is connected.</DemoBanner>
  </div>

  <Section eyebrow="In-store checkout" title="A clearer flow at the counter" sub="Bring the payment request, customer action and transaction response into one checkout concept." tight>
   <FeatureCards items={d.features}/>
  </Section>

  <Section id="workflow" eyebrow="How it works" title="From amount to payment record" sub="The exact steps depend on the terminal, acquiring partner and your billing setup." className="bg-card/30">
   <ol data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {d.how.map(([title,description],i)=><li key={title} className="glass rounded-3xl p-5">
     <span className="grid h-10 w-10 place-items-center rounded-full grad text-sm font-extrabold text-white">{String(i+1).padStart(2,'0')}</span>
     <h3 className="mt-4 font-extrabold">{title}</h3>
     <p className="mt-1.5 text-sm leading-relaxed text-mute">{description}</p>
    </li>)}
   </ol>
  </Section>

  <Section eyebrow="Hardware and integrations" title="A terminal experience shaped by your setup" sub="Device capabilities and payment options vary by provider and supplied hardware.">
   <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
    <div data-r className="glass rounded-[28px] p-5 md:p-7">
     <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
      <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl grad text-white"><ReceiptText size={20}/></span><div><p className="font-extrabold">Counter workflow</p><p className="text-xs text-mute">Illustrative only</p></div></div>
      <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[10px] font-bold text-brand dark:text-mint">DEMO</span>
     </div>
     <div className="mt-4 grid gap-3">
      {[
       ['Create a sale','Amount can come from the terminal or connected billing system.'],
       ['Customer chooses a method','Availability depends on the device and payment provider.'],
       ['Review the returned status','A live status requires a configured provider integration.']
      ].map(([title,description],i)=><div key={title} className="flex gap-3 rounded-2xl bg-bg/70 p-3.5">
       <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand"><Check size={16}/></span>
       <div><p className="text-sm font-bold">{title}</p><p className="mt-0.5 text-xs leading-relaxed text-mute">{description}</p></div>
       {i<2&&<ArrowRight size={15} className="ml-auto mt-2 shrink-0 text-brand"/>}
      </div>)}
     </div>
    </div>
    <div data-stagger className="grid gap-4 sm:grid-cols-2">
     {d.benefits.map((benefit,i)=><div key={benefit} className="flex gap-3 rounded-2xl border border-line/80 p-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand dark:text-mint">{i===0?<Store size={17}/>:i===1?<Smartphone size={17}/>:i===2?<CircleCheck size={17}/>:<ShieldCheck size={17}/>}</span>
      <p className="pt-1 text-sm font-semibold leading-relaxed">{benefit}</p>
     </div>)}
    </div>
   </div>
  </Section>

  <Faq items={d.faqs} id="pos-faq" title="POS machine questions" bg/>
  <PayCTA title="Planning an in-store payment setup?" sub="Talk with the Creditfly team about your checkout workflow and the hardware or provider integrations you may need." primary={['Explore Payment Gateway',P]} secondary={['View merchant onboarding',`${P}/merchant-onboarding`]}/>
 </>
}
