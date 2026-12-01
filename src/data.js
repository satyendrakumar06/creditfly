import { HandCoins, CreditCard, Users, Layers, Sparkles, LineChart, ShieldCheck, LifeBuoy, Lock, KeyRound, Activity, EyeOff, Plug, Bot, Gem, Boxes, Hexagon, Triangle, Circle, Orbit, Rocket, Store, Building2, GraduationCap, Briefcase, Calculator, BadgePercent, ClipboardCheck, Radar, Smartphone, Landmark, Link2, QrCode, Repeat, BarChart3, UserCog, Wallet, FileText, CalendarCheck, FileBarChart, Cpu, Gauge, Network, Server, ArrowDownLeft, ArrowUpRight, ReceiptIndianRupee } from 'lucide-react';
export const SUPPORT_EMAIL = '';// shown in the contact dialog when set, e.g. 'support@yourdomain.com'
export const SOCIAL = { facebook: 'https://www.facebook.com/Creditfly.loans', linkedin: 'https://www.linkedin.com/company/creditfly/', instagram: 'https://www.instagram.com/creditflyofficial/', twitter: 'https://x.com/Creditflyloan' };// add URLs to turn the footer icons into links
// ---- Divisions. Page links are temporary: /soon/<slug> until the dedicated pages are built. ----
// Pages that exist. Everything else falls back to /soon/<slug> (temporary) until its phase is built.
export const ROUTES = { about: '/about', services: '/services', loans: '/loans', 'payday-loans': '/loans/payday-loan', 'quick-digital-loans': '/loans/quick-digital-loan', 'corporate-loan': '/loans/corporate-loan', 'personal-loan': '/loans/personal-loan', 'personal-loans': '/loans/personal-loan', 'loan-against-property': '/loans/loan-against-property', 'business-loans': '/loans/business-loan', 'two-wheeler-loan': '/loans/two-wheeler-loan', 'loan-against-mutual-funds': '/loans/loan-against-mutual-funds', 'emi-calculator': '/loans/emi-calculator', 'loan-eligibility': '/loans/eligibility-checker', 'application-tracking': '/loans/track-application', payments: '/online-payments/payment-gateway', 'upi-payments': '/online-payments/upi-payments', 'standard-checkout': '/online-payments/standard-checkout', 'cards-net-banking': '/online-payments/card-payments', 'payment-links': '/online-payments/payment-links', 'payments-link': '/online-payments/payment-links', 'qr-payments': '/online-payments/qr-payments', 'developer-api': '/online-payments/developers', 'payin-solutions': '/online-payments/payment-gateway', subscriptions: '/online-payments/subscriptions', 'instant-settlements': '/online-payments/instant-settlements', 'payout-solutions': '/online-payments/payout-solutions', 'virtual-account': '/online-payments/virtual-account', 'connected-banking': '/online-payments/connected-banking', 'pos-machine': '/online-payments/pos-machine', 'in-store-payments': '/in-store-payments', payouts: '/payouts', software: '/software', 'scan-to-pay-qr-stand': '/in-store-payments/scan-to-pay-qr-stand', 'smart-speaker': '/in-store-payments/smart-speaker', 'smart-pos': '/in-store-payments/smart-pos', 'dynamic-qr-with-callback': '/in-store-payments/dynamic-qr-with-callback', 'instant-payouts': '/payouts/instant-payouts', 'bulk-payout': '/payouts/bulk-payout', 'payout-connected-banking': '/payouts/connected-banking', 'payout-virtual-accounts': '/payouts/virtual-accounts', 'payroll-software': '/software/payroll-software', 'billing-software': '/software/billing-software', 'accounting-software': '/software/accounting-software', 'gst-software': '/software/gst-software', invoices: '/software/invoices', payroll: '/payroll', 'salary-processing': '/payroll/salary-processing', 'employee-management': '/payroll/employee-management', payslips: '/payroll/payslip-management', 'attendance-leave': '/payroll/attendance-management', 'payroll-reports': '/payroll/payroll-reports', privacy: '/legal/privacy', terms: '/legal/terms', disclaimer: '/legal/disclaimer', refunds: '/legal/refunds', grievance: '/legal/grievance', legal: '/legal/privacy' };
export const soon = s => ROUTES[s] || '/soon/' + s;
export const SERVICES = [
  { key: 'services', slug: 'services', nav: 'Services', name: 'Creditfly Services', short: 'Services', icon: Layers, tag: 'All services', desc: 'Explore all Creditfly solutions in one place.', cta: 'Explore Services', features: [], g: 'from-brand to-mint', tint: 'bg-brand/10 text-brand', txt: 'text-brand', blob: 'bg-brand/25', mega: { blurb: 'All our financial solutions under one roof.', links: [] } },

  {
    key: 'loans', slug: 'loans', nav: 'Loan Solutions', name: 'Creditfly Loans', short: 'Loans', icon: HandCoins, tag: 'Digital lending', desc: 'Convenient digital lending solutions designed to help individuals and businesses access financial support.', cta: 'Explore Creditfly Loans',
    features: ['Personal Loan Solutions', 'Business Loan Solutions', 'Application Status Tracking', 'EMI Management', 'Loan Eligibility Assistance'],
    g: 'from-brand to-mint', tint: 'bg-brand/10 text-brand', txt: 'text-brand', blob: 'bg-brand/25',
    mega: { blurb: 'Lending that’s clear, trackable and built around you.', links: [['Payday Loans', 'Fast cash for immediate needs', HandCoins, 'payday-loans'], ['Quick Digital Loans', 'Instant digital lending', HandCoins, 'quick-digital-loans'], ['Corporate Loan', 'Financing for corporations', Briefcase, 'corporate-loan'], ['Personal Loan', 'Personal borrowing solution', HandCoins, 'personal-loan'], ['EMI Calculator', 'Plan repayments with confidence', Calculator, 'emi-calculator'], ['Loan Eligibility', 'Get an indicative sense of fit', BadgePercent, 'loan-eligibility'], ['Application Tracking', 'Follow every stage', ClipboardCheck, 'application-tracking']] }
  },
  {
    key: 'payments', slug: 'payments', nav: 'Payment Gateway', name: 'Creditfly Payments', short: 'Payments', icon: CreditCard, tag: 'Payment gateway', desc: 'Accept, manage and track digital payments through one unified payment experience.', cta: 'Explore Creditfly Payments',
    features: ['UPI Payments', 'Debit and Credit Cards', 'Net Banking', 'Payment Links', 'Transaction Analytics'],
    g: 'from-brand to-mint', tint: 'bg-brand/10 text-brand dark:text-mint', txt: 'text-brand dark:text-mint', blob: 'bg-brand/25',
    mega: { blurb: 'Explore payment collection, disbursement and business payment services.', links: [['UPI Payments', 'Accept UPI through supported payment partners', Smartphone, 'upi-payments'], ['Cards & Net Banking', 'Card and bank payment options', Landmark, 'cards-net-banking'], ['Payment Links', 'Share payment requests with customers', Link2, 'payment-links'], ['QR Payments', 'Explore QR payment workflows', QrCode, 'qr-payments'], ['Payin Solutions', 'Explore inbound payment collection', ArrowDownLeft, 'payin-solutions'], ['Payout Solutions', 'Explore business disbursement workflows', ArrowUpRight, 'payout-solutions'], ['Virtual Account', 'Match incoming payments to references', Layers, 'virtual-account'], ['Connected Banking', 'Explore supported banking integrations', Network, 'connected-banking'], ['POS Machine', 'Explore in-store payment terminals', Store, 'pos-machine'], ['Developer API', 'Explore payment integration options', Plug, 'developer-api']] }
  },
  {
    key: 'payroll', slug: 'payroll', nav: 'Payroll Solutions', name: 'Creditfly Payroll', short: 'Payroll', icon: Users, tag: 'Payroll management', desc: 'Simplify salary processing, employee management and payroll operations with one intelligent platform.', cta: 'Explore Creditfly Payroll',
    features: ['Automated Salary Processing', 'Employee Management', 'Payslip Generation', 'Attendance Management', 'Payroll Reports'],
    g: 'from-brand to-mint', tint: 'bg-brand/10 text-brand dark:text-mint', txt: 'text-brand dark:text-mint', blob: 'bg-brand/25',
    mega: { blurb: 'Payroll that runs itself, so people stay happy.', links: [['Salary Processing', 'Automated, on-time payroll runs', Wallet, 'salary-processing'], ['Employee Management', 'One directory for your team', UserCog, 'employee-management'], ['Payslips', 'Clear monthly payslips', FileText, 'payslips'], ['Attendance & Leave', 'Feeds straight into payroll', CalendarCheck, 'attendance-leave'], ['Payroll Reports', 'Summaries for finance teams', FileBarChart, 'payroll-reports']] }
  }];
