import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  UserPlus,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  UploadCloud,
  FileText,
  ShieldCheck,
  Building2,
  CreditCard,
  User,
  Sparkles,
  Info
} from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

const STEPS = [
  { id: 1, title: 'Personal Info', desc: 'Identity & Contacts' },
  { id: 2, title: 'Employment', desc: 'Role, Dept & Manager' },
  { id: 3, title: 'Salary & Bank', desc: 'Compensation & Account' },
  { id: 4, title: 'Statutory IDs', desc: 'PAN, Aadhaar & PF' },
  { id: 5, title: 'Review & Submit', desc: 'Verification Dossier' },
];

export default function EmployeeOnboardingPage() {
  const navigate = useNavigate();
  const { addEmployee, departments } = usePayroll();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Personal
    name: 'Siddharth Rao',
    gender: 'Male',
    dob: '1995-07-22',
    bloodGroup: 'B+',
    email: 'siddharth.rao@creditfly.in',
    phone: '+91 98760 12345',
    currentAddress: 'Indiranagar 100ft Road, Bengaluru, Karnataka 560038',
    emergencyContactName: 'Vasundhara Rao',
    emergencyContactRelation: 'Mother',
    emergencyContactPhone: '+91 98760 99999',

    // Step 2: Employment
    id: `CF-EMP-${Math.floor(1016 + Math.random() * 50)}`,
    department: 'Engineering',
    designation: 'Senior Backend Engineer',
    manager: 'Vikram Malhotra',
    joiningDate: new Date().toISOString().split('T')[0],
    type: 'Full-time Regular',
    location: 'Bengaluru HQ',
    shift: 'General Shift',

    // Step 3: Salary & Bank
    ctc: 2100000,
    basic: 87500,
    hra: 43750,
    allowances: 43750,
    bankName: 'HDFC Bank Ltd',
    accountNumber: '50100481928312',
    ifsc: 'HDFC0000240',

    // Step 4: Statutory
    pan: 'BSDRP8819Q',
    aadhaar: '8910 2341 5521',
    uan: '101928374650',
    esic: 'Not Applicable (Gross > ₹21k)',
    uploadedFiles: ['Aadhaar_Front_Back.pdf', 'PAN_Card_Copy.pdf', 'Relieving_Letter_Past_Employer.pdf'],
  });

  const updateField = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(1, prev - 1));
  };

  const handleSubmit = () => {
    // Construct standard employee payload
    const gross = Number(formData.basic) + Number(formData.hra) + Number(formData.allowances);
    const pf = Math.round(Number(formData.basic) * 0.12);
    const pt = 200;
    const tds = 18500;
    const totalDeductions = pf + pt + tds;
    const netSalary = gross - totalDeductions;

    const newEmployee = {
      id: formData.id,
      name: formData.name,
      avatar: formData.name.split(' ').map(n => n[0]).join(''),
      email: formData.email,
      phone: formData.phone,
      department: formData.department,
      designation: formData.designation,
      joiningDate: formData.joiningDate,
      status: 'Active',
      type: formData.type,
      manager: formData.manager,
      location: formData.location,
      shift: formData.shift,
      ctc: Number(formData.ctc),
      salary: {
        basic: Number(formData.basic),
        hra: Number(formData.hra),
        conveyance: 1600,
        specialAllowance: Number(formData.allowances) - 1600,
        medicalAllowance: 5000,
        gross,
        pfEmployee: pf,
        pfEmployer: pf,
        esiEmployee: 0,
        esiEmployer: 0,
        pt,
        tds,
        totalDeductions,
        netSalary,
      },
      bank: {
        accountName: formData.name,
        bankName: formData.bankName,
        accountNumber: `••••••••${formData.accountNumber.slice(-4)}`,
        ifsc: formData.ifsc,
        pan: formData.pan,
        uan: formData.uan,
      },
      emergencyContact: {
        name: formData.emergencyContactName,
        relation: formData.emergencyContactRelation,
        phone: formData.emergencyContactPhone,
      },
      leaves: { cl: 12, sl: 10, el: 18 },
      documents: formData.uploadedFiles.map(fn => ({
        name: fn,
        status: 'Verified',
        date: formData.joiningDate,
        size: '1.5 MB',
      })),
    };

    addEmployee(newEmployee);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="glass glass-strong rounded-3xl p-8 border border-brand/30 shadow-2xl space-y-5">
          <span className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-500 grid place-items-center mx-auto shadow-lg animate-bounce">
            <CheckCircle2 size={36} />
          </span>
          <span className="chip !bg-emerald-500/10 !text-emerald-600 dark:!text-emerald-400">
            Onboarding Completed Successfully
          </span>
          <h2 className="text-3xl font-black text-ink">Welcome to Creditfly!</h2>
          <p className="text-sm text-mute leading-relaxed">
            Employee record for <b className="text-ink">{formData.name}</b> (<span className="font-mono text-brand dark:text-mint font-bold">{formData.id}</span>) has been generated. Profile is now active in the directory, assigned to the {formData.department} department, and integrated into the upcoming payroll cycle.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/payroll/employee-directory"
              className="px-6 py-3 rounded-2xl bg-brand text-white font-bold text-xs shadow-lg hover:bg-brand transition-colors"
            >
              View in Employee Directory
            </Link>
            <button
              onClick={() => {
                setIsSuccess(false);
                setCurrentStep(1);
                setFormData(prev => ({
                  ...prev,
                  id: `CF-EMP-${Math.floor(1020 + Math.random() * 50)}`,
                  name: '',
                  email: '',
                }));
              }}
              className="px-6 py-3 rounded-2xl glass hover:border-brand font-bold text-xs"
            >
              Onboard Another Employee
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Human Resources</span>
        <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">New Employee Onboarding Wizard</h1>
        <p className="text-xs sm:text-sm text-mute mt-1">
          Complete the 5-step registration process to activate an employee profile and configure their salary parameters.
        </p>
      </div>

      {/* Progress Stepper Bar */}
      <div className="grid grid-cols-5 gap-2 mb-8">
        {STEPS.map(st => {
          const isDone = currentStep > st.id;
          const isCurrent = currentStep === st.id;
          return (
            <div
              key={st.id}
              className={`p-3 rounded-2xl border transition-all text-left ${
                isCurrent
                  ? 'glass border-brand bg-brand/10 shadow-md'
                  : isDone
                  ? 'glass border-emerald-500/40'
                  : 'glass border-line opacity-50'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[10px] font-black uppercase tracking-wider ${
                  isCurrent ? 'text-brand dark:text-mint' : isDone ? 'text-emerald-500' : 'text-mute'
                }`}>
                  Step 0{st.id}
                </span>
                {isDone && <CheckCircle2 size={13} className="text-emerald-500" />}
              </div>
              <div className="text-xs font-bold text-ink truncate">{st.title}</div>
              <div className="text-[10px] text-mute truncate hidden sm:block">{st.desc}</div>
            </div>
          );
        })}
      </div>

      {/* Wizard Form Body Container */}
      <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl">
        
        {/* Step 1: Personal Information */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h3 className="text-base font-extrabold text-ink pb-2 border-b border-line flex items-center gap-2">
              <User size={18} className="text-brand" />
              <span>Step 1: Personal & Emergency Contact Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-ink block mb-1">Full Name (as per PAN Card) *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => updateField('name', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Gender *</label>
                <select
                  value={formData.gender}
                  onChange={e => updateField('gender', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Non-Binary">Non-Binary / Other</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Date of Birth *</label>
                <input
                  type="date"
                  value={formData.dob}
                  onChange={e => updateField('dob', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Blood Group</label>
                <input
                  type="text"
                  value={formData.bloodGroup}
                  onChange={e => updateField('bloodGroup', e.target.value)}
                  placeholder="e.g. B+, O+, A+"
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Work / Personal Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={e => updateField('email', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Mobile Phone Number *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={e => updateField('phone', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-xs text-ink block mb-1">Residential Address</label>
              <textarea
                rows="2"
                value={formData.currentAddress}
                onChange={e => updateField('currentAddress', e.target.value)}
                className="w-full bg-card px-3.5 py-2 rounded-xl border border-line text-xs font-semibold outline-none focus:border-brand text-ink resize-none"
              />
            </div>

            <div className="pt-2 border-t border-line/60">
              <span className="text-xs font-bold text-mute uppercase tracking-wider block mb-3">Emergency Contact</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="font-bold text-ink block mb-1">Contact Name</label>
                  <input
                    type="text"
                    value={formData.emergencyContactName}
                    onChange={e => updateField('emergencyContactName', e.target.value)}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="font-bold text-ink block mb-1">Relationship</label>
                  <input
                    type="text"
                    value={formData.emergencyContactRelation}
                    onChange={e => updateField('emergencyContactRelation', e.target.value)}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="font-bold text-ink block mb-1">Emergency Phone</label>
                  <input
                    type="tel"
                    value={formData.emergencyContactPhone}
                    onChange={e => updateField('emergencyContactPhone', e.target.value)}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line outline-none focus:border-brand"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Employment Details */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <h3 className="text-base font-extrabold text-ink pb-2 border-b border-line flex items-center gap-2">
              <Building2 size={18} className="text-brand" />
              <span>Step 2: Department, Designation & Reporting Hierarchy</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-ink block mb-1">Employee ID (Auto-Generated)</label>
                <input
                  type="text"
                  value={formData.id}
                  onChange={e => updateField('id', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-mono font-bold text-brand dark:text-mint outline-none"
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Department *</label>
                <select
                  value={formData.department}
                  onChange={e => updateField('department', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                >
                  {departments.filter(d => d.name).map(d => (
                    <option key={d.name} value={d.name}>{d.name}</option>
                  ))}
                  <option value="Engineering">Engineering</option>
                  <option value="Product & Design">Product & Design</option>
                  <option value="Finance & Accounts">Finance & Accounts</option>
                  <option value="Human Resources">Human Resources</option>
                  <option value="Marketing & Growth">Marketing & Growth</option>
                  <option value="Sales & Partnerships">Sales & Partnerships</option>
                  <option value="Operations & IT">Operations & IT</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Designation Title *</label>
                <input
                  type="text"
                  value={formData.designation}
                  onChange={e => updateField('designation', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Reporting Manager *</label>
                <input
                  type="text"
                  value={formData.manager}
                  onChange={e => updateField('manager', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Date of Joining *</label>
                <input
                  type="date"
                  value={formData.joiningDate}
                  onChange={e => updateField('joiningDate', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Employment Type *</label>
                <select
                  value={formData.type}
                  onChange={e => updateField('type', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                >
                  <option value="Full-time Regular">Full-time Regular</option>
                  <option value="Probationary">Probationary (6 Months)</option>
                  <option value="Contractual">Fixed-term Contract</option>
                  <option value="Internship">Internship</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Work Location *</label>
                <select
                  value={formData.location}
                  onChange={e => updateField('location', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                >
                  <option value="Bengaluru HQ">Bengaluru HQ (Embassy TechVillage)</option>
                  <option value="Mumbai Tech Hub">Mumbai Tech Hub (BKC)</option>
                  <option value="Delhi NCR">Delhi NCR (CyberCity)</option>
                  <option value="Chennai Branch">Chennai Branch (OMR)</option>
                  <option value="Remote India">Remote (India)</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Assigned Shift *</label>
                <select
                  value={formData.shift}
                  onChange={e => updateField('shift', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                >
                  <option value="General Shift">General Shift (9:30 AM - 6:30 PM)</option>
                  <option value="Morning Shift">Morning Shift (7:00 AM - 4:00 PM)</option>
                  <option value="Evening Shift">Evening Shift (2:00 PM - 11:00 PM)</option>
                  <option value="Flexible Shift">Flexible Shift (Core 11 AM - 4 PM)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Salary & Bank Information */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <h3 className="text-base font-extrabold text-ink pb-2 border-b border-line flex items-center gap-2">
              <CreditCard size={18} className="text-brand" />
              <span>Step 3: Compensation Package & Bank Account</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-ink block mb-1">Annual CTC (₹) *</label>
                <input
                  type="number"
                  value={formData.ctc}
                  onChange={e => {
                    const ctcVal = Number(e.target.value);
                    const monthlyGross = Math.round(ctcVal / 12);
                    const b = Math.round(monthlyGross * 0.5);
                    const h = Math.round(b * 0.5);
                    const a = monthlyGross - b - h;
                    setFormData(prev => ({
                      ...prev,
                      ctc: ctcVal,
                      basic: b,
                      hra: h,
                      allowances: a,
                    }));
                  }}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-bold text-sm text-brand dark:text-mint outline-none focus:border-brand"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Monthly Basic Salary (₹) *</label>
                <input
                  type="number"
                  value={formData.basic}
                  onChange={e => updateField('basic', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Monthly HRA (₹) *</label>
                <input
                  type="number"
                  value={formData.hra}
                  onChange={e => updateField('hra', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Special / Other Allowances (₹)</label>
                <input
                  type="number"
                  value={formData.allowances}
                  onChange={e => updateField('allowances', e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-line/60">
              <span className="text-xs font-bold text-mute uppercase tracking-wider block mb-3">Bank Account For Salary Disbursement</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="font-bold text-ink block mb-1">Bank Name</label>
                  <input
                    type="text"
                    value={formData.bankName}
                    onChange={e => updateField('bankName', e.target.value)}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line outline-none focus:border-brand text-ink"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold text-ink block mb-1">Bank Account Number</label>
                  <input
                    type="text"
                    value={formData.accountNumber}
                    onChange={e => updateField('accountNumber', e.target.value)}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line outline-none focus:border-brand font-mono text-ink"
                    required
                  />
                </div>
                <div>
                  <label className="font-bold text-ink block mb-1">IFSC Code</label>
                  <input
                    type="text"
                    value={formData.ifsc}
                    onChange={e => updateField('ifsc', e.target.value)}
                    className="w-full bg-card px-3 py-2 rounded-xl border border-line outline-none focus:border-brand font-mono text-ink"
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Statutory IDs & Documents */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <h3 className="text-base font-extrabold text-ink pb-2 border-b border-line flex items-center gap-2">
              <ShieldCheck size={18} className="text-brand" />
              <span>Step 4: Statutory Identifiers & Verification Uploads</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-bold text-ink block mb-1">Permanent Account Number (PAN) *</label>
                <input
                  type="text"
                  value={formData.pan}
                  onChange={e => updateField('pan', e.target.value.toUpperCase())}
                  placeholder="ABCDE1234F"
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-mono font-bold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Aadhaar Card Number *</label>
                <input
                  type="text"
                  value={formData.aadhaar}
                  onChange={e => updateField('aadhaar', e.target.value)}
                  placeholder="12-digit number"
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-mono font-bold outline-none focus:border-brand text-ink"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">EPFO UAN (Universal Account Number)</label>
                <input
                  type="text"
                  value={formData.uan}
                  onChange={e => updateField('uan', e.target.value)}
                  placeholder="12-digit UAN"
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-mono outline-none focus:border-brand text-ink"
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">ESIC Registration Status</label>
                <input
                  type="text"
                  value={formData.esic}
                  readOnly
                  className="w-full bg-card/60 px-3.5 py-2.5 rounded-xl border border-line text-mute outline-none"
                />
              </div>
            </div>

            <div className="pt-3 border-t border-line/60">
              <label className="font-bold text-xs text-ink block mb-2">Simulated Document Verification Files</label>
              <div className="border-2 border-dashed border-brand/30 rounded-2xl p-6 text-center hover:border-brand transition-colors">
                <UploadCloud size={28} className="text-brand mx-auto mb-2" />
                <span className="text-xs font-bold text-ink block">Drag and drop verified PDF documents</span>
                <span className="text-[11px] text-mute block mt-0.5">Government IDs, Degree Certificates, and Past Experience letters</span>
              </div>

              <div className="mt-3 space-y-2 text-xs">
                {formData.uploadedFiles.map((fn, idx) => (
                  <div key={idx} className="p-2.5 rounded-xl glass border border-line flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText size={15} className="text-brand" />
                      <span className="font-medium text-ink">{fn}</span>
                    </div>
                    <span className="text-emerald-500 text-[10px] font-bold flex items-center gap-1">
                      <CheckCircle2 size={12} /> Ready
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 5: Review & Submit */}
        {currentStep === 5 && (
          <div className="space-y-4 text-xs">
            <h3 className="text-base font-extrabold text-ink pb-2 border-b border-line flex items-center gap-2">
              <Sparkles size={18} className="text-brand" />
              <span>Step 5: Review Onboarding Dossier & Final Authorization</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl glass border border-line space-y-1">
                <span className="text-mute uppercase text-[10px] font-bold block mb-1">Personal Details</span>
                <p><span className="text-mute font-semibold">Name:</span> <b className="text-ink">{formData.name}</b></p>
                <p><span className="text-mute font-semibold">Gender:</span> {formData.gender}</p>
                <p><span className="text-mute font-semibold">DOB:</span> {formData.dob}</p>
                <p><span className="text-mute font-semibold">Email:</span> {formData.email}</p>
                <p><span className="text-mute font-semibold">Phone:</span> {formData.phone}</p>
              </div>

              <div className="p-4 rounded-2xl glass border border-line space-y-1">
                <span className="text-mute uppercase text-[10px] font-bold block mb-1">Role & Placement</span>
                <p><span className="text-mute font-semibold">Emp ID:</span> <b className="font-mono text-brand dark:text-mint">{formData.id}</b></p>
                <p><span className="text-mute font-semibold">Dept:</span> {formData.department}</p>
                <p><span className="text-mute font-semibold">Role:</span> {formData.designation}</p>
                <p><span className="text-mute font-semibold">Manager:</span> {formData.manager}</p>
                <p><span className="text-mute font-semibold">Join Date:</span> {formData.joiningDate}</p>
              </div>

              <div className="p-4 rounded-2xl glass border border-line space-y-1">
                <span className="text-mute uppercase text-[10px] font-bold block mb-1">Financial & Statutory</span>
                <p><span className="text-mute font-semibold">Annual CTC:</span> <b className="text-emerald-600 dark:text-emerald-400">₹{Number(formData.ctc).toLocaleString('en-IN')}</b></p>
                <p><span className="text-mute font-semibold">Monthly Basic:</span> ₹{Number(formData.basic).toLocaleString('en-IN')}</p>
                <p><span className="text-mute font-semibold">Bank:</span> {formData.bankName}</p>
                <p><span className="text-mute font-semibold">PAN:</span> <span className="font-mono">{formData.pan}</span></p>
                <p><span className="text-mute font-semibold">UAN:</span> <span className="font-mono">{formData.uan}</span></p>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-brand/10 border border-brand/20 text-brand dark:text-mint flex items-start gap-2">
              <Info size={16} className="shrink-0 mt-0.5" />
              <span>
                By proceeding, this employee will be added to Creditfly Payroll's active directory, assigned default leave quotas (12 CL, 10 SL, 18 EL), and queued for the current month's salary processing register.
              </span>
            </div>
          </div>
        )}

        {/* Wizard Footer Controls */}
        <div className="pt-6 border-t border-line mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={handlePrev}
            disabled={currentStep === 1}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl glass disabled:opacity-30 disabled:pointer-events-none font-bold text-xs"
          >
            <ArrowLeft size={15} />
            <span>Previous</span>
          </button>

          <span className="text-xs text-mute font-bold">
            Step {currentStep} of {STEPS.length}
          </span>

          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/20 hover:scale-105 transition-all"
          >
            <span>{currentStep === 5 ? 'Authorize & Submit' : 'Continue'}</span>
            <ArrowRight size={15} />
          </button>
        </div>

      </div>
    </div>
  );
}
