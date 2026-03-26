import { useState } from 'react';
import { CheckCircle2, Zap, Shield, CreditCard, User, Award, Key, Clock } from 'lucide-react';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('badges');

  const badges = [
    { id: 1, name: 'Veteran Operator', desc: '10+ successful pipelines.', icon: 'military_tech', color: 'text-[var(--color-primary)]', bg: 'bg-[var(--color-primary)]', earned: true, reward: '15% OFF Base Scans' },
    { id: 2, name: 'Zero-Day Hunter', desc: 'Resolved 5+ Critical issues.', icon: 'bug_report', color: 'text-teal-500', bg: 'bg-teal-500', earned: true, reward: '5% OFF Patch Gen' },
    { id: 3, name: 'Automator Prime', desc: 'Merge 50 Auto-PRs.', icon: 'robot_2', color: 'text-purple-500', bg: 'bg-purple-500', earned: false, reward: '10% OFF Auto-PR' },
    { id: 4, name: 'Fort Knox', desc: 'Achieve 0 vulnerabilities.', icon: 'shield_lock', color: 'text-amber-500', bg: 'bg-amber-500', earned: false, reward: 'Free Base Scan (1/mo)' },
    { id: 5, name: 'Early Adopter', desc: 'Joined platform in 2026.', icon: 'rocket_launch', color: 'text-orange-500', bg: 'bg-orange-500', earned: false, reward: 'Exclusive Avatar Border' },
    { id: 6, name: 'Speed Demon', desc: 'Resolve a critical issue in < 1 hr.', icon: 'bolt', color: 'text-yellow-500', bg: 'bg-yellow-500', earned: false, reward: 'Priority Queue' },
    { id: 7, name: 'Architect', desc: 'Scan 5 different repositories.', icon: 'architecture', color: 'text-indigo-500', bg: 'bg-indigo-500', earned: false, reward: 'Multi-repo Dashboard' },
    { id: 8, name: 'Compliance Master', desc: 'Generate 10 SOC2/HIPAA reports.', icon: 'verified', color: 'text-emerald-500', bg: 'bg-emerald-500', earned: false, reward: 'Custom Report Branding' },
    { id: 9, name: 'Team Player', desc: 'Invite 3 team members.', icon: 'group', color: 'text-blue-500', bg: 'bg-blue-500', earned: false, reward: '+1 Seat' },
    { id: 10, name: 'Flawless Victory', desc: '5 consecutive clean scans.', icon: 'trophy', color: 'text-rose-500', bg: 'bg-rose-500', earned: false, reward: 'Hall of Fame' },
    { id: 11, name: 'Night Owl', desc: 'Run a scan between 2 AM and 4 AM.', icon: 'dark_mode', color: 'text-slate-400', bg: 'bg-slate-400', earned: false, reward: 'Dark Mode Theme' },
    { id: 12, name: 'Bug Squasher', desc: 'Apply 100 AI-generated patches.', icon: 'pest_control', color: 'text-cyan-500', bg: 'bg-cyan-500', earned: false, reward: 'Beta Feature Access' },
  ];

  return (
    <div className="max-w-6xl mx-auto px-8 py-12 flex flex-col md:flex-row gap-8">
      {/* Sidebar */}
      <div className="w-full md:w-64 shrink-0">
        <h1 className="font-headline font-bold text-3xl text-[var(--color-on-surface)] mb-8">Settings</h1>
        <nav className="flex flex-col gap-2">
          <button onClick={() => setActiveTab('general')} className={`flex items-center gap-3 px-4 py-3 rounded-sm font-headline font-bold text-sm transition-colors ${activeTab === 'general' ? 'bg-[var(--color-primary)] text-white' : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]'}`}>
            <User size={18} /> General
          </button>
          <button onClick={() => setActiveTab('badges')} className={`flex items-center gap-3 px-4 py-3 rounded-sm font-headline font-bold text-sm transition-colors ${activeTab === 'badges' ? 'bg-[var(--color-primary)] text-white' : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]'}`}>
            <Award size={18} /> Credentials & Badges
          </button>
          <button onClick={() => setActiveTab('billing')} className={`flex items-center gap-3 px-4 py-3 rounded-sm font-headline font-bold text-sm transition-colors ${activeTab === 'billing' ? 'bg-[var(--color-primary)] text-white' : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]'}`}>
            <CreditCard size={18} /> Billing & Add-ons
          </button>
          <button onClick={() => setActiveTab('security')} className={`flex items-center gap-3 px-4 py-3 rounded-sm font-headline font-bold text-sm transition-colors ${activeTab === 'security' ? 'bg-[var(--color-primary)] text-white' : 'text-[var(--color-on-surface-variant)] hover:bg-[var(--color-surface-container)] hover:text-[var(--color-on-surface)]'}`}>
            <Shield size={18} /> Security
          </button>
        </nav>
      </div>

      {/* Content */}
      <div className="flex-1">
        {activeTab === 'general' && (
          <div className="bg-white p-8 rounded-sm border border-[var(--color-primary)]/10 shadow-sm">
            <h2 className="font-headline font-bold text-2xl mb-6">Personal Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-2">Full Name</label>
                <input type="text" defaultValue="Alex Developer" className="w-full bg-[var(--color-background)] border border-[var(--color-primary)]/20 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all" />
              </div>
              <div>
                <label className="block font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-2">Email Address</label>
                <input type="email" defaultValue="alex@company.com" className="w-full bg-[var(--color-background)] border border-[var(--color-primary)]/20 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all" />
              </div>
              <div>
                <label className="block font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-2">Company</label>
                <input type="text" defaultValue="Acme Corp" className="w-full bg-[var(--color-background)] border border-[var(--color-primary)]/20 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all" />
              </div>
              <div>
                <label className="block font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-2">Timezone</label>
                <select className="w-full bg-[var(--color-background)] border border-[var(--color-primary)]/20 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all">
                  <option>Pacific Time (PT)</option>
                  <option>Eastern Time (ET)</option>
                  <option>Coordinated Universal Time (UTC)</option>
                </select>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-[var(--color-surface-dim)] flex items-center justify-between">
              <div className="flex items-center gap-2 text-[var(--color-on-surface-variant)] text-sm">
                <Clock size={16} /> Member since January 2026
              </div>
              <button className="bg-[var(--color-primary)] text-white font-headline font-bold px-6 py-2 rounded-sm hover:bg-[var(--color-primary)]/90 transition-colors text-sm shadow-sm tracking-widest uppercase">
                Save Changes
              </button>
            </div>
          </div>
        )}

        {activeTab === 'badges' && (
          <div className="bg-white p-8 rounded-sm border border-[var(--color-primary)]/10 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <h2 className="font-headline font-bold text-2xl">Operator Credentials & Badges</h2>
              <span className="text-[var(--color-on-surface-variant)] text-sm font-bold bg-[var(--color-surface-container)] px-3 py-1 rounded-full border border-[var(--color-surface-dim)]">2 / 12 Earned</span>
            </div>
            <div className="w-full bg-[var(--color-surface-dim)] h-2 rounded-full mb-6 overflow-hidden">
              <div className="bg-[var(--color-primary)] h-full rounded-full" style={{ width: `${(2/12)*100}%` }}></div>
            </div>
            <p className="text-[var(--color-on-surface-variant)] text-sm mb-8">Earn badges by completing security objectives. Badges unlock permanent discounts and platform perks.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {badges.map(badge => (
                <div key={badge.id} className={`flex items-center justify-between p-5 bg-white rounded-sm border ${badge.earned ? 'border-[var(--color-primary)]/20' : 'border-[var(--color-surface-dim)] opacity-60 grayscale hover:grayscale-0'} relative overflow-hidden shadow-sm transition-all duration-300`}>
                  {badge.earned && (
                    <div className={`absolute top-0 left-0 w-1 h-full ${badge.bg}`}></div>
                  )}
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 ${badge.earned ? `${badge.bg}/10 border-[var(--color-primary)]/20` : 'bg-[var(--color-surface-dim)] border-[var(--color-outline-variant)]'} rounded-sm flex items-center justify-center border`}>
                      <span className={`material-symbols-outlined text-2xl ${badge.earned ? badge.color : 'text-[var(--color-on-surface-variant)]'}`}>{badge.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-headline font-bold text-lg text-[var(--color-on-surface)] leading-tight">{badge.name}</h3>
                      <p className="text-[var(--color-on-surface-variant)] text-xs mt-1">{badge.desc}</p>
                    </div>
                  </div>
                  <div className="text-right flex flex-col items-end justify-center relative z-10">
                    {badge.earned ? (
                      <div className="flex flex-col items-end">
                        <span className={`flex items-center gap-1 ${badge.color} font-mono font-bold text-[10px] uppercase tracking-widest mb-1`}>
                          <span className="material-symbols-outlined text-[12px]">verified</span> ACTIVE PERK
                        </span>
                        <span className="block text-[var(--color-on-surface)] font-mono font-bold text-xs leading-none bg-[var(--color-primary)]/10 px-2 py-1 rounded-sm border border-[var(--color-primary)]/20">{badge.reward}</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-end">
                        <span className="flex items-center gap-1 text-[var(--color-on-surface-variant)] font-mono font-bold text-[10px] uppercase tracking-widest mb-1">
                          <span className="material-symbols-outlined text-[12px]">lock</span> LOCKED PERK
                        </span>
                        <span className="text-[var(--color-on-surface-variant)] font-mono text-[10px] font-bold tracking-widest uppercase opacity-70 bg-[var(--color-surface-container)] px-2 py-1 rounded-sm border border-[var(--color-surface-dim)]">{badge.reward}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="bg-white p-8 rounded-sm border border-[var(--color-primary)]/10 shadow-sm">
            <h2 className="font-headline font-bold text-2xl mb-6">Pipeline Add-ons & Billing</h2>
            <p className="text-[var(--color-on-surface-variant)] text-sm mb-8">Configure your default pipeline settings for future scans. You only pay for what you use.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="border border-[var(--color-primary)]/20 bg-[var(--color-background)] p-6 rounded-sm hover:border-[var(--color-primary)]/50 transition-colors flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--color-primary)]/5 rounded-bl-full -z-10"></div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-headline font-bold text-lg">Base Scan</h4>
                  <span className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-widest">Included</span>
                </div>
                <p className="text-[var(--color-on-surface-variant)] text-sm mb-4 flex-grow">Deep AST parsing, vulnerability detection, and prioritized risk scoring.</p>
                <div className="w-full bg-white border border-[var(--color-primary)]/20 text-[var(--color-on-surface-variant)] font-bold py-2 rounded-sm text-xs tracking-widest uppercase text-center">Always Active</div>
              </div>
              <div className="border border-[var(--color-primary)]/40 bg-[var(--color-background)] p-6 rounded-sm hover:border-[var(--color-primary)] transition-colors flex flex-col relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-[var(--color-primary)]/10 rounded-bl-full -z-10"></div>
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-headline font-bold text-lg">Patch Gen</h4>
                  <span className="text-[var(--color-on-surface)] font-bold text-sm">+$15/scan</span>
                </div>
                <p className="text-[var(--color-on-surface-variant)] text-sm mb-4 flex-grow">AI-driven generation of context-aware, verified code fixes ready to implement.</p>
                <button className="w-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/40 text-[var(--color-primary)] font-bold py-2 rounded-sm text-xs tracking-widest uppercase hover:bg-[var(--color-primary)] hover:text-white transition-colors">Enable Default</button>
              </div>
              <div className="bg-[var(--color-on-surface)] text-white p-6 rounded-sm shadow-xl flex flex-col relative overflow-hidden border border-[var(--color-primary)]/30">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--color-primary)]/10 rounded-bl-full -z-0"></div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[var(--color-primary)] to-teal-400"></div>
                <div className="absolute -bottom-2 -right-2 opacity-20"><Zap size={64} className="text-[var(--color-primary)]" /></div>
                <div className="flex justify-between items-start mb-2 relative z-10">
                  <h4 className="font-headline font-bold text-lg text-white">Auto-PR</h4>
                  <span className="text-white font-bold text-sm">+$35/scan</span>
                </div>
                <p className="text-gray-400 text-sm mb-4 flex-grow relative z-10">Automatically opens pull requests with verified fixes and generated unit tests.</p>
                <button className="w-full bg-[var(--color-primary)] text-white font-bold py-2 rounded-sm text-xs tracking-widest uppercase hover:bg-[var(--color-primary)]/90 transition-colors relative z-10 shadow-md shadow-[var(--color-primary)]/20">Enable Default</button>
              </div>
            </div>

            <h3 className="font-headline font-bold text-xl mb-4">Payment Method</h3>
            <div className="flex items-center justify-between p-4 border border-[var(--color-surface-dim)] rounded-sm mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-8 bg-slate-200 rounded flex items-center justify-center font-bold text-slate-600 text-xs">VISA</div>
                <div>
                  <p className="font-bold text-sm text-[var(--color-on-surface)]">•••• •••• •••• 4242</p>
                  <p className="text-xs text-[var(--color-on-surface-variant)]">Expires 12/2028</p>
                </div>
              </div>
              <button className="text-[var(--color-primary)] text-sm font-bold hover:underline">Update</button>
            </div>
          </div>
        )}

        {activeTab === 'security' && (
          <div className="bg-white p-8 rounded-sm border border-[var(--color-primary)]/10 shadow-sm">
            <h2 className="font-headline font-bold text-2xl mb-6">Security Settings</h2>
            
            <div className="mb-8">
              <h3 className="font-headline font-bold text-lg mb-4">Change Password</h3>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-2">Current Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-[var(--color-background)] border border-[var(--color-primary)]/20 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all" />
                </div>
                <div>
                  <label className="block font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-2">New Password</label>
                  <input type="password" placeholder="••••••••" className="w-full bg-[var(--color-background)] border border-[var(--color-primary)]/20 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all" />
                </div>
                <button className="bg-[var(--color-on-surface)] text-white font-headline font-bold px-6 py-2 rounded-sm hover:bg-[var(--color-on-surface)]/90 transition-colors text-sm shadow-sm tracking-widest uppercase">
                  Update Password
                </button>
              </div>
            </div>

            <div className="pt-8 border-t border-[var(--color-surface-dim)] mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-headline font-bold text-lg">Two-Factor Authentication</h3>
                  <p className="text-[var(--color-on-surface-variant)] text-sm mt-1">Add an extra layer of security to your account.</p>
                </div>
                <div className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Enabled</div>
              </div>
              <button className="border border-[var(--color-surface-dim)] text-[var(--color-on-surface)] font-headline font-bold px-6 py-2 rounded-sm hover:bg-[var(--color-background)] transition-colors text-sm shadow-sm tracking-widest uppercase">
                Manage 2FA
              </button>
            </div>

            <div className="pt-8 border-t border-[var(--color-surface-dim)]">
              <h3 className="font-headline font-bold text-lg mb-4">API Keys</h3>
              <p className="text-[var(--color-on-surface-variant)] text-sm mb-4">Use these keys to authenticate API requests from your CI/CD pipelines.</p>
              <div className="flex items-center justify-between p-4 bg-[var(--color-background)] border border-[var(--color-surface-dim)] rounded-sm">
                <div className="font-mono text-sm text-[var(--color-on-surface)]">shld_live_xxxxxxxxxxxxxxxxxxxx</div>
                <div className="flex gap-2">
                  <button className="text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors"><Key size={18} /></button>
                </div>
              </div>
              <button className="mt-4 text-[var(--color-primary)] font-bold text-sm hover:underline">+ Generate New Key</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
