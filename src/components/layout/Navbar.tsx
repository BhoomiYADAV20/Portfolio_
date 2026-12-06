import React, { useEffect, useState } from 'react';
import { ArrowDownToLine, Command, Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../../data/profile';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  showCertificatesNav: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenPalette,
  showCertificatesNav,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Work', href: '#projects' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    ...(showCertificatesNav ? [{ label: 'Certificates', href: '#certificates' }] : []),
    { label: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, (y / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-editorial ${
        scrolled
          ? 'bg-[var(--surface-elevated)] backdrop-blur-md border-b border-[var(--border-hairline)] py-3.5'
          : 'bg-transparent py-5'
      }`}
    >
      {/* Gradient scroll-progress bar */}
      <div
        className="pointer-events-none absolute top-0 left-0 h-[2.5px] gradient-accent-bar transition-[width] duration-150"
        style={{ width: `${scrollPct}%` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-10 lg:px-14">
        <a
          href="#hero"
          className="whitespace-nowrap shrink-0 font-serif text-lg sm:text-xl font-medium uppercase tracking-[0.14em] text-cherry transition-opacity hover:opacity-80"
        >
          {profile.monogram}
        </a>

        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Primary navigation"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="editorial-underline text-[13px] font-medium tracking-[0.04em] text-charcoal transition-colors hover:text-raspberry"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            className="hidden sm:inline-flex items-center gap-1.5 border border-[var(--border-hairline)] bg-[var(--surface-elevated)] px-2.5 py-1.5 font-mono text-[10.5px] text-cherry transition-colors hover:border-raspberry hover:text-raspberry"
            aria-label="Open command palette (Ctrl+K)"
            title="Command Palette (Ctrl/Cmd + K)"
          >
            <Command className="h-3 w-3" aria-hidden="true" />
            <span>K</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] bg-[var(--surface-elevated)] text-cherry transition-colors hover:border-raspberry hover:text-raspberry"
            aria-label={
              theme === 'dark' ? 'Switch to day theme' : 'Switch to night theme'
            }
            title={theme === 'dark' ? 'Day Mode' : 'Night Mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <a
            href={profile.contact.resumeUrl}
            download={profile.contact.resumeFilename}
            className="hidden sm:inline-flex items-center gap-1.5 border border-[var(--border-hairline)] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-cherry transition-colors hover:bg-raspberry hover:text-ivory hover:border-raspberry"
          >
            <span>Resume</span>
            <ArrowDownToLine className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 text-cherry focus-visible:outline focus-visible:outline-2 focus-visible:outline-raspberry"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[64px] z-30 bg-ivory px-6 py-8 flex flex-col justify-between overflow-y-auto border-t border-[var(--border-hairline)]">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between border-b border-[var(--border-hairline)] pb-3 font-serif text-2xl text-cherry"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-raspberry">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="pt-6 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenPalette();
              }}
              className="inline-flex w-full items-center justify-center gap-2 border border-[var(--border-hairline)] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-cherry"
            >
              <Command className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Command Palette</span>
            </button>
            <a
              href={profile.contact.resumeUrl}
              download={profile.contact.resumeFilename}
              onClick={() => setMobileOpen(false)}
              className="gradient-btn-sweep inline-flex w-full items-center justify-center gap-2 px-6 py-4 font-mono text-xs uppercase tracking-[0.14em] text-ivory"
            >
              <span>Download Resume (PDF)</span>
              <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
