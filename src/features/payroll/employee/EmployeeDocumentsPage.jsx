import { useState } from 'react';
import { FileText, Download, ShieldCheck, CheckCircle2, AlertTriangle, UploadCloud, Search, Eye } from 'lucide-react';
import { usePayroll } from '../context/PayrollContext';

export default function EmployeeDocumentsPage() {
  const { employees, showToast } = usePayroll();
  const [search, setSearch] = useState('');

  // Collect all documents across all employees
  const allDocs = employees.flatMap(emp =>
    (emp.documents || []).map(doc => ({
      ...doc,
      empId: emp.id,
      empName: emp.name,
      dept: emp.department,
    }))
  ).filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.empName.toLowerCase().includes(search.toLowerCase()) ||
    d.empId.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="chip !bg-brand/10 !text-brand dark:!text-mint">Compliance & Records</span>
          <h1 className="text-2xl sm:text-3xl font-black text-ink mt-2">Employee Document Repository</h1>
          <p className="text-xs sm:text-sm text-mute mt-1">
            Centralized document verification registry for Aadhaar cards, PAN IDs, educational degrees, and Form 16 certificates.
          </p>
        </div>
        <button
          onClick={() => showToast('Opening bulk document upload tool...')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-brand to-emerald-600 text-white font-bold text-xs shadow-lg shadow-brand/25 hover:scale-105 transition-all self-start sm:self-auto"
        >
          <UploadCloud size={16} />
          <span>Upload New Document</span>
        </button>
      </div>

      {/* Search Toolbar */}
      <div className="glass rounded-2xl p-4 mb-6 border border-line flex items-center justify-between">
        <div className="relative w-full max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mute" />
          <input
            type="text"
            placeholder="Search documents by filename, employee name or ID..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-card border border-line text-xs font-semibold outline-none focus:border-brand text-ink"
          />
        </div>
        <span className="text-xs text-mute hidden sm:inline">
          Verified documents: <b className="text-ink">{allDocs.length}</b>
        </span>
      </div>

      {/* Documents Table */}
      <div className="glass glass-strong rounded-3xl border border-line overflow-hidden shadow-xl">
        <div className="overflow-x-auto hide-sb">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-line bg-brand/5 text-mute uppercase tracking-wider font-extrabold text-[11px]">
                <th className="py-3.5 px-4">Document Title</th>
                <th className="py-3.5 px-4">Employee</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Upload Date</th>
                <th className="py-3.5 px-4">File Size</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {allDocs.map((doc, idx) => (
                <tr key={idx} className="hover:bg-brand/5 transition-colors">
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-xl bg-brand/10 text-brand dark:text-mint grid place-items-center shrink-0">
                        <FileText size={15} />
                      </span>
                      <span className="font-extrabold text-ink">{doc.name}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-ink block">{doc.empName}</span>
                    <span className="text-[10px] text-mute font-mono">{doc.empId}</span>
                  </td>
                  <td className="py-3.5 px-4 text-mute">
                    {doc.dept}
                  </td>
                  <td className="py-3.5 px-4 text-mute">
                    {doc.date}
                  </td>
                  <td className="py-3.5 px-4 text-mute">
                    {doc.size || '1.2 MB'}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-extrabold text-[10px] inline-flex items-center gap-1 border border-emerald-500/30">
                      <CheckCircle2 size={11} /> {doc.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => showToast(`Previewing ${doc.name}...`)}
                        className="w-7 h-7 rounded-lg glass hover:border-brand text-mute hover:text-brand grid place-items-center"
                        title="Preview"
                      >
                        <Eye size={13} />
                      </button>
                      <button
                        onClick={() => showToast(`Downloading ${doc.name}...`)}
                        className="w-7 h-7 rounded-lg glass hover:border-brand text-mute hover:text-ink grid place-items-center"
                        title="Download"
                      >
                        <Download size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
