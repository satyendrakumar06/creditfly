import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Wallet,
  CalendarCheck,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Clock,
  FileText,
  BadgeCheck,
  Building2,
  Lock,
  ChevronRight,
  HelpCircle,
  Laptop,
  Store,
  GraduationCap,
  HeartPulse,
  Rocket,
  Receipt,
  UserCheck,
  Bot,
  Briefcase
} from 'lucide-react';
import ButtonArrow from '../../../components/ButtonArrow';
import { TRUSTED } from '../../../data';
import { Section, IconBox, DemoTag } from '../../../components/ui';
import PayrollCalculator from '../components/PayrollCalculator';

const PAYROLL_FEATURES = [
  {
    title: 'Automated Salary Runs',
    desc: 'One-click payroll calculation considering leaves, attendance, overtime, bonuses, and statutory deductions.',
    icon: Wallet,
    color: 'from-brand to-mint',
    link: '/payroll/salary-processing',
  },
  {
    title: 'Unified Employee Database',
    desc: 'Complete employee lifecycle management from paperless onboarding to profiles, documents, and exits.',
    icon: Users,
    color: 'from-emerald-500 to-teal-600',
    link: '/payroll/employee-management',
  },
  {
    title: 'Attendance & Leave Sync',
    desc: 'Real-time biometric and geo-tagged mobile check-ins with automated leave quotas and manager approval loops.',
    icon: CalendarCheck,
    color: 'from-brand to-mint',
    link: '/payroll/attendance-management',
  },
  {
    title: 'Tax & Statutory Compliance',
    desc: 'Automated Indian payroll compliance: EPF, ESI, Professional Tax, TDS calculation, Form 24Q & Form 16 prep.',
    icon: ShieldCheck,
    color: 'from-brand to-emerald-500',
    link: '/payroll/tax-management',
  },
  {
    title: 'Employee Self-Service (ESS)',
    desc: 'Consumer-grade mobile portal for payslip downloads, leave applications, expense claims, and tax declarations.',
    icon: UserCheck,
    color: 'from-amber-500 to-orange-500',
    link: '/payroll/employee-portal',
  },
  {
    title: 'Real-Time Cost Analytics',
    desc: 'Department-level salary distribution, headcount trends, overtime costs, and customizable financial exports.',
    icon: TrendingUp,
    color: 'from-rose-500 to-pink-500',
    link: '/payroll/payroll-reports',
  },
];

const INDUSTRIES = [
  {
    name: 'Tech & Startups',
    icon: Rocket,
    tag: 'Fast Scaling Teams',
    desc: 'Onboard developers in 2 minutes, handle hybrid attendance, stock grants, and flexible salary structures.',
  },
  {
    name: 'SMEs & Trading',
    icon: Store,
    tag: 'Multi-branch Simplicity',
    desc: 'Biometric device sync, shift management, attendance deductions, and transparent payslips for staff.',
  },
  {
    name: 'Enterprises & Corporates',
    icon: Building2,
    tag: 'Strict Audit Readiness',
    desc: 'Multi-level approval chains, department budget locks, Form 16 batches, and quarterly compliance reconciliations.',
  },
  {
    name: 'Healthcare & Clinics',
    icon: HeartPulse,
    tag: '24/7 Shift Rosters',
    desc: 'Rotating nurse and doctor shift rosters, compensatory off rules, and emergency attendance overrides.',
  },
];

