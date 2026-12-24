import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  SKILLS,
  SKILL_CATEGORIES,
  type SkillCategory,
  type SkillItem,
} from '../data/portfolioData';

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('All');
  const [selectedSkillId, setSelectedSkillId] = useState<string>('react');
  const [hoveredSkill, setHoveredSkill] = useState<SkillItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

  const selectedSkill =
    SKILLS.find((skill) => skill.id === selectedSkillId) ?? filtered[0] ?? SKILLS[0];
  const inspectedSkill = hoveredSkill ?? selectedSkill;

  return (
    <section id="skills" className="border-b border-[#262626] bg-[#0D0D0D] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#262626] pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#FF4D00]">
              02. Technical Arsenal
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="chaos-headline mt-4 font-display text-[clamp(3.2rem,7vw,6.2rem)] font-black uppercase leading-[0.88] tracking-[-0.02em] text-[#F5F3EE]"
              style={{ textWrap: 'balance' }}
            >
              MY WEAPONS
              <br />
              OF CHOICE.
            </motion.h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap gap-2"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[40px] border px-4 py-2 font-mono text-xs uppercase tracking-[0.1em] whitespace-nowrap transition-colors ${
                    isActive
                      ? 'border-[#C6FF00] bg-[#C6FF00] font-bold text-[#090909]'
                      : 'border-[#262626] bg-[#121212] text-[#C8C6BE] hover:border-[#F5F3EE] hover:text-[#F5F3EE]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Arsenal Grid + Live Inspector */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Skill Matrix */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 gap-px bg-[#262626] sm:grid-cols-3 md:grid-cols-4">
              {filtered.map((skill, idx) => {
                const isSelected = skill.id === selectedSkillId;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    onMouseEnter={() => setHoveredSkill(skill)}
                    onMouseLeave={() => setHoveredSkill(null)}
                    onFocus={() => setHoveredSkill(skill)}
                    onBlur={() => setHoveredSkill(null)}
                    onClick={() => setSelectedSkillId(skill.id)}
                    aria-pressed={isSelected}
                    className={`group flex min-h-[112px] flex-col justify-between p-4 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#C6FF00] text-[#090909]'
                        : 'bg-[#121212] text-[#F5F3EE] hover:bg-[#191919]'
                    }`}
                  >
                    <div className="flex w-full items-start justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.12em] tabular-nums ${
                          isSelected ? 'text-[#090909]/70' : 'text-[#8E8C86]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.1em] ${
                          isSelected ? 'text-[#090909]/80' : 'text-[#8E8C86] group-hover:text-[#C6FF00]'
                        }`}
                      >
                        {skill.category}
                      </span>
                    </div>

                    <div className="mt-4 flex items-end justify-between gap-1">
                      <span className="font-display text-2xl font-black uppercase leading-none tracking-[0.01em] md:text-[1.7rem]">
                        {skill.name}
                      </span>
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className={`shrink-0 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                          isSelected ? 'text-[#090909]' : 'text-[#555]'
                        }`}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sticky Inspector Panel */}
          <aside
            aria-label="Selected technology details"
            className="chaos-frame flex flex-col justify-between border border-[#262626] bg-[#121212] p-6 lg:col-span-4 lg:sticky lg:top-24 lg:self-start"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#262626] pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#9D9B95]">
                <span>Selected Tech</span>
                <span className="text-[#FF4D00]">{inspectedSkill.category}</span>
              </div>

              <h3 className="mt-5 font-display text-5xl font-black uppercase leading-none text-[#F5F3EE]">
                {inspectedSkill.name}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#C8C6BE]">
                {inspectedSkill.shortDesc}
              </p>

              <p className="mt-4 border-t border-[#222222] pt-4 text-xs leading-relaxed text-[#9D9B95]">
                {inspectedSkill.practiceNote}
              </p>
            </div>

            <div className="mt-8 border-t border-[#262626] pt-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E8C86]">
                Where It&apos;s Used
              </p>
              <ul className="mt-3 space-y-2">
                {inspectedSkill.usedIn.map((entry) => (
                  <li
                    key={entry}
                    className="font-mono text-xs uppercase tracking-[0.06em] text-[#C6FF00]"
                  >
                    {entry}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
