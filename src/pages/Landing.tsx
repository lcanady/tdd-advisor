import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-primary)]/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-[var(--color-primary)] font-headline font-bold text-xs tracking-widest uppercase mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-primary)] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-primary)]"></span>
            </span>
            System Active
          </div>
          
          <h1 className="font-headline font-black text-5xl md:text-7xl lg:text-8xl tracking-tighter text-[var(--color-on-surface)] mb-6 leading-[0.9]">
            INDUSTRIAL <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-primary)] to-teal-400">PRECISION</span> <br/>
            SECURITY.
          </h1>
          
          <p className="font-body text-lg md:text-xl text-[var(--color-on-surface-variant)] max-w-2xl mx-auto mb-10 leading-relaxed">
            Automated vulnerability detection and remediation for modern codebases. We don't just find the holes; we forge the armor.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="relative w-full sm:w-auto flex items-center">
              <span className="material-symbols-outlined absolute left-4 text-[var(--color-on-surface-variant)]">code</span>
              <input 
                type="text" 
                placeholder="Paste GitHub Repository URL..." 
                className="w-full sm:w-96 bg-white border border-[var(--color-primary)]/20 text-[var(--color-on-surface)] font-body text-sm rounded-sm py-4 pl-12 pr-4 focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all shadow-sm"
              />
            </div>
            <Link to="/signup" className="w-full sm:w-auto bg-[var(--color-primary)] text-white font-headline font-bold text-sm tracking-widest uppercase px-8 py-4 rounded-sm hover:bg-[var(--color-primary)]/90 active:scale-[0.98] transition-all shadow-md shadow-[var(--color-primary)]/20 flex items-center justify-center gap-2">
              Run Audit <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          <p className="font-body text-xs text-[var(--color-on-surface-variant)] mt-4 opacity-70">Free tier includes basic reporting. No credit card required.</p>
        </div>
      </section>

      {/* Tiers Section */}
      <section className="py-24 bg-white border-y border-[var(--color-primary)]/10 relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="font-headline font-black text-3xl md:text-4xl text-[var(--color-on-surface)] mb-4">The TDD Shield Arsenal</h2>
            <p className="font-body text-[var(--color-on-surface-variant)] max-w-2xl mx-auto">Choose the level of protection your infrastructure demands. From deep visibility to automated remediation.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Tier 1 */}
            <div className="bg-[var(--color-background)] border border-[var(--color-primary)]/10 p-8 rounded-sm hover:border-[var(--color-primary)]/30 transition-colors group relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--color-primary)]/5 rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="w-12 h-12 bg-white border border-[var(--color-primary)]/20 rounded-sm flex items-center justify-center mb-6 text-[var(--color-primary)] shadow-sm">
                <span className="material-symbols-outlined">analytics</span>
              </div>
              <h3 className="font-headline font-bold text-xl text-[var(--color-on-surface)] mb-2">Tier 1: Basic Report</h3>
              <p className="font-body text-sm text-[var(--color-on-surface-variant)] mb-6">Essential vulnerability scanning and risk scoring. Know your exposure.</p>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start gap-2 font-body text-xs text-[var(--color-on-surface-variant)]">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Static Analysis
                </li>
                <li className="flex items-start gap-2 font-body text-xs text-[var(--color-on-surface-variant)]">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Dependency Checks
                </li>
                <li className="flex items-start gap-2 font-body text-xs text-[var(--color-on-surface-variant)]">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Risk Prioritization
                </li>
              </ul>
              <Link to="/signup" className="block w-full text-center bg-white border border-[var(--color-primary)]/20 text-[var(--color-on-surface-variant)] font-headline font-bold text-xs tracking-widest uppercase py-3 rounded-sm hover:bg-[var(--color-background)] transition-colors">
                Start Free
              </Link>
            </div>

            {/* Tier 2 */}
            <div className="bg-[var(--color-background)] border border-[var(--color-primary)]/10 p-8 rounded-sm hover:border-[var(--color-primary)]/30 transition-colors group relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--color-primary)]/5 rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="w-12 h-12 bg-white border border-[var(--color-primary)]/20 rounded-sm flex items-center justify-center mb-6 text-[var(--color-primary)] shadow-sm">
                <span className="material-symbols-outlined">troubleshoot</span>
              </div>
              <h3 className="font-headline font-bold text-xl text-[var(--color-on-surface)] mb-2">Tier 2: Advanced</h3>
              <p className="font-body text-sm text-[var(--color-on-surface-variant)] mb-6">Deep architectural insights, data flow analysis, and compliance mapping.</p>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start gap-2 font-body text-xs text-[var(--color-on-surface-variant)]">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Everything in Tier 1
                </li>
                <li className="flex items-start gap-2 font-body text-xs text-[var(--color-on-surface-variant)]">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Data Flow Tracing
                </li>
                <li className="flex items-start gap-2 font-body text-xs text-[var(--color-on-surface-variant)]">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Compliance Reports (SOC2, HIPAA)
                </li>
              </ul>
              <Link to="/signup" className="block w-full text-center bg-white border border-[var(--color-primary)]/20 text-[var(--color-primary)] font-headline font-bold text-xs tracking-widest uppercase py-3 rounded-sm hover:bg-[var(--color-primary)] hover:text-white transition-colors">
                Get Started
              </Link>
            </div>

            {/* Tier 3 */}
            <div className="bg-[var(--color-background)] border border-[var(--color-primary)]/10 p-8 rounded-sm hover:border-[var(--color-primary)]/30 transition-colors group relative overflow-hidden flex flex-col">
              <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--color-primary)]/5 rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="w-12 h-12 bg-white border border-[var(--color-primary)]/20 rounded-sm flex items-center justify-center mb-6 text-[var(--color-primary)] shadow-sm">
                <span className="material-symbols-outlined">content_copy</span>
              </div>
              <h3 className="font-headline font-bold text-xl text-[var(--color-on-surface)] mb-2">Tier 3: Patch Gen</h3>
              <p className="font-body text-sm text-[var(--color-on-surface-variant)] mb-6">Verified, context-aware code patches ready to copy and paste.</p>
              <ul className="space-y-3 mb-8 flex-grow">
                <li className="flex items-start gap-2 font-body text-xs text-[var(--color-on-surface-variant)]">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Everything in Tier 2
                </li>
                <li className="flex items-start gap-2 font-body text-xs text-[var(--color-on-surface-variant)]">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Context-Aware Fixes
                </li>
                <li className="flex items-start gap-2 font-body text-xs text-[var(--color-on-surface-variant)]">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Unit Test Generation
                </li>
              </ul>
              <Link to="/signup" className="block w-full text-center bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/40 text-[var(--color-primary)] font-headline font-bold text-xs tracking-widest uppercase py-3 rounded-sm hover:bg-[var(--color-primary)] hover:text-white transition-colors">
                Get Started
              </Link>
            </div>

            {/* Tier 4 */}
            <div className="bg-[var(--color-on-surface)] border border-[var(--color-primary)]/30 p-8 rounded-sm relative overflow-hidden shadow-xl shadow-[var(--color-primary)]/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary)]/10 rounded-bl-full -z-0"></div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--color-primary)] to-teal-400"></div>
              
              <div className="w-12 h-12 bg-[var(--color-background)] border border-[var(--color-primary)]/30 rounded-sm flex items-center justify-center mb-6 text-[var(--color-primary)] relative z-10">
                <span className="material-symbols-outlined">merge</span>
              </div>
              <h3 className="font-headline font-bold text-xl text-white mb-2 relative z-10">Tier 4: Auto-PR</h3>
              <p className="font-body text-sm text-gray-400 mb-6 relative z-10">The ultimate defense. We find it, fix it, and open the Pull Request.</p>
              <ul className="space-y-3 mb-8 relative z-10">
                <li className="flex items-start gap-2 font-body text-xs text-gray-300">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Everything in Tier 3
                </li>
                <li className="flex items-start gap-2 font-body text-xs text-gray-300">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Automated PR Creation
                </li>
                <li className="flex items-start gap-2 font-body text-xs text-gray-300">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> CI/CD Integration
                </li>
                <li className="flex items-start gap-2 font-body text-xs text-gray-300">
                  <span className="material-symbols-outlined text-[var(--color-primary)] text-sm">check</span> Dedicated Support
                </li>
              </ul>
              <Link to="/signup" className="block w-full text-center bg-[var(--color-primary)] text-white font-headline font-bold text-xs tracking-widest uppercase py-3 rounded-sm hover:bg-[var(--color-primary)]/90 transition-colors relative z-10">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pipeline Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="w-full md:w-1/2">
              <h2 className="font-headline font-black text-3xl md:text-4xl text-[var(--color-on-surface)] mb-6">The Remediation Pipeline</h2>
              <p className="font-body text-[var(--color-on-surface-variant)] mb-8">Our engine doesn't just flag errors; it understands context. We analyze the AST, trace data flow, and synthesize patches that integrate seamlessly with your existing architecture.</p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 flex items-center justify-center text-[var(--color-primary)] font-headline font-bold text-sm">1</div>
                    <div className="w-px h-full bg-[var(--color-primary)]/20 my-2"></div>
                  </div>
                  <div className="pb-6">
                    <h4 className="font-headline font-bold text-[var(--color-on-surface)]">Ingestion & Analysis</h4>
                    <p className="font-body text-sm text-[var(--color-on-surface-variant)] mt-1">Deep AST parsing and dependency graph construction.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 flex items-center justify-center text-[var(--color-primary)] font-headline font-bold text-sm">2</div>
                    <div className="w-px h-full bg-[var(--color-primary)]/20 my-2"></div>
                  </div>
                  <div className="pb-6">
                    <h4 className="font-headline font-bold text-[var(--color-on-surface)]">Vulnerability Detection</h4>
                    <p className="font-body text-sm text-[var(--color-on-surface-variant)] mt-1">Pattern matching against known CVEs and custom logic flaws.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 flex items-center justify-center text-[var(--color-primary)] font-headline font-bold text-sm">3</div>
                    <div className="w-px h-full bg-[var(--color-primary)]/20 my-2"></div>
                  </div>
                  <div className="pb-6">
                    <h4 className="font-headline font-bold text-[var(--color-on-surface)]">Patch Synthesis (Tier 3+)</h4>
                    <p className="font-body text-sm text-[var(--color-on-surface-variant)] mt-1">AI-driven generation of context-aware, verified code fixes.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/30 flex items-center justify-center text-[var(--color-primary)] font-headline font-bold text-sm">4</div>
                  </div>
                  <div>
                    <h4 className="font-headline font-bold text-[var(--color-on-surface)]">Automated Remediation (Tier 4)</h4>
                    <p className="font-body text-sm text-[var(--color-on-surface-variant)] mt-1">Direct integration with your VCS to open Pull Requests with verified patches.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2">
              <div className="bg-[var(--color-on-surface)] rounded-sm p-6 border border-[var(--color-primary)]/20 shadow-2xl relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--color-primary)] to-teal-400"></div>
                <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <span className="font-mono text-xs text-gray-400">auto_patch.ts</span>
                </div>
                <pre className="font-mono text-xs text-gray-300 overflow-x-auto">
                  <code>
<span className="text-red-400">- const query = `SELECT * FROM users WHERE id = {'${req.body.id}'}`;</span>
<span className="text-green-400">+ const query = 'SELECT * FROM users WHERE id = $1';</span>
<span className="text-green-400">+ const values = [req.body.id];</span>
<span className="text-gray-500">  // TDD Shield: Prevented SQL Injection (CWE-89)</span>
<span className="text-gray-300">  const result = await db.query(query, values);</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
