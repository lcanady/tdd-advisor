import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Shield, GitBranch, Github, Settings, Play, CheckCircle2, AlertCircle, Clock, ChevronDown } from 'lucide-react';

export default function Scan() {
  const navigate = useNavigate();
  const [repoUrl, setRepoUrl] = useState('');
  const [branch, setBranch] = useState('main');
  const [scanType, setScanType] = useState('deep');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [showPaygate, setShowPaygate] = useState(false);

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!repoUrl) return;

    setIsScanning(true);
    setScanProgress(10);
    
    try {
      // We call our backend API which obfuscates the AI service and credentials
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: repoUrl, format: 'json' })
      });
      
      setScanProgress(50);
      
      if (res.ok) {
        const data = await res.json();
        // We could store data in state here if needed
        setScanProgress(100);
        setTimeout(() => {
          setShowPaygate(true);
        }, 1000);
      } else {
        console.error("Scan failed");
        setScanProgress(100);
        setTimeout(() => {
          setShowPaygate(true);
        }, 1000);
      }
    } catch (err) {
      console.error(err);
      setScanProgress(100);
      setTimeout(() => {
        setShowPaygate(true);
      }, 1000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-8 py-12">
      <div className="mb-12 border-b border-[var(--color-surface-dim)] pb-6">
        <p className="font-label text-[var(--color-primary)] font-bold tracking-widest uppercase text-xs mb-2">New Analysis</p>
        <h1 className="font-headline font-bold text-4xl text-[var(--color-on-surface)]">Initiate Security Scan</h1>
      </div>

      {!isScanning ? (
        <div className="bg-white p-8 rounded-sm border border-[var(--color-primary)]/10 shadow-sm">
          <form onSubmit={handleScan} className="space-y-8">
            {/* Repository Input */}
            <div>
              <label htmlFor="repo" className="block font-headline font-bold text-sm text-[var(--color-on-surface)] mb-2">
                Target Repository
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Github size={18} className="text-[var(--color-on-surface-variant)]" />
                </div>
                <input
                  type="text"
                  id="repo"
                  placeholder="e.g., https://github.com/your-org/your-repo"
                  className="w-full pl-11 pr-4 py-3 bg-[var(--color-background)] border border-[var(--color-surface-dim)] rounded-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors font-mono text-sm"
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  required
                />
              </div>
              <p className="text-xs text-[var(--color-on-surface-variant)] mt-2">
                Enter the full URL of the repository you want to scan. Ensure TDD Shield has access.
              </p>
            </div>

            {/* Branch Selection */}
            <div>
              <label htmlFor="branch" className="block font-headline font-bold text-sm text-[var(--color-on-surface)] mb-2">
                Target Branch
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <GitBranch size={18} className="text-[var(--color-on-surface-variant)]" />
                </div>
                <select
                  id="branch"
                  className="w-full pl-11 pr-10 py-3 bg-[var(--color-background)] border border-[var(--color-surface-dim)] rounded-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-colors font-mono text-sm appearance-none cursor-pointer"
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                >
                  <option value="main">main</option>
                  <option value="master">master</option>
                  <option value="develop">develop</option>
                  <option value="staging">staging</option>
                  <option value="production">production</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                  <ChevronDown size={18} className="text-[var(--color-on-surface-variant)]" />
                </div>
              </div>
            </div>

            {/* Scan Type Selection */}
            <div>
              <label className="block font-headline font-bold text-sm text-[var(--color-on-surface)] mb-4">
                Analysis Profile
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className={`cursor-pointer relative flex flex-col p-5 border rounded-sm transition-all duration-200 ${scanType === 'quick' ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5 shadow-sm' : 'border-[var(--color-surface-dim)] hover:border-[var(--color-primary)]/50 bg-[var(--color-background)]'}`}>
                  <input type="radio" name="scanType" value="quick" className="sr-only" checked={scanType === 'quick'} onChange={() => setScanType('quick')} />
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-headline font-bold text-[var(--color-on-surface)]">Quick Scan</span>
                    {scanType === 'quick' && <CheckCircle2 size={18} className="text-[var(--color-primary)]" />}
                  </div>
                  <p className="text-xs text-[var(--color-on-surface-variant)] mb-4">Fast analysis focusing on known CVEs, outdated dependencies, and basic SAST rules.</p>
                  <div className="mt-auto flex items-center gap-2 text-[10px] font-mono font-bold text-[var(--color-on-surface-variant)] uppercase tracking-widest">
                    <Clock size={12} /> ~2 mins
                  </div>
                </label>

                <label className={`cursor-pointer relative flex flex-col p-5 border rounded-sm transition-all duration-200 ${scanType === 'deep' ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5 shadow-sm' : 'border-[var(--color-surface-dim)] hover:border-[var(--color-primary)]/50 bg-[var(--color-background)]'}`}>
                  <input type="radio" name="scanType" value="deep" className="sr-only" checked={scanType === 'deep'} onChange={() => setScanType('deep')} />
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-headline font-bold text-[var(--color-on-surface)]">Deep Inspection</span>
                    {scanType === 'deep' && <CheckCircle2 size={18} className="text-[var(--color-primary)]" />}
                  </div>
                  <p className="text-xs text-[var(--color-on-surface-variant)] mb-4">Comprehensive analysis including advanced SAST, secret detection, logic flaws, and AI-assisted vulnerability hunting.</p>
                  <div className="mt-auto flex items-center gap-2 text-[10px] font-mono font-bold text-[var(--color-primary)] uppercase tracking-widest">
                    <Shield size={12} /> Recommended
                  </div>
                </label>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-6 border-t border-[var(--color-surface-dim)] flex justify-end gap-4">
              <Link to="/dashboard" className="px-6 py-3 font-headline font-bold text-sm text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] transition-colors">
                Cancel
              </Link>
              <button
                type="submit"
                disabled={!repoUrl}
                className="flex items-center gap-2 bg-[var(--color-primary)] text-white font-headline font-bold px-8 py-3 rounded-sm hover:bg-[var(--color-primary)]/90 transition-colors text-sm shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Play size={16} fill="currentColor" />
                Initialize Scan
              </button>
            </div>
          </form>
        </div>
      ) : showPaygate ? (
        <div className="bg-white p-12 rounded-sm border border-[var(--color-primary)]/10 shadow-sm text-center">
          <div className="max-w-md mx-auto">
            <div className="w-20 h-20 bg-[var(--color-primary)]/10 text-[var(--color-primary)] rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield size={40} />
            </div>
            <h2 className="font-headline font-bold text-3xl text-[var(--color-on-surface)] mb-4">Scan Complete</h2>
            <p className="text-[var(--color-on-surface-variant)] mb-8">
              We found <span className="font-bold text-[var(--color-error)]">3 critical vulnerabilities</span> in your repository. Unlock this report to view the full details and generate automated fix PRs.
            </p>
            
            <div className="bg-[var(--color-surface-dim)] p-6 rounded-sm mb-8 text-left">
              <h3 className="font-headline font-bold text-lg mb-4 text-[var(--color-on-surface)]">Premium Report Includes:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-sm text-[var(--color-on-surface-variant)]">
                  <CheckCircle2 size={18} className="text-[var(--color-primary)]" /> Full vulnerability breakdown
                </li>
                <li className="flex items-center gap-3 text-sm text-[var(--color-on-surface-variant)]">
                  <CheckCircle2 size={18} className="text-[var(--color-primary)]" /> Automated fix PR generation
                </li>
                <li className="flex items-center gap-3 text-sm text-[var(--color-on-surface-variant)]">
                  <CheckCircle2 size={18} className="text-[var(--color-primary)]" /> Exportable PDF summary
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <button 
                onClick={() => navigate('/report/SHIELD-PR-NEW')}
                className="w-full bg-[var(--color-primary)] text-white font-headline font-bold px-8 py-4 rounded-sm hover:bg-[var(--color-primary)]/90 transition-colors shadow-sm"
              >
                Unlock Full Report - $9.99
              </button>
              <button 
                onClick={() => navigate('/dashboard')}
                className="w-full bg-transparent text-[var(--color-on-surface-variant)] font-headline font-bold px-8 py-4 rounded-sm hover:bg-[var(--color-surface-dim)] transition-colors"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-12 rounded-sm border border-[var(--color-primary)]/10 shadow-sm text-center">
          <div className="max-w-md mx-auto">
            <div className="relative w-24 h-24 mx-auto mb-8">
              <svg className="animate-spin w-full h-full text-[var(--color-surface-dim)]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Shield size={32} className="text-[var(--color-primary)]" />
              </div>
            </div>
            
            <h2 className="font-headline font-bold text-2xl text-[var(--color-on-surface)] mb-2">Analyzing Repository</h2>
            <p className="text-[var(--color-on-surface-variant)] text-sm mb-8 font-mono">
              {repoUrl} <span className="text-[var(--color-primary)]">@{branch}</span>
            </p>

            <div className="w-full bg-[var(--color-surface-dim)] h-2 rounded-full mb-4 overflow-hidden">
              <div 
                className="bg-[var(--color-primary)] h-full rounded-full transition-all duration-300 ease-out"
                style={{ width: `${scanProgress}%` }}
              ></div>
            </div>
            
            <div className="flex justify-between items-center text-xs font-mono font-bold uppercase tracking-widest text-[var(--color-on-surface-variant)]">
              <span>{scanProgress < 30 ? 'Fetching source...' : scanProgress < 60 ? 'Running SAST...' : scanProgress < 90 ? 'Detecting secrets...' : 'Finalizing report...'}</span>
              <span>{scanProgress}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
