import { useRef } from 'react';
import { X, Printer, Download, ShieldCheck, Building2, FileCheck, CheckCircle2 } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';
import { COMPANY_DETAILS, PAYROLL_DISCLAIMER } from '../data/payrollData';

function numberToWords(num) {
  const a = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  if ((num = num.toString()).length > 9) return 'overflow';
  const n = ('000000000' + num).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
  if (!n) return '';
  let str = '';
  str += (Number(n[1]) !== 0) ? (a[Number(n[1])] || b[n[1][0]] + ' ' + a[n[1][1]]) + ' Crore ' : '';
  str += (Number(n[2]) !== 0) ? (a[Number(n[2])] || b[n[2][0]] + ' ' + a[n[2][1]]) + ' Lakh ' : '';
  str += (Number(n[3]) !== 0) ? (a[Number(n[3])] || b[n[3][0]] + ' ' + a[n[3][1]]) + ' Thousand ' : '';
  str += (Number(n[4]) !== 0) ? (a[Number(n[4])] || b[n[4][0]] + ' ' + a[n[4][1]]) + ' Hundred ' : '';
  str += (Number(n[5]) !== 0) ? ((str !== '') ? 'and ' : '') + (a[Number(n[5])] || b[n[5][0]] + ' ' + a[n[5][1]]) + ' ' : '';
  return str.trim() + ' Rupees Only';
}