const PAYROLL_FAQS = [
  {
    q: 'How does Creditfly Payroll automate monthly salary calculations?',
    a: 'Creditfly aggregates punch logs, approved leaves, and loss-of-pay records from the Attendance module, calculates gross earnings including allowances, deducts statutory amounts (PF, ESI, PT, TDS), and produces final net salary sheets ready for approval.',
  },
  {
    q: 'Are statutory Indian payroll deductions (PF, ESI, PT, TDS) supported?',
    a: 'Yes. The system incorporates configurable Indian payroll rules including Employee & Employer EPF (12%), ESI (0.75% / 3.25% for eligible wages <= ₹21,000), state-wise Professional Tax, and automatic TDS computation under both New (115BAC) and Old tax regimes.',
  },
  {
    q: 'Can employees view and download their payslips on mobile?',
    a: 'Yes. Employees can log into the dedicated Employee Self-Service (ESS) mobile-first portal to preview payslips, download PDFs, check leave balances, and submit expense reimbursements from any smartphone.',
  },
  {
    q: 'How does the multi-step payroll approval workflow work?',
    a: 'HR administrators initiate a 7-step review: selecting the month, reviewing employees, calculating gross salary, inspecting deductions, validating summary totals, applying dual-authorization approval, and generating payslips in batch.',
  },
  {
    q: 'Can we switch between different administrative and employee roles?',
    a: 'Yes, Creditfly Payroll features a role-based access interface allowing you to preview the system as Super Admin, HR Admin, Payroll Manager, Department Manager, or an individual Employee.',
  },
  {
    q: 'Is actual salary disbursement performed directly by this frontend?',
    a: 'No. As clearly labeled throughout the platform, live funds disbursement requires an authorized banking API integration and approved partner bank clearing. The platform generates verified bank batch files and audit records.',
  },
];