export const SVC = Object.fromEntries(SERVICES.map(s => [s.key, s]));
export const svcActive = (k, p) => p.startsWith('/soon/' + SVC[k].slug) || SVC[k].mega.links.some(l => p === soon(l[3])) || (k === 'loans' && p.startsWith('/loans')) || (k === 'payments' && (p.startsWith('/payment-gateway') || p.startsWith('/online-payments'))) || (k === 'payroll' && p.startsWith('/payroll'));
export const NAV = [{ n: 'Home', p: '/' }, { n: 'Services', mega: 'services' },
// {n:'Business',p:soon('business')},
{ n: 'About Us', p: '/about' },
// {n:'Resources',p:soon('resources')},
{ n: 'Contact', contact: true }];
export const SOON_TITLES = Object.fromEntries([...SERVICES.map(s => [s.slug, s.name]), ...SERVICES.flatMap(s => s.mega.links.map(([t, , , sl]) => [sl, t])), ['business', 'Business'], ['about', 'About Us'], ['resources', 'Resources'], ['privacy', 'Privacy Policy'], ['terms', 'Terms & Conditions'], ['documentation', 'Documentation']]);
export const TRUSTED = [['Personal Loan', HandCoins], ['Loan Against Property', Landmark], ['Business Loan', Briefcase], ['Two Wheeler Loan', Gauge], ['Loan Against Mutual Funds', LineChart], ['Payment Gateway', CreditCard], ['Subscriptions', Repeat], ['UPI Payments', Smartphone], ['Standard Checkout', ClipboardCheck], ['Payments Link', Link2], ['Instant Settlements', Activity], ['Scan to Pay (QR Stand)', QrCode], ['Smart Speaker', Radar], ['Smart POS', Store], ['Dynamic QR with Callback', Cpu], ['Instant Payouts', ArrowUpRight], ['Bulk Payout', FileBarChart], ['Connected Banking', Network], ['Virtual Accounts', Layers], ['Payroll Software', Wallet], ['Billing Software', ReceiptIndianRupee], ['Accounting Software', Calculator], ['GST Software', BadgePercent], ['Invoices', FileText], ['PayDay', HandCoins]];
export const WHY = [['Unified Financial Platform', 'Lending, payments and payroll under one brand, one account and one experience.', Layers, 'from-brand to-mint'], ['Simple User Experience', 'Clean, app-like screens that make complex finance feel easy.', Sparkles, 'from-amber-400 to-orange-500'], ['Smart Automation', 'Automate repetitive work like salary runs, reminders and reconciliation.', Bot, 'from-brand to-mint'], ['Real-Time Insights', 'Live dashboards and analytics across every service.', LineChart, 'from-brand to-mint'], ['Secure Architecture', 'Designed with protection and access control in mind.', ShieldCheck, 'from-emerald-500 to-teal-600'], ['Dedicated Support', 'Help when you need it, across all three divisions.', LifeBuoy, 'from-rose-400 to-pink-500']];
export const SEGMENTS = [
  { k: 'startups', n: 'Startups', icon: Rocket, t: 'Launch fast, stay flexible', d: 'Start accepting payments on day one, hire your first team and access financing as you grow — without juggling vendors.', l: 'Growth financing when you need it', p: 'Checkout and payment links from day one', r: 'Simple payroll for your first hires' },
  { k: 'sme', n: 'SMEs', icon: Store, t: 'One partner for daily operations', d: 'Replace scattered tools with a single platform for cash flow, collections and salaries.', l: 'Working capital for steady cash flow', p: 'Unified collections across UPI, cards and more', r: 'Automated monthly salary runs' },
  { k: 'enterprise', n: 'Enterprises', icon: Building2, t: 'Scale with control', d: 'Handle high volumes with structured access, reporting and integrations that fit your stack.', l: 'Structured financing options', p: 'Analytics and APIs built to scale', r: 'Reports and approvals for large teams' },
  { k: 'ecom', n: 'E-commerce', icon: Briefcase, t: 'Convert more, settle faster', d: 'Offer every way to pay, track success rates in real time and fund inventory when demand spikes.', l: 'Inventory and expansion financing', p: 'Fast, familiar checkout', r: 'Payroll for warehouse and support teams' },
  { k: 'edu', n: 'Education', icon: GraduationCap, t: 'Fees, staff and funding together', d: 'Collect fees online, pay faculty on time and support institutional growth from one place.', l: 'Funding for institutional growth', p: 'Online fee collection and links', r: 'Faculty and staff payroll with payslips' }];