export default function PayslipModal() {
  const { activePayslipEmp, setActivePayslipEmp, activePayslipMonth, showToast } = usePayroll();
  const printRef = useRef(null);

  if (!activePayslipEmp) return null;

  const emp = activePayslipEmp;
  const s = emp.salary || {};

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    showToast(`Downloading Payslip_${emp.id}_${activePayslipMonth.replace(' ', '_')}.pdf...`);
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6 bg-night/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto glass glass-strong rounded-3xl p-4 sm:p-8 shadow-2xl border border-brand/30 text-ink">
        
        {/* Modal Controls Header */}
        <div className="flex items-center justify-between pb-4 border-b border-line mb-6 print:hidden">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-brand/20 text-brand dark:text-mint grid place-items-center">
              <FileCheck size={18} />
            </span>
            <div>
              <h3 className="font-extrabold text-lg">Payslip for {activePayslipMonth}</h3>
              <p className="text-xs text-mute">Confidential & Private · Employee Copy</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass hover:border-brand text-xs font-semibold"
            >
              <Printer size={15} /> Print
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-brand to-emerald-500 text-white text-xs font-semibold shadow-md shadow-brand/20"
            >
              <Download size={15} /> Download PDF
            </button>
            <button
              onClick={() => setActivePayslipEmp(null)}
              className="w-8 h-8 rounded-full glass grid place-items-center hover:bg-rose-500/10 hover:text-rose-500 transition-colors ml-2"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Payslip Document Container */}
        <div ref={printRef} className="bg-card rounded-2xl p-6 sm:p-8 border border-line shadow-sm space-y-6 text-sm">
          
          {/* Company Letterhead */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-line">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 to-brand text-white grid place-items-center font-black text-xl shadow-md">
                  CF
                </span>
                <div>
                  <h2 className="text-xl font-black tracking-tight">{COMPANY_DETAILS.name}</h2>
                  <p className="text-xs text-mute">{COMPANY_DETAILS.tagline}</p>
                </div>
              </div>
              <p className="text-xs text-mute mt-2 max-w-md leading-relaxed">
                {COMPANY_DETAILS.address}
              </p>
            </div>
            <div className="sm:text-right text-xs text-mute space-y-1">
              <p><span className="font-bold text-ink">CIN:</span> {COMPANY_DETAILS.cin}</p>
              <p><span className="font-bold text-ink">GSTIN:</span> {COMPANY_DETAILS.gstin}</p>
              <p><span className="font-bold text-ink">TAN:</span> {COMPANY_DETAILS.tan}</p>
              <p><span className="font-bold text-ink">EPF Reg:</span> {COMPANY_DETAILS.epfCode}</p>
              <p><span className="font-bold text-ink">ESIC Reg:</span> {COMPANY_DETAILS.esicCode}</p>
            </div>
          </div>

          {/* Payslip Header Title */}
          <div className="text-center py-2 bg-brand/10 rounded-xl border border-brand/20">
            <h3 className="font-black text-base uppercase tracking-wider text-brand dark:text-mint">
              Salary Payslip - {activePayslipMonth}
            </h3>
          </div>

          {/* Employee Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-3 gap-x-6 p-4 rounded-xl glass border border-line text-xs">
            <div>
              <span className="text-mute block">Employee ID:</span>
              <span className="font-bold text-ink text-sm">{emp.id}</span>
            </div>
            <div>
              <span className="text-mute block">Employee Name:</span>
              <span className="font-bold text-ink text-sm">{emp.name}</span>
            </div>
            <div>
              <span className="text-mute block">Department:</span>
              <span className="font-semibold text-ink">{emp.department}</span>
            </div>
            <div>
              <span className="text-mute block">Designation:</span>
              <span className="font-semibold text-ink">{emp.designation}</span>
            </div>
            <div>
              <span className="text-mute block">Date of Joining:</span>
              <span className="font-semibold text-ink">{emp.joiningDate}</span>
            </div>
            <div>
              <span className="text-mute block">PAN Number:</span>
              <span className="font-semibold text-ink font-mono">{emp.bank?.pan || 'N/A'}</span>
            </div>
            <div>
              <span className="text-mute block">Bank & Account:</span>
              <span className="font-semibold text-ink">{emp.bank?.bankName} ({emp.bank?.accountNumber})</span>
            </div>
            <div>
              <span className="text-mute block">IFSC Code:</span>
              <span className="font-semibold text-ink font-mono">{emp.bank?.ifsc}</span>
            </div>
            <div>
              <span className="text-mute block">UAN (PF Number):</span>
              <span className="font-semibold text-ink font-mono">{emp.bank?.uan || 'N/A'}</span>
            </div>
            <div>
              <span className="text-mute block">Payable Days:</span>
              <span className="font-semibold text-ink">31 Days</span>
            </div>
            <div>
              <span className="text-mute block">Days Worked:</span>
              <span className="font-semibold text-ink">31 Days</span>
            </div>
            <div>
              <span className="text-mute block">Loss of Pay (LOP):</span>
              <span className="font-semibold text-ink">0 Days</span>
            </div>
          </div>

          {/* Earnings & Deductions Breakdown Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Earnings Column */}
            <div className="border border-line rounded-2xl overflow-hidden">
              <div className="bg-emerald-500/10 px-4 py-2.5 font-bold text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex justify-between">
                <span>Earnings</span>
                <span>Amount (₹)</span>
              </div>
              <div className="p-4 space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-line/40">
                  <span className="text-mute">Basic Salary</span>
                  <span className="font-semibold">₹{(s.basic || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-line/40">
                  <span className="text-mute">House Rent Allowance (HRA)</span>
                  <span className="font-semibold">₹{(s.hra || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-line/40">
                  <span className="text-mute">Special Allowance</span>
                  <span className="font-semibold">₹{(s.specialAllowance || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-line/40">
                  <span className="text-mute">Conveyance Allowance</span>
                  <span className="font-semibold">₹{(s.conveyance || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-line/40">
                  <span className="text-mute">Medical Allowance</span>
                  <span className="font-semibold">₹{(s.medicalAllowance || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between pt-2 font-bold text-sm text-emerald-600 dark:text-emerald-400">
                  <span>Gross Earnings (A)</span>
                  <span>₹{(s.gross || 0).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

            {/* Deductions Column */}
            <div className="border border-line rounded-2xl overflow-hidden">
              <div className="bg-rose-500/10 px-4 py-2.5 font-bold text-xs uppercase tracking-wider text-rose-700 dark:text-rose-300 flex justify-between">
                <span>Deductions</span>
                <span>Amount (₹)</span>
              </div>
              <div className="p-4 space-y-2.5 text-xs">
                <div className="flex justify-between py-1 border-b border-line/40">
                  <span className="text-mute">Provident Fund (Employee EPF)</span>
                  <span className="font-semibold">₹{(s.pfEmployee || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-line/40">
                  <span className="text-mute">Employee State Insurance (ESIC)</span>
                  <span className="font-semibold">₹{(s.esiEmployee || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-line/40">
                  <span className="text-mute">Professional Tax (PT)</span>
                  <span className="font-semibold">₹{(s.pt || 200).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-line/40">
                  <span className="text-mute">Tax Deducted at Source (TDS)</span>
                  <span className="font-semibold">₹{(s.tds || 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-line/40">
                  <span className="text-mute">Other Voluntary Deductions</span>
                  <span className="font-semibold">₹0</span>
                </div>
                <div className="flex justify-between pt-2 font-bold text-sm text-rose-600 dark:text-rose-400">
                  <span>Total Deductions (B)</span>
                  <span>₹{(s.totalDeductions || 0).toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Net Salary Highlight Bar */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-brand/15 to-emerald-500/15 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase font-bold text-mute tracking-wider block">Net Take-Home Salary (A - B)</span>
              <p className="text-xs text-mute mt-1 italic">
                Amount in words: <span className="font-bold text-ink">{numberToWords(s.netSalary || 0)}</span>
              </p>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400 tracking-tight">
                ₹{(s.netSalary || 0).toLocaleString('en-IN')}
              </span>
              <div className="flex items-center gap-1 text-[11px] text-mute justify-end mt-0.5">
                <CheckCircle2 size={13} className="text-emerald-500" />
                <span>Credit Transfer via NEFT / RTGS</span>
              </div>
            </div>
          </div>

          {/* Footer Note and Signatures */}
          <div className="pt-4 border-t border-line text-xs text-mute flex flex-col sm:flex-row justify-between items-end gap-6">
            <div className="space-y-1 max-w-md">
              <div className="flex items-center gap-1.5 font-bold text-ink">
                <ShieldCheck size={14} className="text-brand" />
                <span>Digitally Generated Payslip</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                This document is computer-generated and does not require a physical signature. For queries, contact {COMPANY_DETAILS.payrollHelpline}.
              </p>
              <p className="text-[10px] text-mute/80 pt-1">
                {PAYROLL_DISCLAIMER}
              </p>
            </div>
            <div className="text-center sm:text-right">
              <div className="w-32 h-10 border-b border-dashed border-line mx-auto sm:ml-auto mb-1 flex items-center justify-center">
                <span className="font-serif italic text-brand/70 font-bold">Creditfly HRMS</span>
              </div>
              <span className="text-[11px] font-semibold text-ink block">Authorized Signatory</span>
              <span className="text-[10px] text-mute">Creditfly Technologies Pvt. Ltd.</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