export default function PayrollHome() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-6 md:pt-12 pb-8 md:pb-14 overflow-hidden">
        <div className="grid-bg absolute inset-0 pointer-events-none" />
        <div data-parallax="-18" className="absolute -top-20 right-0 w-96 h-96 rounded-full bg-brand/20 blur-3xl pointer-events-none" />
        <div data-parallax="14" className="absolute top-40 -left-24 w-72 h-72 rounded-full bg-mint/20 blur-3xl pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.05fr_.95fr] gap-8 lg:gap-12 items-center">
          <div className="max-w-3xl" data-r>
            <div className="chip !py-1.5">
              <Sparkles size={14} className="text-brand" />
              <span>Next-Generation HRMS & Payroll Ecosystem</span>
              <DemoTag>Phase 4</DemoTag>
            </div>

            <h1 className="hero-heading mt-4 text-[34px] leading-[1.08] sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-ink">
              Payroll Simplified.
              <br />
              <span className="grad-text">
                People Empowered.
              </span>
            </h1>

            <p className="mt-4 text-mute md:text-lg max-w-xl">
              Manage employees, automate salary processing and simplify your HR operations with Creditfly Payroll.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Link
                to="/payroll/employee-management"
                className="btn-p site-button !py-3.5"
              >
                <span>Explore Payroll Solutions</span>
                <ButtonArrow />
              </Link>
              <Link
                to="/payroll/employee-onboarding"
                className="btn-g !py-3.5"
              >
                <span>Get Started</span>
              </Link>
              <Link
                to="/payroll/employee-portal"
                className="btn-g !py-3.5"
              >
                <UserCheck size={16} />
                <span>Employee Portal</span>
              </Link>
            </div>
          </div>

          {/* Animated Payroll Dashboard Illustration */}
          <div className="w-full min-w-0" data-r>
            <div className="glass glass-strong rounded-[32px] p-4 sm:p-7 shadow-2xl border border-brand/30 relative overflow-hidden backdrop-blur-2xl">
              <div className="absolute top-0 right-0 w-80 h-80 bg-brand/10 blur-3xl pointer-events-none" />
              
              {/* Top Dashboard Window Header */}
              <div className="flex items-center justify-between pb-5 border-b border-line mb-6">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-rose-400" />
                  <span className="w-3 h-3 rounded-full bg-amber-400" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="text-xs font-bold text-mute ml-2 hidden sm:inline">
                    Creditfly HRMS Operations · Live Overview
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Payroll Cycle: November 2026 Active
                  </span>
                </div>
              </div>

              {/* 5 Required Preview Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
                {/* 1. Total Employees */}
                <div className="p-4 rounded-2xl glass border border-line hover:border-brand/40 transition-all group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-mute font-semibold">Total Employees</span>
                    <span className="w-7 h-7 rounded-lg bg-brand/10 text-brand grid place-items-center">
                      <Users size={15} />
                    </span>
                  </div>
                  <div className="text-2xl font-black text-ink">142</div>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold mt-1 flex items-center gap-1">
                    <TrendingUp size={12} /> +6 this month
                  </p>
                </div>

                {/* 2. Monthly Payroll */}
                <div className="p-4 rounded-2xl glass border border-line hover:border-brand/40 transition-all group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-mute font-semibold">Monthly Payroll</span>
                    <span className="w-7 h-7 rounded-lg bg-brand/10 text-brand grid place-items-center">
                      <Wallet size={15} />
                    </span>
                  </div>
                  <div className="text-2xl font-black text-ink">₹84.6L</div>
                  <p className="text-[11px] text-mute font-semibold mt-1">
                    Gross monthly liability
                  </p>
                </div>

                {/* 3. Salary Processed */}
                <div className="p-4 rounded-2xl glass border border-line hover:border-brand/40 transition-all group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-mute font-semibold">Salary Processed</span>
                    <span className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-500 grid place-items-center">
                      <CheckCircle2 size={15} />
                    </span>
                  </div>
                  <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">98.6%</div>
                  <p className="text-[11px] text-mute font-semibold mt-1">
                    138 of 142 finalized
                  </p>
                </div>

                {/* 4. Attendance Overview */}
                <div className="p-4 rounded-2xl glass border border-line hover:border-brand/40 transition-all group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-mute font-semibold">Attendance Today</span>
                    <span className="w-7 h-7 rounded-lg bg-mint/10 text-mint grid place-items-center">
                      <CalendarCheck size={15} />
                    </span>
                  </div>
                  <div className="text-2xl font-black text-ink">95.8%</div>
                  <p className="text-[11px] text-mute font-semibold mt-1">
                    136 present · 4 on leave
                  </p>
                </div>

                {/* 5. Pending Approvals */}
                <div className="col-span-2 lg:col-span-1 p-4 rounded-2xl glass border border-brand/40 bg-brand/5 hover:border-brand transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-brand dark:text-mint font-bold">Pending Approvals</span>
                    <span className="w-7 h-7 rounded-lg bg-amber-500/15 text-amber-500 grid place-items-center">
                      <Clock size={15} />
                    </span>
                  </div>
                  <div className="text-2xl font-black text-amber-500">7</div>
                  <p className="text-[11px] text-mute font-semibold mt-1">
                    4 leaves · 3 claims
                  </p>
                </div>
              </div>

              {/* Lower Visual Strip: Quick Workflow Trigger */}
              <div className="mt-5 pt-4 border-t border-line/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 text-mute">
                  <ShieldCheck size={15} className="text-brand" />
                  <span>Statutory Compliance: EPF & ESIC Challans Generated</span>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    to="/payroll/salary-processing"
                    className="font-bold text-brand dark:text-mint hover:underline flex items-center gap-1"
                  >
                    <span>Run Payroll Workflow</span>
                    <ChevronRight size={14} />
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUSTED BUSINESSES */}
      <section className="py-8 border-y border-line/40 bg-night/5 dark:bg-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-mute mb-6">
            Powering Payroll & Human Capital For India's Leading Companies
          </p>
          <div className="overflow-hidden" aria-label="Trusted companies">
            <div className="marquee w-max">
              {[0, 1].map(copy => (
                <div key={copy} className="flex shrink-0 items-center gap-8 md:gap-14 pr-8 md:pr-14" aria-hidden={copy === 1}>
                  {TRUSTED.map(([name, Icon]) => (
                    <div key={name} className="flex items-center gap-2 text-ink/80 font-bold text-sm whitespace-nowrap">
                      <Icon size={19} className="text-brand" />
                      <span>{name}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. PAYROLL FEATURES */}
      <Section
        id="features"
        eyebrow="Enterprise HRMS & Payroll Suite"
        title="Everything Your HR & Finance Team Needs"
        sub="Seamlessly bridge workforce management, automated salary disbursals, statutory compliance, and employee satisfaction."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-stagger>
          {PAYROLL_FEATURES.map(feat => {
            const Icon = feat.icon;
            return (
              <Link
                key={feat.title}
                to={feat.link}
                className="group relative p-6 rounded-3xl glass hover:border-brand/50 transition-all hover:-translate-y-1 duration-300 flex flex-col justify-between"
              >
                <div>
                  <span className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.color} text-white grid place-items-center shadow-lg shadow-black/10 mb-5`}>
                    <Icon size={22} />
                  </span>
                  <h3 className="text-lg font-extrabold text-ink group-hover:text-brand dark:group-hover:text-mint transition-colors">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm text-mute leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-line/60 flex items-center justify-between text-xs font-bold text-brand dark:text-mint">
                  <span>Explore Module</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </Section>

      {/* 4. EMPLOYEE MANAGEMENT DEEP-DIVE */}
      <section className="py-16 md:py-24 border-t border-line/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6" data-r>
              <span className="chip !bg-emerald-500/10 !text-emerald-600 dark:!text-emerald-400">Employee Management</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-black tracking-tight text-ink">
                Centralized Employee Records, From Day One to Offboarding
              </h2>
              <p className="mt-4 text-mute text-base leading-relaxed">
                Maintain comprehensive profiles with personal info, salary structures, bank accounts, statutory IDs, emergency contacts, and verified employment documents in one unified directory.
              </p>

              <div className="mt-6 space-y-3.5">
                {[
                  'Paperless 5-step digital onboarding wizard with document uploads',
                  'Department & designation hierarchy with grade salary bands',
                  'Instant search, multi-parameter filters, and employee detail drawers',
                  'Encrypted storage for Aadhaar, PAN, and Form 16 documents'
                ].map(item => (
                  <div key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                    <span className="font-medium text-ink">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-3">
                <Link
                  to="/payroll/employee-directory"
                  className="px-5 py-2.5 rounded-xl bg-brand text-white font-bold text-xs shadow-md shadow-brand/20 hover:bg-brand transition-colors"
                >
                  View Employee Directory
                </Link>
                <Link
                  to="/payroll/employee-onboarding"
                  className="px-5 py-2.5 rounded-xl glass hover:border-brand font-bold text-xs transition-colors"
                >
                  Launch Onboarding
                </Link>
              </div>
            </div>

            {/* Visual Interactive Directory Snippet */}
            <div className="lg:col-span-6" data-r>
              <div className="glass glass-strong rounded-3xl p-5 border border-brand/20 shadow-xl space-y-3">
                <div className="flex items-center justify-between pb-3 border-b border-line text-xs font-bold">
                  <span className="text-mute uppercase tracking-wider">Employee Directory Snapshot</span>
                  <span className="text-brand dark:text-mint">15 Active Team Members</span>
                </div>
                
                {[
                  { name: 'Priya Sharma', role: 'Senior Full Stack Engineer', dept: 'Engineering', id: 'CF-EMP-1001', st: 'Active' },
                  { name: 'Aanya Sen', role: 'Lead Product Manager', dept: 'Product & Design', id: 'CF-EMP-1003', st: 'Active' },
                  { name: 'Rohan Mehra', role: 'Financial Controller', dept: 'Finance & Accounts', id: 'CF-EMP-1004', st: 'Active' },
                ].map(emp => (
                  <div key={emp.id} className="p-3 rounded-2xl glass flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand to-emerald-500 text-white font-bold grid place-items-center text-xs">
                        {emp.name.split(' ').map(n => n[0]).join('')}
                      </span>
                      <div>
                        <div className="font-bold text-ink">{emp.name}</div>
                        <div className="text-[11px] text-mute">{emp.role} · {emp.dept}</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-[10px]">
                      {emp.st}
                    </span>
                  </div>
                ))}

                <Link
                  to="/payroll/employee-directory"
                  className="block text-center py-2 rounded-xl bg-brand/10 text-brand dark:text-mint font-bold text-xs hover:bg-brand/20 transition-colors"
                >
                  View All Employees in Directory →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. LIVE PAYROLL CALCULATOR SECTION */}
      <section className="py-16 bg-gradient-to-b from-transparent via-brand/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10" data-r>
            <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Interactive Tool</span>
            <h2 className="mt-3 text-3xl font-black text-ink">Salary, Deductions & Take-Home Calculator</h2>
            <p className="mt-2 text-mute text-sm">
              Adjust basic salary, allowances, and bonuses to see instant breakdowns of Gross, PF, ESI, TDS, and Net Salary.
            </p>
          </div>
          <PayrollCalculator />
        </div>
      </section>

      {/* 6. AUTOMATED SALARY PROCESSING WORKFLOW */}
      <Section
        id="workflow"
        eyebrow="7-Step Payroll Workflow"
        title="Flawless Monthly Salary Runs in Minutes"
        sub="A guided, audit-ready sequence that prevents double payouts, accounts for loss-of-pay, and prepares digital bank files."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" data-stagger>
          {[
            { step: '01', title: 'Select Payroll Month', desc: 'Choose pay cycle and lock previous month registers.' },
            { step: '02', title: 'Review Employees', desc: 'Verify joiners, exits, unpaid leave days, and overtime.' },
            { step: '03', title: 'Calculate Salary', desc: 'Auto-compute gross pay according to salary structures.' },
            { step: '04', title: 'Review Deductions', desc: 'Inspect EPF, ESI, Professional Tax, and TDS deductions.' },
            { step: '05', title: 'Review Summary', desc: 'Validate department totals and overall disbursement pool.' },
            { step: '06', title: 'Approve Payroll', desc: 'Dual-factor manager signoff with immutable audit record.' },
            { step: '07', title: 'Generate Payslips', desc: 'Instant batch PDF generation & employee portal delivery.' },
            { step: '08', title: 'Disbursement Ready', desc: 'Export NACH/RTGS bank batches for partner bank release.' },
          ].map(st => (
            <div key={st.step} className="p-5 rounded-2xl glass border border-line relative overflow-hidden">
              <span className="text-3xl font-black text-brand/20 absolute top-3 right-4 font-mono">
                {st.step}
              </span>
              <span className="w-7 h-7 rounded-lg bg-brand/10 text-brand dark:text-mint font-bold text-xs grid place-items-center mb-3">
                {st.step}
              </span>
              <h4 className="font-bold text-ink text-sm">{st.title}</h4>
              <p className="text-xs text-mute mt-1 leading-relaxed">{st.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/payroll/salary-processing"
            className="site-button inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-sm shadow-lg shadow-brand/20 hover:scale-105 transition-all"
          >
            <span>Open Salary Processing Workflow</span>
            <ButtonArrow />
          </Link>
        </div>
      </Section>

      {/* 7. ATTENDANCE & LEAVE MANAGEMENT */}
      <section className="py-16 border-t border-line/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1" data-r>
              <div className="glass glass-strong rounded-3xl p-6 border border-line shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-line text-xs font-bold">
                  <span className="text-mute uppercase tracking-wider">Leave Balance Overview</span>
                  <span className="text-emerald-500">Live Quotas</span>
                </div>
                
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-brand/10 border border-brand/20">
                    <span className="text-xs text-brand dark:text-mint font-bold block">Casual Leave</span>
                    <span className="text-xl font-black text-ink mt-0.5 block">6 Left</span>
                    <span className="text-[10px] text-mute">Quota: 12</span>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20">
                    <span className="text-xs text-amber-600 dark:text-amber-400 font-bold block">Sick Leave</span>
                    <span className="text-xl font-black text-ink mt-0.5 block">7 Left</span>
                    <span className="text-[10px] text-mute">Quota: 10</span>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                    <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold block">Earned Leave</span>
                    <span className="text-xl font-black text-ink mt-0.5 block">12 Left</span>
                    <span className="text-[10px] text-mute">Quota: 18</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl glass border border-line text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-brand" />
                    <span>Today's Check-in Status:</span>
                  </div>
                  <span className="font-bold text-emerald-500">09:15 AM (Punched In)</span>
                </div>

                <Link
                  to="/payroll/leave-management"
                  className="block text-center py-2.5 rounded-xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs"
                >
                  Apply for Leave / Manage Approvals →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2" data-r>
              <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Attendance & Leaves</span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-black text-ink">
                Automated Attendance That Directly Feeds Salary Runs
              </h2>
              <p className="mt-4 text-mute text-base leading-relaxed">
                Eliminate manual spreadsheets. Track daily punch-in logs, biometric scanner feeds, late arrival deductions, shift schedules, and statutory holiday calendars seamlessly.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 text-sm font-semibold text-ink">
                <div className="flex items-center gap-2">
                  <BadgeCheck size={18} className="text-brand" />
                  <span>Configurable Shift Rosters</span>
                </div>
                <div className="flex items-center gap-2">
                  <BadgeCheck size={18} className="text-brand" />
                  <span>Geo-fenced Mobile Punch</span>
                </div>
                <div className="flex items-center gap-2">
                  <BadgeCheck size={18} className="text-brand" />
                  <span>Holiday Calendar Sync</span>
                </div>
                <div className="flex items-center gap-2">
                  <BadgeCheck size={18} className="text-brand" />
                  <span>Manager Approval Loops</span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <Link
                  to="/payroll/attendance-management"
                  className="px-5 py-2.5 rounded-xl bg-brand text-white font-bold text-xs hover:bg-brand transition-colors"
                >
                  View Attendance Hub
                </Link>
                <Link
                  to="/payroll/shift-management"
                  className="px-5 py-2.5 rounded-xl glass hover:border-brand font-bold text-xs transition-colors"
                >
                  Manage Shifts
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. TAX & COMPLIANCE */}
      <Section
        id="compliance"
        eyebrow="Statutory Precision"
        title="Stay 100% Audit-Ready with Automated Indian Compliance"
        sub="From monthly EPF ECR challans and ESIC filings to quarterly Form 24Q returns and annual Form 16s."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-stagger>
          {[
            { name: 'Income Tax & TDS', sub: 'Section 192, New vs Old Tax Regime, Form 24Q prep and TRACES integration.', link: '/payroll/tax-management' },
            { name: 'EPF & ECR Challans', sub: '12% Employee + Employer contribution calculations with ECR text file export.', link: '/payroll/pf' },
            { name: 'ESIC Management', sub: '0.75% employee & 3.25% employer contributions for wages up to ₹21,000.', link: '/payroll/esi' },
            { name: 'Professional Tax (PT)', sub: 'State-specific slab configurations for Karnataka, Maharashtra, and other states.', link: '/payroll/statutory-compliance' },
          ].map(comp => (
            <Link
              key={comp.name}
              to={comp.link}
              className="p-6 rounded-2xl glass hover:border-brand transition-all group flex flex-col justify-between"
            >
              <div>
                <span className="w-10 h-10 rounded-xl bg-brand/10 text-brand dark:text-mint grid place-items-center mb-4">
                  <ShieldCheck size={20} />
                </span>
                <h4 className="font-extrabold text-ink group-hover:text-brand dark:group-hover:text-mint transition-colors">
                  {comp.name}
                </h4>
                <p className="mt-2 text-xs text-mute leading-relaxed">{comp.sub}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-line/60 text-xs font-bold text-brand dark:text-mint flex items-center justify-between">
                <span>View Details</span>
                <ChevronRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* 9. EMPLOYEE SELF-SERVICE (ESS) PREVIEW */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-brand/10 via-emerald-500/5 to-brand/10 border-y border-line">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center" data-r>
          <span className="chip !bg-brand !text-white">Employee Self-Service Portal</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-black text-ink max-w-2xl mx-auto">
            A Consumer Banking Feel for Your Employees
          </h2>
          <p className="mt-3 text-mute text-base max-w-xl mx-auto">
            Give your workforce the freedom to download encrypted payslips, track leave requests, submit expense receipts, and manage tax declarations in seconds.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/payroll/employee-portal"
              className="px-6 py-3.5 rounded-2xl bg-brand text-white font-bold text-sm shadow-xl shadow-brand/30 hover:bg-brand hover:scale-105 transition-all flex items-center gap-2"
            >
              <UserCheck size={18} />
              <span>Launch Employee Self-Service Demo</span>
            </Link>
            <Link
              to="/payroll/payslip-management"
              className="px-6 py-3.5 rounded-2xl glass hover:border-brand font-bold text-sm text-ink transition-colors flex items-center gap-2"
            >
              <FileText size={18} />
              <span>Sample Payslip Generator</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 10. INDUSTRY SOLUTIONS */}
      <Section
        id="industries"
        eyebrow="Tailored Solutions"
        title="Built for High-Velocity Modern Businesses"
        sub="Whether scaling from 10 to 500 team members or managing distributed workforces across India."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-stagger>
          {INDUSTRIES.map(ind => {
            const Icon = ind.icon;
            return (
              <div key={ind.name} className="p-6 rounded-3xl glass border border-line flex flex-col justify-between">
                <div>
                  <span className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand to-emerald-500 text-white grid place-items-center mb-4 shadow-md">
                    <Icon size={20} />
                  </span>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand dark:text-mint block mb-1">
                    {ind.tag}
                  </span>
                  <h4 className="text-lg font-black text-ink">{ind.name}</h4>
                  <p className="mt-2 text-xs text-mute leading-relaxed">{ind.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 11. WHY CREDITFLY PAYROLL */}
      <Section
        id="why"
        eyebrow="The Creditfly Advantage"
        title="Why Forward-Looking HR Teams Choose Creditfly"
        sub="Unified financial technology that connects salaries, corporate lending, and merchant payments under one roof."
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-stagger>
          <div className="p-6 rounded-3xl glass border border-line">
            <span className="w-10 h-10 rounded-xl bg-brand/10 text-brand dark:text-mint grid place-items-center mb-4">
              <Bot size={20} />
            </span>
            <h4 className="text-base font-extrabold text-ink">Smart Auto-Reconciliation</h4>
            <p className="text-xs text-mute mt-2 leading-relaxed">
              No mismatch between attendance logs and salary disbursements. Discrepancies are flagged prior to final payroll lock.
            </p>
          </div>
          <div className="p-6 rounded-3xl glass border border-line">
            <span className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 grid place-items-center mb-4">
              <Lock size={20} />
            </span>
            <h4 className="text-base font-extrabold text-ink">Role-Based Granular Access</h4>
            <p className="text-xs text-mute mt-2 leading-relaxed">
              Super Admins, HR managers, and employees see only what they are authorized to view with complete cryptographic audit logging.
            </p>
          </div>
          <div className="p-6 rounded-3xl glass border border-line">
            <span className="w-10 h-10 rounded-xl bg-brand/10 text-brand grid place-items-center mb-4">
              <Sparkles size={20} />
            </span>
            <h4 className="text-base font-extrabold text-ink">Zero On-Premises Overhead</h4>
            <p className="text-xs text-mute mt-2 leading-relaxed">
              100% cloud-native architecture that runs securely in modern browsers without cumbersome desktop software or server setup.
            </p>
          </div>
        </div>
      </Section>

      {/* 12. TESTIMONIALS */}
      <section className="py-16 border-t border-line/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10" data-r>
            <span className="chip">Client Feedback</span>
            <h2 className="mt-3 text-3xl font-black text-ink">Loved by HR Leaders & Finance Controllers</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-stagger>
            {[
              {
                quote: 'Creditfly Payroll cut our month-end salary processing time from 4 days to less than 45 minutes. The attendance and statutory EPF sync is flawless.',
                author: 'Radhika Sen',
                title: 'VP of People, Novabank India',
              },
              {
                quote: 'The Employee Portal feels just like a consumer fintech app. Our team loves the instant payslip downloads and effortless leave requests.',
                author: 'Alok Nambiar',
                title: 'Head of Operations, Orbitly Tech',
              },
              {
                quote: 'Having Loan services, Payment Gateway, and Payroll all integrated under one Creditfly ecosystem saved our finance department dozens of hours each week.',
                author: 'Shalini Verma',
                title: 'Chief Financial Officer, Paybridge Solutions',
              },
            ].map(test => (
              <div key={test.author} className="p-6 rounded-3xl glass border border-line flex flex-col justify-between">
                <p className="text-xs text-mute italic leading-relaxed">
                  "{test.quote}"
                </p>
                <div className="mt-5 pt-4 border-t border-line/60">
                  <div className="font-bold text-ink text-xs">{test.author}</div>
                  <div className="text-[11px] text-mute">{test.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13. FAQ SECTION */}
      <Section
        id="faq"
        eyebrow="Frequently Asked Questions"
        title="Everything You Need to Know"
        sub="Answers to common questions regarding salary calculations, statutory rules, and security."
      >
        <div className="max-w-3xl mx-auto space-y-3" data-r>
          {PAYROLL_FAQS.map((faq, idx) => (
            <div
              key={idx}
              className="glass rounded-2xl overflow-hidden border border-line"
            >
              <button
                type="button"
                aria-expanded={openFaq === idx}
                aria-controls={`payroll-faq-answer-${idx}`}
                onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                className="w-full text-left p-4 sm:p-5 flex items-center justify-between gap-4 font-bold text-sm text-ink"
              >
                <span>{faq.q}</span>
                <ChevronRight
                  size={16}
                  className={`text-mute transition-transform duration-300 shrink-0 ${openFaq === idx ? 'rotate-90 text-brand' : ''}`}
                />
              </button>
              <div
                id={`payroll-faq-answer-${idx}`}
                aria-hidden={openFaq !== idx}
                className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${openFaq === idx ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className={`px-4 pb-5 sm:px-5 text-xs text-mute leading-relaxed border-t border-line/40 pt-3 transition-opacity duration-200 ${openFaq === idx ? 'opacity-100' : 'opacity-0'}`}>
                  {faq.a}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 14. FINAL CTA */}
      <section className="py-20 bg-gradient-to-br from-brand/10 via-bg to-mint/10 dark:from-deep/20 dark:via-night dark:to-emerald-950/20 border-t border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center" data-r>
          <span className="w-14 h-14 rounded-3xl bg-gradient-to-br from-brand to-emerald-500 text-white grid place-items-center mx-auto mb-6 shadow-xl shadow-brand/30">
            <Users size={28} />
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-ink tracking-tight">
            Ready to Transform Your Payroll Operations?
          </h2>
          <p className="mt-4 text-mute text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Join hundreds of high-growth companies that rely on Creditfly for automated payroll, punctuality tracking, and happy employees.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/payroll/admin-dashboard"
              className="site-button px-8 py-4 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-extrabold text-sm shadow-xl shadow-brand/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
            >
              <span>Explore Admin Dashboard</span>
              <ButtonArrow />
            </Link>
            <Link
              to="/payroll/employee-onboarding"
              className="px-8 py-4 rounded-2xl glass hover:border-brand font-bold text-sm text-ink transition-colors"
            >
              <span>Start Employee Onboarding</span>
            </Link>
          </div>

          <p className="mt-6 text-xs text-mute">
            Live demonstration environment · Enterprise banking APIs connected on production rollout
          </p>
        </div>
      </section>

    </div>
  );
}