export const TECH = [['API-first architecture', 'Clean, predictable APIs so your product and our platform fit together.', Plug], ['Real-time analytics', 'Live visibility into payments, disbursements and payroll.', Gauge], ['Smart automation', 'Workflows that remove manual steps and reduce errors.', Cpu], ['Built to scale', 'A modular foundation designed to grow with your volume.', Network]];
export const TRUST = [['Data Protection', 'Sensitive information is handled with care and protected in transit and at rest.', Lock], ['Secure Architecture', 'Systems are designed around isolation, least privilege and monitoring.', ShieldCheck], ['Access Management', 'Role-based access helps the right people see the right data.', KeyRound], ['Transaction Monitoring', 'Activity is monitored to help spot unusual patterns early.', Activity], ['Privacy Controls', 'Clear controls over what is stored and who can see it.', EyeOff]];
export const REVIEWS = [['Customer Name', 'Company Name', 'Placeholder feedback: one platform for lending, payments and payroll saved our finance team hours every week. Replace with a real, approved quote.'], ['Customer Name', 'Company Name', 'Placeholder feedback: the mobile experience feels like a real banking app and onboarding was simple. Replace with a real, approved quote.'], ['Customer Name', 'Company Name', 'Placeholder feedback: clear APIs and a clean dashboard made integration painless. Replace with a real, approved quote.']];
export const FAQS = [['What is Creditfly?', 'Creditfly offers loans, online and in-store payment solutions, payouts, and business software for individuals and businesses.'], ['Who can apply for a loan?', 'Salaried individuals, self-employed professionals, and businesses of all sizes. Eligibility depends on the loan type and our lending criteria.'], ['What is a pay-day loan?', 'A short-term loan for urgent expenses until your next salary arrives. You repay on your next pay date.'], ['How much can I borrow against mutual funds?', 'Up to 90% of the eligible value of your mutual fund holdings.'], ['What documents do I need for a loan?', 'Requirements vary by product. Usually KYC documents, income proof, and bank statements. Details appear during your application.'], ['Do I need a website to accept online payments?', 'No. You can collect through Payment Links, or accept in-person payments with our QR stands and POS devices.'], ['Which payment modes can my customers use?', 'UPI, cards, net banking, and wallets, subject to your account setup.'], ['Can I pay many people at once?', 'Yes. With Bulk Payouts, you upload an Excel sheet and pay multiple beneficiaries in one go.'], ['What is a Virtual Account?', 'A unique account number assigned to a customer, so incoming payments are easier to track and reconcile.'], ['Can I use only one service, such as payments, without taking a loan?', 'Yes. Each Creditfly solution can be used on its own.'], ['How do I get started?', 'Click Get Started to register and complete verification, or contact our team for guidance.']];
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const ACTIVITY = [35, 41, 38, 52, 60, 57, 71, 69, 82, 90, 98, 112].map((v, i) => ({ m: MONTHS[i], revenue: v }));

