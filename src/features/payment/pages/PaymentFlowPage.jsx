import {Link} from 'react-router-dom';
import {ArrowDownLeft,ArrowUpRight,Banknote,Building2,Check,Clock3,FileText,Landmark,Link2,RefreshCw,ShieldCheck,Wallet} from 'lucide-react';
import {DemoBanner,Faq,PayCTA,PayHero,Section} from '../components/PayKit';
import ButtonArrow from '../../../components/ButtonArrow';
import {P} from '../data/content';

const DETAILS={
 'payin-solutions':{
  eyebrow:'Collection visibility',
  title:'Follow each payment from request to reconciliation',
  sub:'A clear view of order references, provider-reported status and the records your team needs to review.',
  icon:ArrowDownLeft,
  steps:[['Order reference','CF-DEMO-2048'],['Payment method','Enabled by provider'],['Final status','Verify on your backend']],
  note:'Your backend should verify the final status with the provider before marking an order as paid.',
  faqTitle:'Payin solution questions',
  ctaTitle:'Planning a payment collection workflow?',
  ctaSub:'Talk with the Creditfly team about payment methods, status updates and reconciliation for your setup.'
 },
 'payout-solutions':{
  eyebrow:'Disbursement controls',
  title:'Keep payout requests clear and reviewable',
  sub:'Organize recipient details, approval steps and provider-reported updates in a single workflow.',
  icon:ArrowUpRight,
  steps:[['Payout request','Sample only'],['Review step','As configured for your account'],['Final status','Returned by provider']],
  note:'Only submit payout instructions through an authorized, configured provider after applying your required checks.',
  faqTitle:'Payout solution questions',
  ctaTitle:'Planning business disbursements?',
  ctaSub:'Talk with the Creditfly team about your payout workflow, review controls and provider requirements.'
 },
 'virtual-account':{
  eyebrow:'Payment matching',
  title:'Make incoming payment references easier to reconcile',
  sub:'Connect a supported payment reference with a customer or order, then review provider-reported updates.',
  icon:Landmark,
  steps:[['Sample reference','CF-ORDER-2048'],['Incoming update','Provider reported'],['Matching rule','Configured by your backend']],
  note:'This preview does not create an account or payment reference. Use only payment details issued by your provider.',
  faqTitle:'Virtual account questions',
  ctaTitle:'Looking to simplify payment matching?',
  ctaSub:'Talk with the Creditfly team about virtual account availability and reconciliation with a supported provider.'
 }
};

function PayinPreview(){
 const methods=[['UPI','Provider enabled'],['Card','Provider enabled'],['Net banking','Provider enabled']];
 return <div className="relative z-10 w-full max-w-[360px] rotate-2 rounded-[28px] glass glass-strong p-4 shadow-2xl shadow-brand/20 ring-1 ring-brand/10 sm:p-5">
  <div className="flex items-center justify-between gap-3">
   <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl grad text-white"><ArrowDownLeft size={21}/></span><div><p className="text-xs font-semibold text-mute">Customer collection</p><p className="font-extrabold">Illustrative checkout</p></div></div>
   <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-brand dark:text-mint">Preview</span>
  </div>
  <div className="mt-4 rounded-2xl bg-bg/70 p-4"><div className="flex items-center justify-between text-[10px] font-semibold text-mute"><span>Sample order CF-DEMO-2048</span><span>Sample only</span></div><p className="mt-1 text-2xl font-extrabold tracking-tight">₹2,450</p></div>
  <p className="mt-4 text-xs font-extrabold">Payment options</p>
  <div className="mt-2 grid gap-2">{methods.map(([name,state])=><div key={name} className="flex items-center gap-3 rounded-2xl border border-line/80 p-3">
   <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand/10 text-brand">{name==='UPI'?<Wallet size={15}/>:name==='Card'?<Banknote size={15}/>:<Landmark size={15}/>}</span>
   <span className="min-w-0 flex-1 text-xs font-bold">{name}</span><span className="text-[9px] font-semibold text-mute">{state}</span>
  </div>)}</div>
  <div className="mt-3 flex items-center gap-2 rounded-xl bg-brand/10 px-3 py-2 text-[10px] font-semibold text-brand dark:text-mint"><ShieldCheck size={14}/>No payment is processed in this preview</div>
 </div>
}

