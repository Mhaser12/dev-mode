import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Zap } from 'lucide-react';
import { PROFILE, type DevMode } from '../data/portfolioData';
import { KineticCoreCanvas } from './KineticCoreCanvas';
import { MagneticWrap } from './MagneticButton';

interface HeroSectionProps {
  mode: DevMode;
  onToggleMode: (next: DevMode) => void;
}

function formatClock(timeZone: string): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return new Date().toTimeString().slice(0, 8);
  }
}

export function HeroSection({ mode, onToggleMode }: HeroSectionProps) {
  const [clock, setClock] = useState(() => formatClock(PROFILE.timeZone));

  useEffect(() => {
    const id = window.setInterval(() => {
      setClock(formatClock(PROFILE.timeZone));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between border-b border-[#262626] bg-[#090909]"
    >
      {/* Hero technical metadata ribbon (below header to keep header 3-zone clean) */}
      <div className="border-b border-[#1E1E1E]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9D9B95] md:px-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="text-[#C6FF00]">STATUS: ONLINE</span>
            <span aria-hidden="true" className="hidden sm:inline">/</span>
            <span className="w-full sm:w-auto">MODE: {mode === 'chaos' ? 'CHAOS OVERRIDE' : 'CREATIVE DEVELOPMENT'}</span>
            <span aria-hidden="true" className="hidden sm:inline">/</span>
            <span className="hidden sm:inline">STACK: REACT / NODE / JS</span>
          </div>

          <div className="flex items-center gap-3">
            <span className="tabular-nums text-[#F5F3EE]">IST {clock}</span>
            <button
              type="button"
              onClick={() => onToggleMode(mode === 'normal' ? 'chaos' : 'normal')}
              aria-pressed={mode === 'chaos'}
              className={`inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] transition-colors whitespace-nowrap shrink-0 ${
                mode === 'chaos'
                  ? 'border-[#FF4D00] bg-[#FF4D00] text-[#090909] hover:bg-[#C6FF00] hover:border-[#C6FF00]'
                  : 'border-[#333333] bg-[#121212] text-[#F5F3EE] hover:border-[#C6FF00] hover:text-[#C6FF00]'
              }`}
            >
              <Zap size={12} aria-hidden="true" />
              {mode === 'chaos' ? 'CHAOS MODE: ON' : 'NORMAL MODE'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Asymmetric Split Hero */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-stretch gap-8 px-5 py-7 md:px-10 md:py-9 lg:grid-cols-12 lg:gap-10">
        {/* Left Dominant Typographic Column */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-[#9D9B95]"
            >
              <span className="text-[#F5F3EE]">{PROFILE.developerName}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.role}</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="chaos-headline font-display text-[clamp(3.8rem,9.5vw,8.6rem)] font-black uppercase leading-[0.86] tracking-[-0.02em] text-[#F5F3EE]"
              style={{ textWrap: 'balance' }}
            >
              NOT JUST
              <br />
              ANOTHER
              <br />
              <span className="text-[#C6FF00]">DEVELOPER.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#C8C6BE] md:text-lg"
            >
              I turn ideas into digital experiences that hit different. High-contrast frontend craft,
              dependable backend systems, and interactive code experiments engineered to stand out.
            </motion.p>
          </div>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 flex flex-wrap items-center gap-4"
          >
            <MagneticWrap>
              <a
                href="#work"
                data-cursor="VIEW"
                className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#C6FF00] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#090909] whitespace-nowrap transition-colors hover:bg-[#F5F3EE]"
              >
                Explore My Work
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </MagneticWrap>
            <MagneticWrap strength={0.14}>
              <a
                href="#contact"
                data-cursor="LET'S TALK"
                className="inline-flex min-h-[48px] items-center gap-2.5 border border-[#F5F3EE] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#F5F3EE] whitespace-nowrap transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-[#090909]"
              >
                Let&apos;s Build Something
              </a>
            </MagneticWrap>
          </motion.div>
        </div>

        {/* Right Kinetic Interactive Sculpture Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:col-span-5"
        >
          <KineticCoreCanvas mode={mode} />
        </motion.div>
      </div>

      {/* Full-Width Hero Bottom Strip (Metadata + Vertical Scroll Cue) */}
      <div className="border-t border-[#1E1E1E]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 items-center gap-4 px-5 py-4 md:grid-cols-4 md:px-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8C86]">Availability</p>
            <p className="mt-1 font-mono text-xs font-medium text-[#C6FF00]">{PROFILE.availability}</p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8C86]">Base</p>
            <p className="mt-1 font-mono text-xs text-[#F5F3EE]">{PROFILE.location}</p>
          </div>
          <div className="hidden md:block">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8C86]">Tagline</p>
            <p className="mt-1 font-mono text-xs text-[#F5F3EE]">{PROFILE.tagline}</p>
          </div>
          <div className="flex justify-end">
            <a
              href="#marquee"
              aria-label="Scroll down to featured manifesto and work"
              className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9D9B95] transition-colors hover:text-[#C6FF00]"
            >
              <span>Scroll</span>
              <span className="flex h-8 w-8 items-center justify-center border border-[#262626] transition-transform duration-200 group-hover:translate-y-1 group-hover:border-[#C6FF00]">
                <ArrowDown size={14} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
