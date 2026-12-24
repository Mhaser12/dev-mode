import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

function ProjectImage({ project }: { project: ProjectItem }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[16/10] w-full flex-col items-center justify-center bg-gradient-to-br from-[#191919] via-[#121212] to-[#090909] p-6 text-center">
        <Layers size={28} className="mb-3 text-[#C6FF00]" aria-hidden="true" />
        <p className="font-display text-3xl font-black uppercase text-[#F5F3EE]">{project.title}</p>
        <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-[#9D9B95]">
          {project.category}
        </p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121212]">
      <img
        src={project.image}
        alt={project.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090909]/85 via-[#090909]/20 to-transparent"
      />
      <span
        className={`pointer-events-none absolute left-5 top-5 font-display text-6xl font-black leading-none tracking-[-0.03em] md:text-7xl ${
          project.accent === 'lime'
            ? 'text-[#C6FF00]'
            : project.accent === 'orange'
              ? 'text-[#FF4D00]'
              : 'text-[#F5F3EE]'
        }`}
      >
        {project.number}
      </span>
    </div>
  );
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(PROJECTS.length - 1, nextIdx));
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="work" className="border-b border-[#262626] bg-[#090909] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        {/* Header + Horizontal Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#262626] pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#C6FF00]">
              03. Selected Builds
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="chaos-headline mt-4 font-display text-[clamp(3.4rem,8vw,7rem)] font-black uppercase leading-[0.86] tracking-[-0.02em] text-[#F5F3EE]"
            >
              PROOF OF WORK.
            </motion.h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="mr-2 font-mono text-xs uppercase tracking-[0.12em] text-[#9D9B95] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              aria-label="Scroll to previous project"
              onClick={() => scrollToCard(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="flex h-11 w-11 items-center justify-center border border-[#262626] text-[#F5F3EE] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00] disabled:opacity-35 disabled:hover:border-[#262626] disabled:hover:text-[#F5F3EE]"
            >
              <ArrowLeft size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Scroll to next project"
              onClick={() => scrollToCard(activeIndex + 1)}
              disabled={activeIndex === PROJECTS.length - 1}
              className="flex h-11 w-11 items-center justify-center border border-[#262626] text-[#F5F3EE] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00] disabled:opacity-35 disabled:hover:border-[#262626] disabled:hover:text-[#F5F3EE]"
            >
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Horizontal Editorial Project Track */}
        <div
          ref={trackRef}
          onScroll={(e) => {
            const el = e.currentTarget;
            const width = el.clientWidth || 1;
            const roughIdx = Math.round(el.scrollLeft / Math.min(width * 0.72, 760));
            const clamped = Math.max(0, Math.min(PROJECTS.length - 1, roughIdx));
            if (clamped !== activeIndex) setActiveIndex(clamped);
          }}
          className="project-track mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-6 lg:gap-8"
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              data-cursor="VIEW"
              className="chaos-frame group flex w-[88vw] max-w-[740px] shrink-0 snap-start flex-col border border-[#262626] bg-[#121212] transition-colors duration-200 hover:border-[#C6FF00] sm:w-[78vw] lg:w-[680px]"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                aria-label={`Open case study for ${project.title}`}
                className="block w-full text-left focus-visible:outline-offset-[-2px]"
              >
                <ProjectImage project={project} />
              </button>

              <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#9D9B95]">
                    <span
                      className={
                        project.accent === 'lime'
                          ? 'text-[#C6FF00]'
                          : project.accent === 'orange'
                            ? 'text-[#FF4D00]'
                            : 'text-[#F5F3EE]'
                      }
                    >
                      {project.status}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.category}</span>
                  </div>

                  <h3 className="mt-3 font-display text-4xl font-black uppercase leading-[0.94] text-[#F5F3EE] md:text-5xl">
                    {project.title}
                  </h3>

                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#C8C6BE] md:text-[15px]">
                    {project.summary}
                  </p>

                  {/* Unboxed technology metadata with typographic separators */}
                  <p className="mt-5 font-mono text-xs uppercase tracking-[0.06em] text-[#9D9B95]">
                    {project.technologies.join('  /  ')}
                  </p>
                </div>

                {/* Action Row */}
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#262626] pt-6">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[42px] items-center gap-2 bg-[#C6FF00] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#090909] whitespace-nowrap transition-colors hover:bg-[#F5F3EE]"
                  >
                    View Case Study
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="OPEN"
                      className="inline-flex min-h-[42px] items-center gap-2 border border-[#F5F3EE] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.1em] text-[#F5F3EE] whitespace-nowrap transition-colors hover:border-[#FF4D00] hover:bg-[#FF4D00] hover:text-[#090909]"
                    >
                      Live Project
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="OPEN"
                      aria-label={`Open GitHub link for ${project.title}`}
                      className="inline-flex min-h-[42px] items-center gap-2 border border-[#262626] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.1em] text-[#C8C6BE] whitespace-nowrap transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                    >
                      <Github size={14} aria-hidden="true" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