function PayoutPreview(){
 const requests=[['Supplier invoice','₹12,800','Needs review'],['Team reimbursement','₹4,200','Sample request'],['Service partner','₹1,400','Sample request']];
 return <div className="relative z-10 w-full max-w-[370px] -rotate-2 rounded-[28px] glass glass-strong p-4 shadow-2xl shadow-brand/20 ring-1 ring-brand/10 sm:p-5">
  <div className="flex items-center justify-between gap-3">
   <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl grad text-white"><ArrowUpRight size={21}/></span><div><p className="text-xs font-semibold text-mute">Business disbursements</p><p className="font-extrabold">Payout review</p></div></div>
   <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-brand dark:text-mint">Preview</span>
  </div>
  <div className="mt-4 grid grid-cols-2 gap-2">
   {[['Requests','03 sample'],['Approval','If configured']].map(([label,value])=><div key={label} className="rounded-2xl bg-bg/70 p-3"><p className="text-[10px] font-semibold text-mute">{label}</p><p className="mt-1 text-xs font-extrabold">{value}</p></div>)}
  </div>
  <div className="mt-4 flex items-center justify-between"><p className="text-xs font-extrabold">Request queue</p><span className="text-[10px] font-semibold text-mute">Sample data</span></div>
  <div className="mt-2 divide-y divide-line">{requests.map(([name,amount,status],i)=><div key={name} className="flex items-center gap-2.5 py-3">
   <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand/10 text-brand">{i===0?<FileText size={15}/>:<Building2 size={15}/>}</span>
   <span className="min-w-0 flex-1"><span className="block truncate text-xs font-bold">{name}</span><span className="text-[10px] text-mute">{status}</span></span><span className="text-xs font-extrabold">{amount}</span>
  </div>)}</div>
  <div className="mt-2 flex items-center gap-2 rounded-xl bg-amber-500/10 px-3 py-2 text-[10px] font-semibold text-amber-700 dark:text-amber-300"><Clock3 size={14}/>No funds are transferred in this preview</div>
 </div>
}

function VirtualAccountPreview(){
 const activity=[['Sample incoming payment','₹42,500','Matched'],['Reference CF-ORDER-2048','No live account','Illustrative']];
 return <div className="relative z-10 w-full max-w-[370px] rotate-2 rounded-[28px] glass glass-strong p-4 shadow-2xl shadow-brand/20 ring-1 ring-brand/10 sm:p-5">
  <div className="flex items-center justify-between gap-3">
   <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl grad text-white"><Landmark size={21}/></span><div><p className="text-xs font-semibold text-mute">Payment reference</p><p className="font-extrabold">Matching preview</p></div></div>
   <span className="rounded-full bg-brand/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-brand dark:text-mint">Preview</span>
  </div>
  <div className="mt-4 rounded-2xl bg-bg/70 p-4">
   <p className="text-[10px] font-semibold text-mute">Illustrative reference · not payable</p>
   <p className="mt-1 break-all font-mono text-lg font-extrabold tracking-wide">CF-ORDER-2048</p>
   <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-mute"><Link2 size={12}/>Example only — no account created</div>
  </div>
  <div className="mt-4 flex items-center justify-between"><p className="text-xs font-extrabold">Matching activity</p><span className="text-[10px] font-semibold text-mute">Sample data</span></div>
  <div className="mt-2 divide-y divide-line">{activity.map(([label,amount,status],i)=><div key={label} className="flex items-center gap-2.5 py-3">
   <span className="grid h-8 w-8 place-items-center rounded-xl bg-brand/10 text-brand">{i===0?<Wallet size={15}/>:<RefreshCw size={15}/>}</span>
   <span className="min-w-0 flex-1"><span className="block truncate text-xs font-bold">{label}</span><span className="text-[10px] text-mute">{status}</span></span><span className="text-xs font-extrabold">{amount}</span>
  </div>)}</div>
 </div>
}

function ProductPreview({slug}){
 return <div className="relative mx-auto grid min-h-[410px] w-full max-w-[500px] place-items-center sm:min-h-[470px]">
  <div aria-hidden="true" className="absolute inset-8 rounded-full bg-brand/10 blur-3xl"/>
  <div aria-hidden="true" className="absolute h-64 w-64 rounded-full border border-brand/20 sm:h-80 sm:w-80"/>
  <div aria-hidden="true" className="absolute h-52 w-52 rounded-full border border-dashed border-line sm:h-64 sm:w-64"/>
  {slug==='payin-solutions'?<PayinPreview/>:slug==='payout-solutions'?<PayoutPreview/>:<VirtualAccountPreview/>}
  <div className="absolute bottom-8 right-0 z-20 hidden items-center gap-2 rounded-2xl glass glass-strong px-3 py-2.5 text-xs shadow-xl sm:flex"><Check size={16} className="text-brand"/><span><b className="block">Illustrative only</b><span className="text-mute">Provider integration required</span></span></div>
 </div>
}

