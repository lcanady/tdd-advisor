import { Link } from 'react-router-dom';
import { ShieldAlert, CheckCircle2, AlertTriangle, Info, Folder } from 'lucide-react';

export default function Dashboard() {
  const reports = [
    { id: 'job_1_1711354323000', path: './src/core-engine', date: 'Mar 20, 2026', critical: 2, high: 5, status: 'Needs Attention' },
    { id: 'job_1_1711267921000', path: '/var/www/frontend', date: 'Mar 18, 2026', critical: 0, high: 1, status: 'Reviewing' },
    { id: 'job_1_1711009281000', path: './lib/auth-service', date: 'Mar 15, 2026', critical: 0, high: 0, status: 'Secure' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-8 py-12">
      <div className="flex justify-between items-end mb-12 border-b border-[var(--color-surface-dim)] pb-6">
        <div>
          <p className="font-label text-[var(--color-primary)] font-bold tracking-widest uppercase text-xs mb-2">Overview</p>
          <h1 className="font-headline font-bold text-4xl text-[var(--color-on-surface)]">Security Dashboard</h1>
        </div>
        <Link to="/scan" className="bg-[var(--color-primary)] text-white font-headline font-bold px-6 py-2 rounded-sm hover:bg-[var(--color-primary)]/90 transition-colors text-sm shadow-sm">
          Run New Scan
        </Link>
      </div>

      <div className="bg-white p-8 rounded-sm border border-[var(--color-primary)]/10 shadow-sm mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-headline font-bold text-2xl text-[var(--color-on-surface)]">Pipeline Status</h2>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 px-3 py-1 rounded-sm text-[var(--color-primary)] text-xs font-bold tracking-widest uppercase font-mono">
              <span className="material-symbols-outlined text-sm">military_tech</span>
              Local Daemon Active
            </div>
            <Link to="/profile" className="text-[var(--color-primary)] font-headline font-bold text-sm hover:underline flex items-center gap-1">
              Settings <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-4 justify-between">
          {/* Stage 1 */}
          <div className="flex-1 bg-[var(--color-background)] border border-[var(--color-primary)]/20 p-4 rounded-sm relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-[var(--color-primary)]"></div>
             <div className="flex items-center justify-between mb-2">
               <span className="font-headline font-bold text-sm text-[var(--color-on-surface)]">1. Local Scan</span>
               <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check_circle</span>
             </div>
             <p className="font-body text-xs text-[var(--color-on-surface-variant)]">AST & Pattern Matching</p>
          </div>
          {/* Stage 2 */}
          <div className="flex-1 bg-[var(--color-background)] border border-[var(--color-primary)]/20 p-4 rounded-sm relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-[var(--color-primary)]"></div>
             <div className="flex items-center justify-between mb-2">
               <span className="font-headline font-bold text-sm text-[var(--color-on-surface)]">2. AI Triage</span>
               <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check_circle</span>
             </div>
             <p className="font-body text-xs text-[var(--color-on-surface-variant)]">False Positive Filtering</p>
          </div>
          {/* Stage 3 */}
          <div className="flex-1 bg-[var(--color-background)] border border-[var(--color-primary)]/20 p-4 rounded-sm relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-[var(--color-primary)]"></div>
             <div className="flex items-center justify-between mb-2">
               <span className="font-headline font-bold text-sm text-[var(--color-on-surface)]">3. Exploit Gen</span>
               <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check_circle</span>
             </div>
             <p className="font-body text-xs text-[var(--color-on-surface-variant)]">Proof-of-Fix Tests</p>
          </div>
          {/* Stage 4 */}
          <div className="flex-1 bg-[var(--color-background)] border border-[var(--color-primary)]/20 p-4 rounded-sm relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-[var(--color-primary)]"></div>
             <div className="flex items-center justify-between mb-2">
               <span className="font-headline font-bold text-sm text-[var(--color-on-surface)]">4. Patch Gen</span>
               <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check_circle</span>
             </div>
             <p className="font-body text-xs text-[var(--color-on-surface-variant)]">Verified Remediation</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        <div className="bg-white p-6 rounded-xl border-l-4 border-[var(--color-error)] shadow-sm">
          <span className="font-label text-[var(--color-error)] font-bold text-xs uppercase tracking-tighter">Critical Issues</span>
          <div className="mt-4 flex items-center gap-4">
            <span className="font-headline font-bold text-5xl text-[var(--color-on-surface)]">2</span>
            <ShieldAlert className="text-[var(--color-error)]" size={32} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border-l-4 border-[var(--color-on-surface)] shadow-sm">
          <span className="font-label text-[var(--color-on-surface)] font-bold text-xs uppercase tracking-tighter">High Risk</span>
          <div className="mt-4 flex items-center gap-4">
            <span className="font-headline font-bold text-5xl text-[var(--color-on-surface)]">6</span>
            <AlertTriangle className="text-[var(--color-on-surface)]" size={32} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <span className="font-label text-[var(--color-on-surface)] font-bold text-xs uppercase tracking-tighter">Medium Risk</span>
          <div className="mt-4 flex items-center gap-4">
            <span className="font-headline font-bold text-5xl text-[var(--color-on-surface)]">15</span>
            <Info className="text-[var(--color-on-surface-variant)]" size={32} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <span className="font-label text-[var(--color-on-surface)] font-bold text-xs uppercase tracking-tighter">Paths Scanned</span>
          <div className="mt-4 flex items-center gap-4">
            <span className="font-headline font-bold text-5xl text-[var(--color-on-surface)]">12</span>
            <Folder className="text-[var(--color-primary)]" size={32} />
          </div>
        </div>
      </div>

      <h2 className="font-headline font-bold text-2xl mb-6 flex items-center gap-3">
        <span className="w-8 h-1 bg-[var(--color-primary)]"></span> Recent Audit Reports
      </h2>

      <div className="bg-white rounded-xl border border-[var(--color-surface-dim)] shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[var(--color-surface-container)] border-b border-[var(--color-surface-dim)]">
              <th className="p-4 font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)]">Job ID</th>
              <th className="p-4 font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)]">Target Path</th>
              <th className="p-4 font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)]">Date</th>
              <th className="p-4 font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)]">Findings</th>
              <th className="p-4 font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)]">Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report.id} className="border-b border-[var(--color-surface-dim)] hover:bg-[var(--color-background)] transition-colors">
                <td className="p-4 font-mono text-sm font-bold text-[var(--color-on-surface)]">{report.id}</td>
                <td className="p-4 text-sm text-[var(--color-on-surface-variant)] font-mono">{report.path}</td>
                <td className="p-4 text-sm text-[var(--color-on-surface-variant)]">{report.date}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    {report.critical > 0 && <span className="bg-[var(--color-error)] text-white text-[10px] font-bold px-2 py-1 rounded">{report.critical} CRIT</span>}
                    {report.high > 0 && <span className="bg-[var(--color-on-surface)] text-white text-[10px] font-bold px-2 py-1 rounded">{report.high} HIGH</span>}
                    {report.critical === 0 && report.high === 0 && <span className="bg-[var(--color-primary)]/20 text-[var(--color-primary)] text-[10px] font-bold px-2 py-1 rounded">CLEAN</span>}
                  </div>
                </td>
                <td className="p-4">
                  <Link to={`/report/${report.id}`} className="text-[var(--color-primary)] font-bold text-sm hover:underline">View Report</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
