import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090909] py-12">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-[#262626] pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-display text-4xl font-black uppercase leading-none tracking-[0.02em] text-[#F5F3EE] md:text-5xl">
              DEV//MODE — DESIGNED TO STAND OUT.
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-[#9D9B95]">
              © {currentYear} {PROFILE.developerName} · {PROFILE.tagline}
            </p>
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Scroll back to top"
            className="inline-flex min-h-[44px] items-center gap-2 border border-[#262626] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F3EE] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
          >
            Back to Top
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#8E8C86]">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-6">
            <a href="#work" className="hover:text-[#C6FF00]">
              Work
            </a>
            <a href="#skills" className="hover:text-[#C6FF00]">
              Arsenal
            </a>
            <a href="#playground" className="hover:text-[#C6FF00]">
              Playground
            </a>
            <a href="#about" className="hover:text-[#C6FF00]">
              About
            </a>
            <a href="#contact" className="hover:text-[#C6FF00]">
              Contact
            </a>
          </nav>

          <div className="flex flex-wrap gap-6">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5F3EE]"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5F3EE]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