function FeatureCards({items,slug}){
 const icons=slug==='payin-solutions'?[Wallet,RefreshCw,Link2,FileText]:slug==='payout-solutions'?[ArrowUpRight,ShieldCheck,Clock3,RefreshCw]:[Landmark,Link2,RefreshCw,FileText];
 return <div data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
  {items.map(([title,description],i)=>{const Icon=icons[i%icons.length];return <article key={title} className="glass lift rounded-3xl p-5">
   <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand/10 text-brand dark:text-mint"><Icon size={19}/></span>
   <h3 className="mt-4 font-extrabold">{title}</h3>
   <p className="mt-1.5 text-sm leading-relaxed text-mute">{description}</p>
  </article>})}
 </div>
}

export default function PaymentFlowPage({d}){
 const detail=DETAILS[d.slug];
 const DetailIcon=detail.icon;
 return <>
  <PayHero chip={d.name} icon={d.icon} title={d.title} sub={d.sub} ctas={<>
   <Link to={`${P}/merchant-onboarding`} className="btn-p site-button !py-3.5">Get Started <ButtonArrow /></Link>
   <a href="#workflow" className="btn-g !py-3.5">Explore the workflow</a>
  </>}>
   <ProductPreview slug={d.slug}/>
  </PayHero>

  <div className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
   <DemoBanner>Concept preview only. No payments, payouts or virtual accounts are active, and sample details must not be used to transfer funds.</DemoBanner>
  </div>

  <Section eyebrow={detail.eyebrow} title={d.slug==='payin-solutions'?'A clearer view of incoming payments':d.slug==='payout-solutions'?'A controlled view of outgoing payments':'References that help identify incoming payments'} sub={d.overview} tight>
   <FeatureCards items={d.features} slug={d.slug}/>
  </Section>

  <Section id="workflow" eyebrow="How it works" title={d.slug==='payout-solutions'?'From payout request to provider update':d.slug==='virtual-account'?'From payment reference to reconciliation':'From payment request to reconciliation'} sub="The exact workflow depends on your account configuration and an authorized provider integration." className="bg-card/30">
   <ol data-stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {d.how.map(([title,description],i)=><li key={title} className="glass rounded-3xl p-5">
     <span className="grid h-10 w-10 place-items-center rounded-full grad text-sm font-extrabold text-white">{String(i+1).padStart(2,'0')}</span>
     <h3 className="mt-4 font-extrabold">{title}</h3>
     <p className="mt-1.5 text-sm leading-relaxed text-mute">{description}</p>
    </li>)}
   </ol>
  </Section>

  <Section eyebrow={d.slug==='payout-solutions'?'Review and status':'Reference and status'} title={detail.title} sub={detail.sub}>
   <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
    <div data-r className="glass rounded-[28px] p-5 md:p-7">
     <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
      <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl grad text-white"><DetailIcon size={20}/></span><div><p className="font-extrabold">{d.name} workflow</p><p className="text-xs text-mute">Illustrative controls</p></div></div>
      <span className="rounded-full bg-amber-500/10 px-2.5 py-1 text-[10px] font-bold text-amber-600 dark:text-amber-300">NOT LIVE</span>
     </div>
     <div className="mt-4 grid gap-2.5">
      {detail.steps.map(([label,value])=><div key={label} className="flex items-center gap-2.5 rounded-2xl bg-bg/70 p-3 text-sm">
       <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand"><Check size={16}/></span>
       <span className="min-w-0 flex-1 font-semibold">{label}</span><span className="text-right text-xs text-mute">{value}</span>
      </div>)}
     </div>
     <p className="mt-4 text-xs leading-relaxed text-mute">{detail.note}</p>
    </div>
    <div data-stagger className="grid gap-4 sm:grid-cols-2">
     {d.benefits.map((benefit,i)=><div key={benefit} className="flex gap-3 rounded-2xl border border-line/80 p-4">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/10 text-brand dark:text-mint">{i===0?<ShieldCheck size={17}/>:i===1?<Wallet size={17}/>:i===2?<RefreshCw size={17}/>:<FileText size={17}/>}</span>
      <p className="pt-1 text-sm font-semibold leading-relaxed">{benefit}</p>
     </div>)}
    </div>
   </div>
  </Section>

  <Faq items={d.faqs} id={`${d.slug}-faq`} title={detail.faqTitle} bg/>
  <PayCTA title={detail.ctaTitle} sub={detail.ctaSub} primary={['Explore Payment Gateway',P]} secondary={['View merchant onboarding',`${P}/merchant-onboarding`]}/>
 </>
}
