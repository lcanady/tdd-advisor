import { Outlet, Link, useLocation } from 'react-router-dom';

export default function Layout() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  return (
    <div className="min-h-screen flex flex-col font-body bg-[var(--color-background)] text-[var(--color-on-surface)] selection:bg-[var(--color-primary)]/30 selection:text-[var(--color-on-surface)]">
      <header className="fixed top-0 left-0 right-0 z-50 bg-[var(--color-background)]/80 backdrop-blur-xl border-b border-[var(--color-primary)]/20">
        <nav className="flex justify-between items-center w-full px-8 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <Link to={(!isLanding && location.pathname !== '/login' && location.pathname !== '/signup') ? "/dashboard" : "/"} className="text-xl font-black text-[var(--color-on-surface)] font-headline">TDD Shield</Link>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            {(isLanding || location.pathname === '/login' || location.pathname === '/signup') ? (
              <Link to="/" className={`font-headline font-bold text-sm tracking-tight transition-colors duration-300 ${isLanding ? 'text-[var(--color-primary)] border-b-2 border-[var(--color-primary)] pb-1' : 'text-[var(--color-on-surface)]/70 hover:text-[var(--color-primary)]'}`}>How It Works</Link>
            ) : (
              <>
                <Link to="/dashboard" className={`font-headline font-bold text-sm tracking-tight transition-colors duration-300 ${location.pathname === '/dashboard' ? 'text-[var(--color-primary)] border-b-2 border-[var(--color-primary)] pb-1' : 'text-[var(--color-on-surface)]/70 hover:text-[var(--color-primary)]'}`}>Dashboard</Link>
                <Link to="/scan" className={`font-headline font-bold text-sm tracking-tight transition-colors duration-300 ${location.pathname === '/scan' ? 'text-[var(--color-primary)] border-b-2 border-[var(--color-primary)] pb-1' : 'text-[var(--color-on-surface)]/70 hover:text-[var(--color-primary)]'}`}>New Scan</Link>
                <Link to="/profile" className={`font-headline font-bold text-sm tracking-tight transition-colors duration-300 ${location.pathname === '/profile' ? 'text-[var(--color-primary)] border-b-2 border-[var(--color-primary)] pb-1' : 'text-[var(--color-on-surface)]/70 hover:text-[var(--color-primary)]'}`}>Settings</Link>
              </>
            )}
          </div>
          <div className="flex items-center gap-4">
            {(isLanding || location.pathname === '/login' || location.pathname === '/signup') ? (
              <>
                <Link to="/login" className="hidden md:block text-[var(--color-on-surface)]/70 font-headline font-bold text-sm hover:text-[var(--color-on-surface)] transition-colors">Sign In</Link>
                <Link to="/signup" className="bg-[var(--color-primary)] text-white px-5 py-2 rounded-sm font-headline font-bold text-sm hover:bg-[var(--color-primary)]/90 active:scale-[0.97] transition-all">Get Started</Link>
              </>
            ) : (
              <Link to="/" className="hidden md:block text-[var(--color-on-surface)]/70 font-headline font-bold text-sm hover:text-[var(--color-on-surface)] transition-colors">Sign Out</Link>
            )}
          </div>
        </nav>
      </header>

      <main className="flex-grow pt-24">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-[var(--color-primary)]/10 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-8 py-12 max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 mb-8 md:mb-0">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-[var(--color-on-surface)] font-headline">TDD Shield</span>
            </div>
            <p className="font-body text-xs font-medium text-[var(--color-on-surface-variant)]">© 2026 TDD Shield. Precision Engineered Security.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            <a className="font-body text-xs font-medium text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors" href="#">Privacy Policy</a>
            <a className="font-body text-xs font-medium text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors" href="#">Terms of Service</a>
            <a className="font-body text-xs font-medium text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors" href="#">GitHub</a>
            <a className="font-body text-xs font-medium text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors" href="#">Security Portal</a>
            <a className="font-body text-xs font-medium text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-colors" href="#">Changelog</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
