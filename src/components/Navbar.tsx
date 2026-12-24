import { useState } from 'react';
import { Command, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenCommand: () => void;
  onLogoDoubleClick: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Arsenal', href: '#skills' },
  { label: 'Lab', href: '#lab' },
  { label: 'Systems', href: '#architecture' },
  { label: 'GitHub', href: '#github' },
];

export function Navbar({ onOpenCommand, onLogoDoubleClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoSpin, setLogoSpin] = useState(false);

  const triggerLogo = () => {
    setLogoSpin(true);
    onLogoDoubleClick();
    window.setTimeout(() => setLogoSpin(false), 700);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#262626] bg-[#090909]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
        {/* Zone 1: Single brand wordmark with hidden double-click Easter egg */}
        <a
          href="#top"
          onDoubleClick={triggerLogo}
          data-cursor="HOME"
          title="DEV//MODE — Double-click for a surprise"
          className={`font-display text-2xl font-black tracking-[0.04em] text-[#F5F3EE] whitespace-nowrap shrink-0 transition-colors hover:text-[#C6FF00] ${
            logoSpin ? 'animate-logo-surge' : ''
          }`}
        >
          {PROFILE.brand}
        </a>

        {/* Zone 2: 5 concise single-line links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor="OPEN"
              className="group relative py-1 font-mono text-xs uppercase tracking-[0.12em] text-[#C8C6BE] whitespace-nowrap shrink-0 transition-colors hover:text-[#F5F3EE]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#C6FF00] transition-[width] duration-200 group-hover:w-full"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Command shortcut indicator + Let's Talk primary action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open global command center (Ctrl+K or Cmd+K)"
            className="hidden min-h-[36px] items-center gap-1.5 border border-[#262626] bg-[#111111] px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#9D9B95] whitespace-nowrap shrink-0 transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00] lg:inline-flex"
          >
            <Command size={11} aria-hidden="true" />
            <span>K</span>
          </button>

          <a
            href="#contact"
            data-cursor="LET'S TALK"
            className="hidden border border-[#C6FF00] bg-[#C6FF00] px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#090909] whitespace-nowrap shrink-0 transition-colors hover:bg-[#090909] hover:text-[#C6FF00] md:inline-flex"
          >
            Let&apos;s Talk
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#262626] text-[#F5F3EE] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00] md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation sheet */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#262626] bg-[#0D0D0D] px-5 py-5 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#1E1E1E] py-3 font-display text-3xl font-extrabold uppercase tracking-[0.02em] text-[#F5F3EE] transition-colors hover:text-[#C6FF00]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommand();
              }}
              className="mt-3 inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#262626] bg-[#141414] px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#C6FF00]"
            >
              <Command size={13} aria-hidden="true" />
              Open Command Center
            </button>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center bg-[#C6FF00] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#090909]"
            >
              Let&apos;s Talk
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
