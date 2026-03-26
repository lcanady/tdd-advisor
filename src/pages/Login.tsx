import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="flex items-center justify-center py-24 px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none"></div>
      <div className="bg-white p-10 rounded-sm border border-[var(--color-primary)]/20 shadow-xl shadow-[var(--color-primary)]/5 w-full max-w-md relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-primary)]/10 border border-[var(--color-primary)]/20 text-[var(--color-primary)] font-headline font-bold text-[10px] tracking-widest uppercase mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--color-primary)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--color-primary)]"></span>
          </span>
          Secure Login
        </div>
        <h2 className="font-headline font-black text-3xl mb-2 text-[var(--color-on-surface)]">Welcome Back</h2>
        <p className="text-[var(--color-on-surface-variant)] text-sm mb-8 font-body">Authenticate to access your security dashboard.</p>
        
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-2">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full bg-[var(--color-background)] border border-[var(--color-primary)]/20 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all"
              placeholder="operator@system.com"
            />
          </div>
          <div>
            <label className="block font-label font-bold text-xs uppercase tracking-widest text-[var(--color-on-surface-variant)] mb-2">Password</label>
            <input 
              type="password" 
              required
              className="w-full bg-[var(--color-background)] border border-[var(--color-primary)]/20 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all"
              placeholder="••••••••"
            />
          </div>
          <button type="submit" className="w-full bg-[var(--color-primary)] text-white font-headline font-bold py-3 rounded-sm hover:bg-[var(--color-primary)]/90 transition-colors shadow-md shadow-[var(--color-primary)]/20 tracking-widest uppercase text-sm">
            Initialize Session
          </button>
        </form>
        
        <div className="mt-8 text-center border-t border-[var(--color-primary)]/10 pt-6">
          <p className="text-sm text-[var(--color-on-surface-variant)] font-body">
            No active clearance? <Link to="/signup" className="text-[var(--color-primary)] font-bold hover:underline">Request Access</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
