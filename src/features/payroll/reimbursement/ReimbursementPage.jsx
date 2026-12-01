import { useState } from 'react';
import {
  Receipt,
  Plus,
  CheckCircle2,
  XCircle,
  Clock,
  UploadCloud,
  FileText,
  DollarSign,
  Filter,
  UserCheck
} from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

const CATEGORIES = [
  'Broadband / WFH Allowance',
  'Travel & Cab Rides',
  'Client Dinner / Entertainment',
  'Server Hardware & Cables',
  'Technical Book & Course',
  'Medical & Health Checkup',
  'Relocation Assistance',
];

export default function ReimbursementPage() {
  const {
    currentEmployee,
    reimbursements,
    addReimbursement,
    updateReimbursementStatus,
    currentRole,
    showToast
  } = usePayroll();

  const [activeTab, setActiveTab] = useState('submit'); // 'submit', 'history', 'approvals'

  // Submit Form State
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [amount, setAmount] = useState(1999);
  const [billNo, setBillNo] = useState('INV-NOV-4421');
  const [receiptFile, setReceiptFile] = useState('tax_invoice_receipt.pdf');
  const [description, setDescription] = useState('Monthly high-speed fiber broadband bill for remote development.');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || amount <= 0) return;
    addReimbursement({
      category,
      amount: Number(amount),
      billNo,
      receipt: receiptFile,
    });
    setAmount('');
    setDescription('');
    setActiveTab('history');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Approved':
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30';
      case 'Processed in Payroll':
        return 'bg-brand/10 text-brand dark:text-mint border-brand/30';
      case 'Rejected':
        return 'bg-rose-500/10 text-rose-500 border-rose-500/30';
      default:
        return 'bg-amber-500/10 text-amber-500 border-amber-500/30';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Expense Management</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Reimbursements & Expense Claims</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Submit out-of-pocket business expenses, upload receipts, track managerial approvals, and settle claims via payroll.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-line pb-3 mb-6 overflow-x-auto hide-sb text-xs font-bold">
        <button
          onClick={() => setActiveTab('submit')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'submit' ? 'bg-brand text-white shadow-md' : 'glass text-mute hover:text-ink'
          }`}
        >
          Submit Expense Claim
        </button>
        <button
          onClick={() => setActiveTab('history')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'history' ? 'bg-brand text-white shadow-md' : 'glass text-mute hover:text-ink'
          }`}
        >
          My Expense Claims ({reimbursements.filter(r => r.empId === currentEmployee.id).length})
        </button>
        <button
          onClick={() => setActiveTab('approvals')}
          className={`px-4 py-2 rounded-xl transition-all flex items-center gap-1.5 ${
            activeTab === 'approvals' ? 'bg-brand text-white shadow-md' : 'glass text-mute hover:text-ink'
          }`}
        >
          <UserCheck size={14} />
          <span>Manager Approval Desk ({reimbursements.filter(r => r.status === 'Pending').length})</span>
        </button>
      </div>

      {/* TAB 1: Submit Form */}
      {activeTab === 'submit' && (
        <div className="glass glass-strong rounded-3xl p-6 sm:p-8 border border-brand/20 shadow-xl max-w-2xl">
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <h3 className="text-base font-extrabold text-ink pb-2 border-b border-line flex items-center gap-2">
              <Receipt size={18} className="text-brand" />
              <span>Submit New Expense Reimbursement Claim</span>
            </h3>

            <div>
              <label className="font-bold text-ink block mb-1">Expense Category *</label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-bold text-ink outline-none focus:border-brand"
              >
                {CATEGORIES.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-bold text-ink block mb-1">Claim Amount (₹) *</label>
                <input
                  type="number"
                  min="1"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-bold text-sm text-brand dark:text-mint outline-none focus:border-brand"
                  required
                />
              </div>

              <div>
                <label className="font-bold text-ink block mb-1">Bill / Invoice Reference Number *</label>
                <input
                  type="text"
                  value={billNo}
                  onChange={e => setBillNo(e.target.value)}
                  className="w-full bg-card px-3.5 py-2.5 rounded-xl border border-line font-semibold outline-none focus:border-brand text-ink"
                  required
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-ink block mb-1">Description / Business Purpose</label>
              <textarea
                rows="2"
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full bg-card px-3.5 py-2 rounded-xl border border-line font-medium outline-none focus:border-brand text-ink resize-none"
              />
            </div>

            {/* Receipt upload box */}
            <div>
              <label className="font-bold text-ink block mb-1">Upload Receipt / Tax Invoice</label>
              <div className="border border-dashed border-brand/40 rounded-2xl p-4 text-center glass hover:border-brand transition-colors">
                <UploadCloud size={24} className="text-brand mx-auto mb-1" />
                <span className="text-xs font-bold text-ink block">{receiptFile}</span>
                <span className="text-[10.5px] text-mute">PDF or PNG tax invoice proof</span>
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all flex items-center gap-2"
            >
              <CheckCircle2 size={15} />
              <span>Submit Expense Claim</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: History */}
      {activeTab === 'history' && (
        <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
          <div className="overflow-x-auto hide-sb">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-line bg-brand/5 text-mute uppercase tracking-wider font-extrabold text-[11px]">
                  <th className="py-3.5 px-4">Claim ID</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Claim Amount</th>
                  <th className="py-3.5 px-4">Invoice Bill No</th>
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {reimbursements.map(claim => (
                  <tr key={claim.id} className="hover:bg-brand/5 transition-colors">
                    <td className="py-3.5 px-4 font-mono font-bold text-brand dark:text-mint">
                      {claim.id}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-ink">
                      {claim.category}
                    </td>
                    <td className="py-3.5 px-4 font-black text-emerald-600 dark:text-emerald-400">
                      ₹{claim.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-mute font-mono">
                      {claim.billNo}
                    </td>
                    <td className="py-3.5 px-4 text-mute">
                      {claim.date}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold ${getStatusBadge(claim.status)}`}>
                        {claim.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Manager Approval Queue */}
      {activeTab === 'approvals' && (
        <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
          <div className="overflow-x-auto hide-sb">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-line bg-brand/5 text-mute uppercase tracking-wider font-extrabold text-[11px]">
                  <th className="py-3.5 px-4">Employee</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Claim Amount</th>
                  <th className="py-3.5 px-4">Bill No</th>
                  <th className="py-3.5 px-4">Receipt</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Manager Decision</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {reimbursements.map(claim => (
                  <tr key={claim.id} className="hover:bg-brand/5 transition-colors">
                    <td className="py-3.5 px-4">
                      <span className="font-extrabold text-ink block">{claim.name}</span>
                      <span className="text-[10px] text-mute font-mono">{claim.empId} · {claim.dept}</span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-ink">
                      {claim.category}
                    </td>
                    <td className="py-3.5 px-4 font-black text-emerald-600 dark:text-emerald-400">
                      ₹{claim.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3.5 px-4 text-mute font-mono">
                      {claim.billNo}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        onClick={() => showToast(`Previewing receipt file ${claim.receipt}...`)}
                        className="text-brand dark:text-mint font-bold hover:underline flex items-center gap-1"
                      >
                        <FileText size={13} />
                        <span>Receipt</span>
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full border text-[10px] font-extrabold ${getStatusBadge(claim.status)}`}>
                        {claim.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {claim.status === 'Pending' ? (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => updateReimbursementStatus(claim.id, 'Approved')}
                            className="px-3 py-1 rounded-xl bg-emerald-500 text-white font-bold text-xs shadow-sm hover:bg-emerald-600 transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => updateReimbursementStatus(claim.id, 'Rejected')}
                            className="px-3 py-1 rounded-xl bg-rose-500 text-white font-bold text-xs shadow-sm hover:bg-rose-600 transition-colors"
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs text-mute font-semibold">Reviewed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
