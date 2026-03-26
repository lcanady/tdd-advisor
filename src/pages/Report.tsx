import { useState, useEffect } from 'react';
import { ShieldAlert, AlertTriangle, Info, CheckCircle2, Copy, Lock, Zap, ShieldCheck, Play, Server, Key, Box } from 'lucide-react';

// Mock data matching the API shape
const mockReport = {
  version: "1.10.0",
  summary: { CRITICAL: 1, HIGH: 1, MEDIUM: 0, LOW: 0 },
  scannedAt: new Date().toISOString(),
  duration: 145,
  exempted: ["lib/legacy/old_auth.go"],
  likelyFalsePositives: ["config/cloud.yaml"],
  findings: [
    {
      severity: 'CRITICAL',
      name: 'SQL Injection in Auth Module',
      file: 'lib/auth/user_service.go',
      line: 42,
      snippet: 'query := "SELECT * FROM users WHERE username = \'" + username + "\'"\ndb.Raw(query).Scan(&user)',
      inTestFile: false,
      likelyFalsePositive: false
    },
    {
      severity: 'HIGH',
      name: 'Hardcoded API Credentials',
      file: 'config/cloud.yaml',
      line: 12,
      snippet: 'aws_access_key: "AKIA...5XQ"\naws_secret_key: "vNjs...A8z"',
      inTestFile: false,
      likelyFalsePositive: true
    }
  ]
};

