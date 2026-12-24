import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ABOUT_STATUS_ROWS, PROJECTS, SKILLS } from '../data/portfolioData';

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    const duration = 700;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    setValue(0);
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

export function AboutSection() {
  const [activeStatusKey, setActiveStatusKey] = useState(ABOUT_STATUS_ROWS[0].key);
  const activeStatus =
    ABOUT_STATUS_ROWS.find((row) => row.key === activeStatusKey) ?? ABOUT_STATUS_ROWS[0];

  return (
    <section id="about" className="border-b border-[#262626] bg-[#090909] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Headline & Narrative */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C6FF00]">
              01. Profile
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="chaos-headline mt-4 font-display text-[clamp(3.2rem,7.2vw,6.4rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#F5F3EE]"
              style={{ textWrap: 'balance' }}
            >
              THE HUMAN
              <br />
              BEHIND THE CODE.
            </motion.h2>

            <div className="mt-8 grid grid-cols-1 gap-6 text-[15px] leading-[1.7] text-[#C8C6BE] sm:grid-cols-2">
              <p>
                I build web experiences that refuse to look like recycled templates. I care equally
                about how a product feels on the first scroll and how cleanly its backend logic
                holds together underneath.
              </p>
              <p>
                My approach is direct: strip out bloat, establish sharp visual hierarchy, write
                modular code, and experiment aggressively until the interface actually has a pulse.
              </p>
              <p>
                Right now, I enjoy building responsive concept sites, real-time web apps, and
                workflow tools — bridging brutalist editorial design with practical engineering.
              </p>
              <p>
                I am actively deepening full-stack architecture across Node.js, Express, relational
                databases, and real-time interaction patterns while sharpening frontend motion craft.
              </p>
            </div>
          </div>

          {/* Interactive Status Panel */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="chaos-frame border border-[#262626] bg-[#121212]">
              <div className="flex items-center justify-between border-b border-[#262626] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9D9B95]">
                <span>Developer Status Panel</span>
                <span className="text-[#C6FF00]">Select row</span>
              </div>

              <div role="tablist" aria-label="Developer status entries" className="divide-y divide-[#262626]">
                {ABOUT_STATUS_ROWS.map((row) => {
                  const selected = row.key === activeStatusKey;
                  return (
                    <button
                      key={row.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveStatusKey(row.key)}
                      className={`w-full px-5 py-5 text-left transition-colors ${
                        selected ? 'bg-[#1A1A1A]' : 'hover:bg-[#161616]'
                      }`}
                    >
                      <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#9D9B95]">
                        {row.label}
                      </span>
                      <span
                        className={`mt-1 block font-display text-2xl font-extrabold uppercase tracking-[0.02em] ${
                          selected ? 'text-[#C6FF00]' : 'text-[#F5F3EE]'
                        }`}
                      >
                        {row.value}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-[#262626] bg-[#0D0D0D] px-5 py-4 text-sm leading-relaxed text-[#C8C6BE]">
                {activeStatus.detail}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Animated Counters (strictly honest values!) */}
        <div className="mt-16 grid grid-cols-1 border-t border-[#262626] pt-10 sm:grid-cols-3 sm:divide-x sm:divide-[#262626]">
          <div className="py-4 sm:pr-8">
            <p className="font-display text-6xl font-black leading-none text-[#F5F3EE] md:text-7xl">
              <AnimatedCounter target={SKILLS.length} />
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-[#9D9B95]">
              Technologies Explored
            </p>
            <p className="mt-1 text-xs text-[#787670]">
              Across frontend, backend, databases, languages, and tools listed below.
            </p>
          </div>

          <div className="border-t border-[#262626] py-4 sm:border-t-0 sm:px-8">
            <p className="font-display text-6xl font-black leading-none text-[#C6FF00] md:text-7xl">
              <AnimatedCounter target={PROJECTS.length} />
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-[#9D9B95]">
              Featured Projects
            </p>
            <p className="mt-1 text-xs text-[#787670]">
              Live concept &amp; full-stack builds showcased in Proof of Work.
            </p>
          </div>

          <div className="border-t border-[#262626] py-4 sm:border-t-0 sm:pl-8">
            <p className="font-display text-6xl font-black leading-none text-[#FF4D00] md:text-7xl">
              <AnimatedCounter target={404} suffix="+" />
            </p>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.12em] text-[#9D9B95]">
              Coffee Consumed*
            </p>
            <p className="mt-1 text-xs text-[#787670]">
              *Fun fictional counter — caffeine logs not actually tracked in production.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