// =====================================================================
// Services menu (navbar + footer): sirf 5 categories + unki sub-categories
// Link format: [title, icon, slug]. Jis slug ka page bana hai (ROUTES me) wahan jaayega, baaki /soon/<slug> par.
// =====================================================================
export const MENU_SERVICES = [
  {
    key: 'loans', nav: 'Loans', slug: 'loans', icon: HandCoins,
    links: [
      ['Personal Loan', HandCoins, 'personal-loan'],
      ['Loan Against Property', Landmark, 'loan-against-property'],
      ['Business Loan', Briefcase, 'business-loans'],
      ['Two Wheeler Loan', Gauge, 'two-wheeler-loan'],
      ['Loan Against Mutual Funds', LineChart, 'loan-against-mutual-funds']]
  },
  {
    key: 'online', nav: 'Online Payments', slug: 'payments', icon: CreditCard,
    links: [
      ['Payment Gateway', CreditCard, 'payin-solutions'],
      ['Subscriptions', Repeat, 'subscriptions'],
      ['UPI Payments', Smartphone, 'upi-payments'],
      ['Standard Checkout', ClipboardCheck, 'standard-checkout'],
      ['Payments Link', Link2, 'payment-links'],
      ['Instant Settlements', Activity, 'instant-settlements']]
  },
  {
    key: 'instore', nav: 'In-Store Payments', slug: 'in-store-payments', icon: Store,
    links: [
      ['Scan to Pay (QR Stand)', QrCode, 'scan-to-pay-qr-stand'],
      ['Smart Speaker', Radar, 'smart-speaker'],
      ['Smart POS', Store, 'smart-pos'],
      ['Dynamic QR with Callback', Cpu, 'dynamic-qr-with-callback']]
  },
  {
    key: 'payouts', nav: 'Payouts', slug: 'payouts', icon: ArrowUpRight,
    links: [
      ['Instant Payouts', ArrowUpRight, 'instant-payouts'],
      ['Bulk Payout', FileBarChart, 'bulk-payout'],
      ['Connected Banking', Network, 'payout-connected-banking'],
      ['Virtual Accounts', Layers, 'payout-virtual-accounts']]
  },
  {
    key: 'software', nav: 'Software', slug: 'software', icon: Boxes,
    links: [
      ['Payroll Software', Wallet, 'payroll-software'],
      ['Billing Software', ReceiptIndianRupee, 'billing-software'],
      ['Accounting Software', Calculator, 'accounting-software'],
      ['GST Software', BadgePercent, 'gst-software'],
      ['Invoices', FileText, 'invoices']]
  }
];
export const MENU = Object.fromEntries(MENU_SERVICES.map(s => [s.key, s]));

// Current URL kis category ka hai (active tab / navbar highlight ke liye)
const MENU_PREFIX = { loans: '/loans', online: '/online-payments', paymentGateway: '/payment-gateway', software: '/payroll' };
export const menuKeyFor = p => {
  // const byLink = MENU_SERVICES.find(s => s.links.some(l => p === soon(l[2]) || p.startsWith(soon(l[2]) + '/')));
  const byLink = MENU_SERVICES.find(s => s.links.some(l => { const u = soon(l[2]); return p === u || (u !== '/payment-gateway' && p.startsWith(u + '/')) }));
  if (byLink) return byLink.key;
  const bySlug = MENU_SERVICES.find(s => p.startsWith('/soon/' + s.slug));
  if (bySlug) return bySlug.key;
  return Object.keys(MENU_PREFIX).find(k => p.startsWith(MENU_PREFIX[k])) || null;
};

// /soon/<slug> pages ke titles (jo pehle se hain unhe override nahi karta)
[...MENU_SERVICES.map(s => [s.slug, s.nav]), ...MENU_SERVICES.flatMap(s => s.links.map(l => [l[2], l[0]]))]
  .forEach(([k, v]) => { if (!(k in SOON_TITLES)) SOON_TITLES[k] = v; });