export default function Report() {
  const [remediationState, setRemediationState] = useState<'idle' | 'running' | 'done'>('idle');
  const [provider, setProvider] = useState('anthropic');
  const [model, setModel] = useState('claude-3-opus-20240229');
  const [apiKey, setApiKey] = useState('');
  const [baseUrl, setBaseUrl] = useState('');
  
  const [jobProgress, setJobProgress] = useState(0);
  const [jobResults, setJobResults] = useState<any[]>([]);

  const handleRemediate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKey) return;

    setRemediationState('running');
    setJobProgress(0);

    // Mock polling GET /jobs/:id
    let progress = 0;
    const interval = setInterval(() => {
      progress += 20;
      setJobProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        setRemediationState('done');
        setJobResults([
          {
            finding: mockReport.findings[0],
            status: 'remediated',
            patch: {
              filename: 'lib/auth/user_service.go',
              diff: '@@ -41,3 +41,3 @@\n- query := "SELECT * FROM users WHERE username = \'" + username + "\'"\n- db.Raw(query).Scan(&user)\n+ db.Where("username = ?", username).First(&user)'
            },
            exploitTest: {
              filename: 'lib/auth/user_service_test.go',
              content: 'func TestSecureUserAuth_SQLInjection(t *testing.T) {\n  // Tests that injection payloads are properly escaped\n}'
            },
            refactorChecks: [
              "Verified syntax tree is valid",
              "No new variables shadow existing ones",
              "Type signatures remain unchanged"
            ]
          },
          {
            finding: mockReport.findings[1],
            status: 'failed',
            error: "Model failed to generate a valid patch that passed refactor checks. The generated code introduced a syntax error."
          }
        ]);
      }
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto px-8 py-12">
      {/* Report Header Section */}
      <section className="mb-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-8 border-b border-[var(--color-surface-dim)]">
          <div className="space-y-2">
            <p className="font-label text-[var(--color-primary)] font-bold tracking-widest uppercase text-xs">Scan Results</p>
            <h1 className="font-headline font-bold text-5xl text-[var(--color-on-surface)] leading-tight">Vulnerability Analysis</h1>
          </div>
          <div className="text-right font-body text-sm text-[var(--color-on-surface-variant)]">
            <p><span className="font-bold text-[var(--color-on-surface)]">Path:</span> ./src</p>
            <p><span className="font-bold text-[var(--color-on-surface)]">Generated:</span> {new Date(mockReport.scannedAt).toLocaleString()}</p>
            <p><span className="font-bold text-[var(--color-on-surface)]">Duration:</span> {mockReport.duration}ms</p>
          </div>
        </div>
      </section>

      {/* Executive Summary */}
      <section className="mb-16">
        <h2 className="font-headline font-bold text-2xl mb-8 flex items-center gap-3">
          <span className="w-8 h-1 bg-[var(--color-primary)]"></span> Summary
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
          <div className="bg-white p-6 rounded-xl border-l-4 border-[var(--color-error)] shadow-sm flex flex-col justify-between">
            <span className="font-label text-[var(--color-error)] font-bold text-xs uppercase tracking-tighter">Critical</span>
            <div className="mt-4">
              <span className="font-headline font-bold text-4xl text-[var(--color-on-surface)]">0{mockReport.summary.CRITICAL}</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl border-l-4 border-[var(--color-on-surface)] shadow-sm flex flex-col justify-between">
            <span className="font-label text-[var(--color-on-surface)] font-bold text-xs uppercase tracking-tighter">High</span>
            <div className="mt-4">
              <span className="font-headline font-bold text-4xl text-[var(--color-on-surface)]">0{mockReport.summary.HIGH}</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm flex flex-col justify-between">
            <span className="font-label text-[var(--color-on-surface)] font-bold text-xs uppercase tracking-tighter">Medium</span>
            <div className="mt-4">
              <span className="font-headline font-bold text-4xl text-[var(--color-on-surface)]">0{mockReport.summary.MEDIUM}</span>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm flex flex-col justify-between">
            <span className="font-label text-[var(--color-on-surface)] font-bold text-xs uppercase tracking-tighter">Low</span>
            <div className="mt-4">
              <span className="font-headline font-bold text-4xl text-[var(--color-on-surface)]">0{mockReport.summary.LOW}</span>
            </div>
          </div>
          <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-sm flex flex-col justify-between border border-[var(--color-surface-dim)]">
            <span className="font-label text-[var(--color-on-surface-variant)] font-bold text-xs uppercase tracking-tighter">Exempted</span>
            <div className="mt-4">
              <span className="font-headline font-bold text-4xl text-[var(--color-on-surface-variant)]">0{mockReport.exempted.length}</span>
            </div>
          </div>
          <div className="bg-[var(--color-background)] p-6 rounded-xl shadow-sm flex flex-col justify-between border border-[var(--color-surface-dim)]">
            <span className="font-label text-[var(--color-on-surface-variant)] font-bold text-xs uppercase tracking-tighter">Likely FPs</span>
            <div className="mt-4">
              <span className="font-headline font-bold text-4xl text-[var(--color-on-surface-variant)]">0{mockReport.likelyFalsePositives.length}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Findings Section */}
      <section className="mb-16">
        <h2 className="font-headline font-bold text-2xl mb-8 flex items-center gap-3">
          <span className="w-8 h-1 bg-[var(--color-primary)]"></span> Findings
        </h2>

        {mockReport.findings.map((finding, idx) => (
          <div key={idx} className="mb-8 group">
            <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
              <div className="flex items-center gap-4 flex-wrap">
                <span className={`text-white font-headline font-bold px-3 py-1 text-xs ${finding.severity === 'CRITICAL' ? 'bg-[var(--color-error)]' : 'bg-[var(--color-on-surface)]'}`}>
                  {finding.severity}
                </span>
                <span className="font-headline font-bold text-xl text-[var(--color-on-surface)]">{finding.name}</span>
                {finding.likelyFalsePositive && (
                  <span className="bg-yellow-100 text-yellow-800 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest border border-yellow-200">Likely FP</span>
                )}
                {finding.inTestFile && (
                  <span className="bg-gray-100 text-gray-800 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest border border-gray-200">Test File</span>
                )}
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-xl space-y-6 shadow-sm border border-[var(--color-surface-dim)]">
              <div className="flex gap-8 text-sm text-[var(--color-on-surface-variant)]">
                <p><span className="font-bold">File:</span> {finding.file}</p>
                <p><span className="font-bold">Line:</span> {finding.line}</p>
              </div>
              
              <div>
                <h4 className="font-label font-bold text-xs uppercase text-[var(--color-on-surface-variant)] tracking-widest mb-2">Vulnerable Snippet</h4>
                <div className="bg-[var(--color-on-surface)] p-4 font-mono text-xs rounded border border-[var(--color-outline-variant)]/20 overflow-x-auto text-white whitespace-pre">
                  {finding.snippet}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      <div className="my-12 border-t-2 border-dashed border-[var(--color-surface-dim)]"></div>

      {/* AI Remediation Section */}
      <section className="mb-24">
        <div className="mb-8">
          <h2 className="font-headline font-bold text-3xl text-[var(--color-on-surface)] mb-2">AI Remediation</h2>
          <p className="text-[var(--color-on-surface-variant)]">Configure your AI provider to automatically generate patches and exploit tests for the findings above.</p>
        </div>

        {remediationState === 'idle' && (
          <div className="bg-white p-8 rounded-xl border border-[var(--color-surface-dim)] shadow-sm">
            <form onSubmit={handleRemediate} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block font-headline font-bold text-sm text-[var(--color-on-surface)] mb-2">Provider</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Server size={16} className="text-[var(--color-on-surface-variant)]" />
                    </div>
                    <select
                      className="w-full pl-10 pr-4 py-2 bg-[var(--color-background)] border border-[var(--color-surface-dim)] rounded focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] font-mono text-sm"
                      value={provider}
                      onChange={(e) => setProvider(e.target.value)}
                    >
                      <option value="anthropic">Anthropic</option>
                      <option value="openai">OpenAI</option>
                      <option value="gemini">Gemini</option>
                      <option value="ollama">Ollama</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-headline font-bold text-sm text-[var(--color-on-surface)] mb-2">Model</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Box size={16} className="text-[var(--color-on-surface-variant)]" />
                    </div>
                    <input
                      type="text"
                      className="w-full pl-10 pr-4 py-2 bg-[var(--color-background)] border border-[var(--color-surface-dim)] rounded focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] font-mono text-sm"
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      placeholder="e.g., claude-3-opus-20240229"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block font-headline font-bold text-sm text-[var(--color-on-surface)] mb-2">API Key</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Key size={16} className="text-[var(--color-on-surface-variant)]" />
                    </div>
                    <input
                      type="password"
                      className="w-full pl-10 pr-4 py-2 bg-[var(--color-background)] border border-[var(--color-surface-dim)] rounded focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] font-mono text-sm"
                      value={apiKey}
                      onChange={(e) => setApiKey(e.target.value)}
                      placeholder="sk-..."
                      required
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block font-headline font-bold text-sm text-[var(--color-on-surface)] mb-2">Base URL (Optional)</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 bg-[var(--color-background)] border border-[var(--color-surface-dim)] rounded focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] font-mono text-sm"
                    value={baseUrl}
                    onChange={(e) => setBaseUrl(e.target.value)}
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-[var(--color-primary)] text-white font-headline font-bold px-8 py-3 rounded hover:bg-[var(--color-primary)]/90 transition-colors shadow-sm"
                >
                  <Zap size={16} />
                  Start Remediation Job
                </button>
              </div>
            </form>
          </div>
        )}

        {remediationState === 'running' && (
          <div className="bg-white p-12 rounded-xl border border-[var(--color-primary)]/20 shadow-sm text-center">
            <div className="max-w-md mx-auto">
              <div className="relative w-16 h-16 mx-auto mb-6">
                <svg className="animate-spin w-full h-full text-[var(--color-surface-dim)]" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Zap size={20} className="text-[var(--color-primary)]" />
                </div>
              </div>
              <h3 className="font-headline font-bold text-xl mb-2">Job Running...</h3>
              <p className="text-[var(--color-on-surface-variant)] text-sm mb-6">Polling GET /jobs/:id</p>
              
              <div className="w-full bg-[var(--color-surface-dim)] h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-[var(--color-primary)] h-full rounded-full transition-all duration-500"
                  style={{ width: `${jobProgress}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}

        {remediationState === 'done' && (
          <div className="space-y-8">
            <div className="bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 p-6 rounded-xl flex items-center gap-4">
              <CheckCircle2 className="text-[var(--color-primary)]" size={32} />
              <div>
                <h3 className="font-headline font-bold text-lg text-[var(--color-on-surface)]">Remediation Complete</h3>
                <p className="text-sm text-[var(--color-on-surface-variant)]">Job ID: job_1_1711354323000</p>
              </div>
            </div>

            {jobResults.map((result, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl border border-[var(--color-surface-dim)] shadow-sm">
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--color-surface-dim)]">
                  <span className={`${result.status === 'remediated' ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-error)]'} text-white text-xs font-bold px-2 py-1 rounded uppercase`}>
                    {result.status}
                  </span>
                  <h4 className="font-headline font-bold text-lg">{result.finding.name}</h4>
                </div>

                {result.error ? (
                  <div className="bg-red-50 text-red-800 p-4 rounded-lg border border-red-200 text-sm font-mono">
                    <span className="font-bold">Error:</span> {result.error}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Patch */}
                    <div>
                      <h5 className="font-label font-bold text-xs uppercase text-[var(--color-on-surface-variant)] tracking-widest mb-3 flex items-center gap-2">
                        <Copy size={14} /> Generated Patch
                      </h5>
                      <div className="bg-[#1e1e1e] p-4 rounded-lg font-mono text-xs text-gray-300 overflow-x-auto whitespace-pre">
                        <div className="text-gray-500 mb-2">// {result.patch.filename}</div>
                        {result.patch.diff.split('\n').map((line: string, i: number) => (
                          <div key={i} className={line.startsWith('+') ? 'text-green-400 bg-green-400/10' : line.startsWith('-') ? 'text-red-400 bg-red-400/10' : ''}>
                            {line}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Exploit Test */}
                    <div>
                      <h5 className="font-label font-bold text-xs uppercase text-[var(--color-on-surface-variant)] tracking-widest mb-3 flex items-center gap-2">
                        <ShieldCheck size={14} /> Proof-of-Fix Test
                      </h5>
                      <div className="bg-[#1e1e1e] p-4 rounded-lg font-mono text-xs text-gray-300 overflow-x-auto whitespace-pre">
                        <div className="text-gray-500 mb-2">// {result.exploitTest.filename}</div>
                        {result.exploitTest.content}
                      </div>
                    </div>
                  </div>
                )}

                {result.refactorChecks && result.refactorChecks.length > 0 && (
                  <div className="mt-6 border-t border-[var(--color-surface-dim)] pt-6">
                    <h5 className="font-label font-bold text-xs uppercase text-[var(--color-on-surface-variant)] tracking-widest mb-3 flex items-center gap-2">
                      <CheckCircle2 size={14} /> Refactor Checks
                    </h5>
                    <ul className="space-y-2">
                      {result.refactorChecks.map((check: string, i: number) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-[var(--color-on-surface)] font-mono">
                          <span className="text-[var(--color-primary)]">✓</span> {check}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
