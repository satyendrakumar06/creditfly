import {Link} from 'react-router-dom';
import {Building2,Check,Clock3,Eye,FileText,KeyRound,RefreshCw,ShieldCheck,Wallet} from 'lucide-react';
import {DemoBanner,Faq,PayCTA,PayHero,Section} from '../components/PayKit';
import ButtonArrow from '../../../components/ButtonArrow';
import {P} from '../data/content';

function AccountPreview(){
 const activity=[['Retail settlement','+₹42,500'],['Supplier payment','−₹12,800'],['Service invoice','−₹6,400']];
 return <div className="relative mx-auto grid min-h-[410px] w-full max-w-[500px] place-items-center sm:min-h-[470px]">
  <div aria-hidden="true" className="absolute inset-8 rounded-full bg-brand/10 blur-3xl"/>
  <div aria-hidden="true" className="absolute h-64 w-64 rounded-full border border-brand/20 sm:h-80 sm:w-80"/>
  <div aria-hidden="true" className="absolute h-52 w-52 rounded-full border border-dashed border-line sm:h-64 sm:w-64"/>
  <div className="absolute left-0 top-12 z-20 hidden items-center gap-2 rounded-2xl glass glass-strong px-3 py-2.5 text-xs font-bold shadow-xl sm:flex">
   <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand/10 text-brand"><ShieldCheck size={16}/></span>
   Consent-led access
  </div>
  <div className="absolute bottom-12 right-0 z-20 hidden items-center gap-2 rounded-2xl glass glass-strong px-3 py-2.5 text-xs shadow-xl sm:flex">
   <Clock3 size={16} className="text-brand"/>
   <span><b className="block">Provider-defined</b><span className="text-mute">Refresh and permissions</span></span>
  </div>
  <div data-float className="relative z-10 w-full max-w-[340px] rotate-2 rounded-[28px] glass glass-strong p-4 shadow-2xl shadow-brand/20 ring-1 ring-brand/10 sm:p-5">
   <div className="flex items-center justify-between gap-3">
    <div className="flex items-center gap-3">
     <span className="grid h-11 w-11 place-items-center rounded-2xl grad text-white"><Building2 size={21}/></span>
     <div><p className="text-xs font-semibold text-mute">Connected account</p><p className="font-extrabold">Business account</p></div>
    </div>
    <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-brand dark:text-mint">Preview</span>
   </div>
   <div className="mt-4 rounded-2xl bg-bg/70 p-4">
    <p className="text-[10px] font-semibold text-mute">Illustrative balance</p>
    <p className="mt-1 text-2xl font-extrabold tracking-tight">₹4,82,650</p>
    <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-mute"><RefreshCw size={12}/> No live sync in this preview</div>
   </div>
   <div className="mt-4 flex items-center justify-between">
    <p className="text-xs font-extrabold">Recent activity</p>
    <span className="text-[10px] font-semibold text-mute">Sample data</span>
   </div>
   <div className="mt-2 divide-y divide-line">
    {activity.map(([label,amount],i)=><div key={label} className="flex items-center gap-2.5 py-2.5">
     <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand/10 text-brand">{i===0?<Wallet size={15}/>:<FileText size={15}/>}</span>
     <span className="min-w-0 flex-1 truncate text-xs font-semibold">{label}</span>
     <span className="text-xs font-extrabold">{amount}</span>
    </div>)}
   </div>
  </div>
 </div>
}

function FeatureCards({items}){
 const icons=[ShieldCheck,Wallet,FileText,KeyRound];
 return <div data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
  {items.map(([title,description],i)=>{const Icon=icons[i%icons.length];return <article key={title} className="glass lift rounded-3xl p-5">
   <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand/10 text-brand dark:text-mint"><Icon size={19}/></span>
   <h3 className="mt-4 font-extrabold">{title}</h3>
   <p className="mt-1.5 text-sm leading-relaxed text-mute">{description}</p>
  </article>})}
 </div>
}

export default function ConnectedBankingPage({d}){
 return <>
  <PayHero chip={d.name} icon={d.icon} title={d.title} sub={d.sub} ctas={<>
   <Link to={`${P}/merchant-onboarding`} className="btn-p site-button !py-3.5">Get Started <ButtonArrow /></Link>
   <a href="#workflow" className="btn-g !py-3.5">Explore the workflow</a>
  </>}>
   <AccountPreview/>
  </PayHero>

  <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
   <DemoBanner>Concept preview only. No bank is connected, and no account data is retrieved.</DemoBanner>
  </div>

  <Section eyebrow="Connected banking" title="Business account visibility, with consent" sub="Explore how supported account information could fit into a business finance workflow." tight>
   <FeatureCards items={d.features}/>
  </Section>

  <Section id="workflow" eyebrow="How it works" title="Access begins with permission" sub="A real connection depends on the bank, data provider, permissions and your consent." className="bg-card/30">
   <ol data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {d.how.map(([title,description],i)=><li key={title} className="glass rounded-3xl p-5">
     <span className="grid h-10 w-10 place-items-center rounded-full grad text-sm font-extrabold text-white">{String(i+1).padStart(2,'0')}</span>
     <h3 className="mt-4 font-extrabold">{title}</h3>
     <p className="mt-1.5 text-sm leading-relaxed text-mute">{description}</p>
    </li>)}
   </ol>
  </Section>

  <Section eyebrow="Your data, your choice" title="Make access clear before connecting" sub="Permission scope, available information and controls are determined by the connected provider and bank.">
   <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
    <div data-r className="glass rounded-[28px] p-5 md:p-7">
     <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
      <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl grad text-white"><KeyRound size={20}/></span><div><p className="font-extrabold">Access request</p><p className="text-xs text-mute">Illustrative consent screen</p></div></div>
      <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-600 dark:text-amber-300">NOT CONNECTED</span>
     </div>
     <p className="mt-4 text-sm font-bold">Information a provider may request</p>
     <div className="mt-3 grid gap-2.5">
      {['Account balance, where available','Transaction history, where permitted','Access duration set by the provider'].map(item=><div key={item} className="flex items-center gap-2.5 rounded-2xl bg-bg/70 p-3 text-sm font-medium"><Check size={16} className="shrink-0 text-brand"/>{item}</div>)}
     </div>
     <p className="mt-4 text-xs leading-relaxed text-mute">This illustration does not request, store or retrieve financial information.</p>
    </div>
    <div data-stagger className="grid gap-4 sm:grid-cols-2">
     {d.benefits.map((benefit,i)=><div key={benefit} className="flex gap-3 rounded-2xl border border-line/80 p-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand dark:text-mint">{i===0?<Eye size={17}/>:i===1?<ShieldCheck size={17}/>:i===2?<FileText size={17}/>:<RefreshCw size={17}/>}</span>
      <p className="pt-1 text-sm font-semibold leading-relaxed">{benefit}</p>
     </div>)}
    </div>
   </div>
  </Section>

  <Faq items={d.faqs} id="connected-banking-faq" title="Connected banking questions" bg/>
  <PayCTA title="Exploring connected banking?" sub="Talk with the Creditfly team about your account-data workflow and the providers or permissions it may require." primary={['Explore Payment Gateway',P]} secondary={['View merchant onboarding',`${P}/merchant-onboarding`]}/>
 </>
}
