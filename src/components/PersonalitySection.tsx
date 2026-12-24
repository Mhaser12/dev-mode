import { useState } from 'react';
import { motion } from 'framer-motion';
import { PERSONALITY_TILES } from '../data/portfolioData';

export function PersonalitySection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="beyond" className="border-b border-[#262626] bg-[#0D0D0D] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-4 border-b border-[#262626] pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF4D00]">
              06. Identity
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="chaos-headline mt-4 font-display text-[clamp(3.2rem,7vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#F5F3EE]"
            >
              BEYOND
              <br />
              THE SCREEN.
            </motion.h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#9D9B95]">
            Click any tile to reveal the mindset behind the work. Code is only part of the system.
          </p>
        </div>

        {/* Unusual Asymmetric Collage Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:auto-rows-[220px] md:grid-cols-4">
          {PERSONALITY_TILES.map((tile) => {
            const isExpanded = expandedId === tile.id;
            const bgClass =
              tile.accent === 'lime'
                ? 'bg-[#C6FF00] text-[#090909]'
                : tile.accent === 'orange'
                  ? 'bg-[#FF4D00] text-[#090909]'
                  : 'bg-[#121212] text-[#F5F3EE]';

            return (
              <button
                key={tile.id}
                type="button"
                data-cursor="EXPLORE"
                onClick={() => setExpandedId(isExpanded ? null : tile.id)}
                aria-expanded={isExpanded}
                className={`chaos-frame group relative overflow-hidden border border-[#262626] text-left transition-transform duration-200 hover:-translate-y-0.5 ${bgClass} ${tile.spanClass} ${
                  tile.image ? 'min-h-[260px]' : 'min-h-[190px]'
                }`}
              >
                {tile.image && (
                  <>
                    <img
                      src={tile.image}
                      alt={tile.imageAlt ?? tile.title}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#090909]/92 via-[#090909]/50 to-[#090909]/15"
                    />
                  </>
                )}

                <div className="relative z-10 flex h-full flex-col justify-between p-6">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] opacity-80">
                    <span>{tile.index}</span>
                    <span>{isExpanded ? 'Close' : 'Expand'}</span>
                  </div>

                  <div>
                    <h3 className="font-display text-3xl font-black uppercase leading-[0.95] md:text-4xl">
                      {tile.title}
                    </h3>
                    <p
                      className={`mt-2 max-w-xl text-xs leading-relaxed md:text-sm ${
                        tile.accent === 'dark' ? 'text-[#D6D4CC]' : 'text-[#090909]/85'
                      }`}
                    >
                      {isExpanded ? tile.detail : tile.note}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
