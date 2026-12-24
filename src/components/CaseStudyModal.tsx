import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Maximize2,
  X,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';
import { DEEP_CASE_STUDIES } from '../data/devmodeV2Data';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

type CaseTab = 'overview' | 'architecture' | 'build' | 'gallery';

export function CaseStudyModal({ project, onClose, onSelectProject }: CaseStudyModalProps) {
  const [activeTab, setActiveTab] = useState<CaseTab>('overview');
  const [stackCopied, setStackCopied] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<{ src: string; alt: string; caption: string } | null>(null);

  useEffect(() => {
    setActiveTab('overview');
    setLightboxSrc(null);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (lightboxSrc) {
          setLightboxSrc(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, lightboxSrc]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length] : null;
  const nextProject = currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;
  const deep = project ? DEEP_CASE_STUDIES[project.id] : undefined;

  const handleCopyStack = async () => {
    if (!project) return;
    try {
      await navigator.clipboard.writeText(project.technologies.join(', '));
      setStackCopied(true);
      window.setTimeout(() => setStackCopied(false), 1800);
    } catch {
      setStackCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#090909]/92 p-3 backdrop-blur-sm md:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[94vh] w-full max-w-5xl overflow-y-auto border border-[#262626] bg-[#101010]"
          >
            {/* Top Modal Bar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#262626] bg-[#101010]/95 px-5 py-3.5 backdrop-blur-sm md:px-8">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-[#9D9B95]">
                <span className="text-[#C6FF00]">PROJECT {project.number}</span>
                <span aria-hidden="true">/</span>
                <span>{project.category}</span>
                {deep?.featured && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#FF4D00]">Featured Case Study</span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#262626] text-[#F5F3EE] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            {/* Cover Image */}
            <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-[#262626] bg-[#090909]">
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101010] via-[#101010]/25 to-transparent"
              />
              <div className="absolute bottom-5 left-6 right-6 md:bottom-7 md:left-8">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#FF4D00]">
                  {project.status}
                </p>
                <h2
                  id="case-study-title"
                  className="mt-1 font-display text-4xl font-black uppercase leading-[0.9] text-[#F5F3EE] md:text-6xl"
                >
                  {project.title}
                </h2>
              </div>
            </div>

            {/* Deep Case Study Section Tabs */}
            <div
              role="tablist"
              aria-label="Case study sections"
              className="flex flex-wrap border-b border-[#262626] bg-[#0D0D0D] px-4 md:px-8"
            >
              {(
                [
                  { id: 'overview', label: '01. Overview' },
                  { id: 'architecture', label: '02. Architecture' },
                  { id: 'build', label: '03. Build & Lessons' },
                  { id: 'gallery', label: '04. Gallery' },
                ] as { id: CaseTab; label: string }[]
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`border-b-2 px-4 py-3.5 font-mono text-[11px] uppercase tracking-[0.1em] whitespace-nowrap transition-colors ${
                      active
                        ? 'border-[#C6FF00] text-[#C6FF00]'
                        : 'border-transparent text-[#929292] hover:text-[#F5F3EE]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="p-6 md:p-8">
              {deep?.configurableNotice && (
                <p className="mb-6 border border-[#262626] bg-[#0B0B0B] px-4 py-3 font-mono text-[11px] text-[#9D9B95]">
                  Note: {deep.configurableNotice}
                </p>
              )}

              {activeTab === 'overview' && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                  <div className="space-y-6 md:col-span-7">
                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#929292]">
                        Project Overview
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#E5E3DC] md:text-[15px]">
                        {deep?.overview ?? project.summary}
                      </p>
                    </div>

                    {deep && (
                      <>
                        <div>
                          <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#929292]">
                            Problem Statement
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#C8C6BE]">
                            {deep.problemStatement}
                          </p>
                        </div>

                        <div>
                          <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#929292]">
                            Project Objectives
                          </h3>
                          <ul className="mt-3 space-y-2.5">
                            {deep.objectives.map((obj) => (
                              <li key={obj} className="flex items-start gap-2.5 text-sm text-[#D6D4CC]">
                                <span className="mt-1 font-mono text-xs text-[#FF4D00]" aria-hidden="true">
                                  &rarr;
                                </span>
                                <span>{obj}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </>
                    )}

                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6FF00]">
                        Implemented Features
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {(deep?.implementedFeatures ?? project.features).map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm text-[#E5E3DC]">
                            <Check size={14} className="mt-0.5 shrink-0 text-[#C6FF00]" aria-hidden="true" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {deep?.plannedFeatures && deep.plannedFeatures.length > 0 && (
                      <div>
                        <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#929292]">
                          Planned / Pending Verification
                        </h3>
                        <ul className="mt-3 space-y-2">
                          {deep.plannedFeatures.map((plan) => (
                            <li key={plan} className="font-mono text-xs text-[#9D9B95]">
                              &middot; {plan}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Right Sidebar */}
                  <div className="flex flex-col justify-between gap-6 border-t border-[#262626] pt-6 md:col-span-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#929292]">
                          Technology Stack
                        </h3>
                        <button
                          type="button"
                          onClick={handleCopyStack}
                          className="inline-flex items-center gap-1 border border-[#262626] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#C8C6BE] hover:border-[#C6FF00] hover:text-[#C6FF00]"
                        >
                          {stackCopied ? <Check size={11} aria-hidden="true" /> : <Copy size={11} aria-hidden="true" />}
                          {stackCopied ? 'Copied' : 'Copy Stack'}
                        </button>
                      </div>
                      <div className="mt-3 flex flex-col gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="border-b border-[#1E1E1E] pb-2 font-mono text-xs uppercase tracking-[0.08em] text-[#F5F3EE]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#C6FF00] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#090909] transition-colors hover:bg-[#F5F3EE]"
                        >
                          Visit Live Website
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#262626] px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-[#F5F3EE] transition-colors hover:border-[#FF4D00] hover:text-[#FF4D00]"
                        >
                          <Github size={14} aria-hidden="true" />
                          Open GitHub (Configurable)
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'architecture' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#929292]">
                      System Flow Overview
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#C8C6BE]">
                      {deep?.architectureSummary ?? project.approach}
                    </p>
                  </div>

                  {/* Interactive Flow Steps */}
                  <div className="flex flex-wrap items-center gap-3 border border-[#262626] bg-[#0B0B0B] p-5">
                    {(deep?.architectureSteps ?? project.technologies).map((step, idx, arr) => (
                      <div key={step} className="flex items-center gap-3">
                        <div className="border border-[#262626] bg-[#141414] px-4 py-3">
                          <span className="block font-mono text-[10px] text-[#C6FF00] tabular-nums">
                            0{idx + 1}
                          </span>
                          <span className="font-mono text-xs font-bold uppercase text-[#F5F3EE]">
                            {step}
                          </span>
                        </div>
                        {idx < arr.length - 1 && (
                          <ArrowRight size={14} className="text-[#FF4D00]" aria-hidden="true" />
                        )}
                      </div>
                    ))}
                  </div>

                  {deep?.databaseNotes && (
                    <div className="border border-[#262626] bg-[#141414] p-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF4D00]">
                        Database Design Notes
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#D6D4CC]">
                        {deep.databaseNotes}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'build' && deep && (
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#FF4D00]">
                      Development Challenges
                    </h3>
                    <ul className="mt-3 space-y-3">
                      {deep.challenges.map((ch) => (
                        <li key={ch} className="border-b border-[#1E1E1E] pb-3 text-sm leading-relaxed text-[#D6D4CC]">
                          {ch}
                        </li>
                      ))}
                    </ul>

                    <h3 className="mt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-[#929292]">
                      Implementation Details
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {deep.implementationNotes.map((note) => (
                        <li key={note} className="text-sm leading-relaxed text-[#C8C6BE]">
                          &middot; {note}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#C6FF00]">
                      Lessons Learned
                    </h3>
                    <ul className="mt-3 space-y-3">
                      {deep.lessonsLearned.map((lesson) => (
                        <li key={lesson} className="border border-[#262626] bg-[#0B0B0B] p-4 text-sm leading-relaxed text-[#E5E3DC]">
                          {lesson}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'gallery' && (
                <div>
                  <p className="mb-4 font-mono text-xs uppercase tracking-[0.1em] text-[#929292]">
                    Click any visual frame to inspect fullscreen in lightbox
                  </p>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {(deep?.gallery ?? [{ src: project.image, alt: project.imageAlt, caption: project.title }]).map(
                      (item) => (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setLightboxSrc(item)}
                          className="group overflow-hidden border border-[#262626] bg-[#0B0B0B] text-left transition-colors hover:border-[#C6FF00]"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden">
                            <img
                              src={item.src}
                              alt={item.alt}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <span className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center bg-[#090909]/85 text-[#C6FF00]">
                              <Maximize2 size={14} aria-hidden="true" />
                            </span>
                          </div>
                          <p className="p-3 font-mono text-[11px] text-[#C8C6BE]">{item.caption}</p>
                        </button>
                      ),
                    )}
                  </div>
                </div>
              )}

              {/* Project Switcher Footer */}
              <div className="mt-10 flex items-center justify-between border-t border-[#262626] pt-5">
                {prevProject ? (
                  <button
                    type="button"
                    onClick={() => onSelectProject(prevProject)}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#9D9B95] transition-colors hover:text-[#C6FF00]"
                  >
                    <ArrowLeft size={14} aria-hidden="true" />
                    <span className="hidden sm:inline">{prevProject.number} {prevProject.title}</span>
                    <span className="sm:hidden">Prev</span>
                  </button>
                ) : (
                  <span />
                )}

                {nextProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(nextProject)}
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-[#9D9B95] transition-colors hover:text-[#C6FF00]"
                  >
                    <span className="hidden sm:inline">{nextProject.number} {nextProject.title}</span>
                    <span className="sm:hidden">Next</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>

          {/* Screenshot Lightbox */}
          {lightboxSrc && (
            <div
              role="dialog"
              aria-modal="true"
              aria-label="Fullscreen screenshot viewer"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxSrc(null);
              }}
              className="fixed inset-0 z-[95] flex items-center justify-center bg-[#090909]/96 p-4 md:p-10"
            >
              <button
                type="button"
                aria-label="Close fullscreen image"
                onClick={() => setLightboxSrc(null)}
                className="fixed right-5 top-5 flex h-11 w-11 items-center justify-center border border-[#C6FF00] bg-[#090909] text-[#C6FF00]"
              >
                <X size={18} aria-hidden="true" />
              </button>
              <figure className="max-h-[90vh] max-w-5xl" onClick={(e) => e.stopPropagation()}>
                <img
                  src={lightboxSrc.src}
                  alt={lightboxSrc.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[80vh] w-auto border border-[#262626] object-contain"
                />
                <figcaption className="mt-3 text-center font-mono text-xs text-[#C8C6BE]">
                  {lightboxSrc.caption}
                </figcaption>
              </figure>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
