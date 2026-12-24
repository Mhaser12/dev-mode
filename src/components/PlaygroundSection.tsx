import { motion } from 'framer-motion';
import { Flame, ShieldCheck } from 'lucide-react';
import type { DevMode } from '../data/portfolioData';
import { TerminalSimulator } from './TerminalSimulator';
import { CodeChallengeWidget } from './CodeChallenge';
import { StackBuilder } from './StackBuilder';

interface PlaygroundSectionProps {
  mode: DevMode;
  onToggleMode: (next: DevMode) => void;
  onToggleMatrix?: () => void;
  onAchievement?: (id: string) => void;
}

export function PlaygroundSection({
  mode,
  onToggleMode,
  onToggleMatrix,
  onAchievement,
}: PlaygroundSectionProps) {
  return (
    <section
      id="playground"
      className="chaos-surface-accent border-b border-[#262626] bg-[#0D0D0D] py-20 transition-colors duration-300 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header + DEV MODE Switch */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#262626] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF4D00]">
              04. Interactive Lab
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="chaos-headline mt-4 font-display text-[clamp(3.2rem,7.2vw,6.4rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#F5F3EE]"
            >
              PLAY WITH
              <br />
              THE CODE.
            </motion.h2>
          </div>

          {/* Dedicated DEV MODE Segmented Control */}
          <div className="flex flex-col items-start gap-2 lg:items-end">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D9B95]">
              Site Visual Switch
            </span>
            <div
              role="group"
              aria-label="Toggle between Normal Mode and Chaos Mode"
              className="inline-flex border border-[#262626] bg-[#090909] p-1"
            >
              <button
                type="button"
                aria-pressed={mode === 'normal'}
                onClick={() => onToggleMode('normal')}
                className={`inline-flex min-h-[40px] items-center gap-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
                  mode === 'normal'
                    ? 'bg-[#C6FF00] text-[#090909]'
                    : 'text-[#9D9B95] hover:text-[#F5F3EE]'
                }`}
              >
                <ShieldCheck size={14} aria-hidden="true" />
                Normal Mode
              </button>
              <button
                type="button"
                aria-pressed={mode === 'chaos'}
                onClick={() => onToggleMode('chaos')}
                className={`inline-flex min-h-[40px] items-center gap-2 px-4 py-2 font-mono text-xs font-bold uppercase tracking-[0.1em] transition-colors ${
                  mode === 'chaos'
                    ? 'bg-[#FF4D00] text-[#090909]'
                    : 'text-[#9D9B95] hover:text-[#F5F3EE]'
                }`}
              >
                <Flame size={14} aria-hidden="true" />
                Chaos Mode
              </button>
            </div>
          </div>
        </div>

        {/* Row 1: Terminal Simulator + Mini Code Challenge */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <TerminalSimulator
              mode={mode}
              onToggleMode={onToggleMode}
              onToggleMatrix={onToggleMatrix}
              onAchievement={onAchievement}
            />
          </div>
          <div className="lg:col-span-5">
            <CodeChallengeWidget />
          </div>
        </div>

        {/* Row 2: Full-width Interactive Stack Builder */}
        <div className="mt-6">
          <StackBuilder />
        </div>
      </div>
    </section>
  );
}
