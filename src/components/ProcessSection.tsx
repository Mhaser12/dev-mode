import { useState } from 'react';
import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/portfolioData';

export function ProcessSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const progressPct = ((activeIdx + 1) / PROCESS_STEPS.length) * 100;
  const activeStep = PROCESS_STEPS[activeIdx];

  return (
    <section id="process" className="border-b border-[#262626] bg-[#090909] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="border-b border-[#262626] pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C6FF00]">
            05. Methodology
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="chaos-headline mt-4 font-display text-[clamp(3.2rem,7vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#F5F3EE]"
          >
            HOW I BUILD.
          </motion.h2>
        </div>

        {/* Animated Horizontal Progress Track */}
        <div className="relative mt-10 hidden h-[2px] w-full bg-[#222222] md:block">
          <motion.div
            aria-hidden="true"
            className="absolute left-0 top-0 h-full bg-[#C6FF00]"
            animate={{ width: `${progressPct}%` }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* Four Interactive Steps */}
        <div className="mt-8 grid grid-cols-1 gap-px bg-[#262626] md:mt-6 md:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIdx;
            const isCompleted = idx < activeIdx;

            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-pressed={isActive}
                className={`group flex flex-col justify-between p-6 text-left transition-colors md:min-h-[210px] ${
                  isActive
                    ? 'bg-[#C6FF00] text-[#090909]'
                    : 'bg-[#121212] text-[#F5F3EE] hover:bg-[#181818]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-display text-5xl font-black leading-none tabular-nums ${
                      isActive ? 'text-[#090909]' : isCompleted ? 'text-[#C6FF00]' : 'text-[#55534E]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.12em] ${
                      isActive ? 'text-[#090909]/70' : isCompleted ? 'text-[#C6FF00]' : 'text-[#787670]'
                    }`}
                  >
                    {isActive ? 'Active' : isCompleted ? 'Done' : 'Step'}
                  </span>
                </div>

                <div className="mt-8">
                  <h3 className="font-display text-3xl font-black uppercase leading-none">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      isActive ? 'text-[#090909]/85' : 'text-[#9D9B95]'
                    }`}
                  >
                    {step.summary}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detail Strip */}
        <motion.div
          key={activeStep.number}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-6 grid grid-cols-1 gap-6 border border-[#262626] bg-[#101010] p-6 md:grid-cols-12 md:p-8"
        >
          <div className="md:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF4D00]">
              Stage {activeStep.number} — {activeStep.title}
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#E5E3DC]">
              {activeStep.focus}
            </p>
          </div>
          <div className="border-t border-[#262626] pt-4 md:col-span-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D9B95]">
              Key Outputs
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.08em] text-[#C6FF00]">
              {activeStep.outputs.join('  /  ')}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
