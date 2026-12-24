import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { PROFILE, PROJECTS, type DevMode, type ProjectItem } from './data/portfolioData';
import { ACHIEVEMENTS, type AchievementDef } from './data/devmodeV2Data';
import { advanceKonamiBuffer, unlockAchievementId } from './utils/achievements';
import type { CommandItem } from './utils/commandPalette';
import { BootScreen } from './components/BootScreen';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { PlaygroundSection } from './components/PlaygroundSection';
import { ProcessSection } from './components/ProcessSection';
import { PersonalitySection } from './components/PersonalitySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { MatrixRainCanvas } from './components/MatrixRainCanvas';
import { AchievementToast } from './components/AchievementToast';

// Lazy-load heavy interactive DEV//MODE 2.0 modules for faster first paint
const DeveloperLabSection = lazy(() =>
  import('./components/DeveloperLabSection').then((m) => ({ default: m.DeveloperLabSection })),
);
const LiveCodePlaygroundSection = lazy(() =>
  import('./components/LiveCodePlaygroundSection').then((m) => ({
    default: m.LiveCodePlaygroundSection,
  })),
);
const ArchitectureSection = lazy(() =>
  import('./components/ArchitectureSection').then((m) => ({ default: m.ArchitectureSection })),
);
const GithubSection = lazy(() =>
  import('./components/GithubSection').then((m) => ({ default: m.GithubSection })),
);

const ACHIEVEMENTS_STORAGE_KEY = 'devmode_achievements_v2';

function loadSavedAchievements(): string[] {
  try {
    const raw = localStorage.getItem(ACHIEVEMENTS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [devMode, setDevMode] = useState<DevMode>('normal');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [matrixActive, setMatrixActive] = useState(false);
  const [konamiActive, setKonamiActive] = useState(false);
  const [unlockedIds, setUnlockedIds] = useState<string[]>(() => loadSavedAchievements());
  const [toastAchievement, setToastAchievement] = useState<AchievementDef | null>(null);
  const konamiBufferRef = useRef<string[]>([]);
  const toastTimerRef = useRef<number | null>(null);

  const unlockAchievement = useCallback((id: string) => {
    setUnlockedIds((prev) => {
      const { next, newlyUnlocked } = unlockAchievementId(prev, id);
      if (newlyUnlocked) {
        try {
          localStorage.setItem(ACHIEVEMENTS_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        const def = ACHIEVEMENTS.find((a) => a.id === id);
        if (def) {
          setToastAchievement(def);
          if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
          toastTimerRef.current = window.setTimeout(() => setToastAchievement(null), 4200);
        }
      }
      return next;
    });
  }, []);

  // Sync mode attributes on root
  useEffect(() => {
    document.documentElement.dataset.devmode = devMode;
    document.body.dataset.devmode = devMode;
  }, [devMode]);

  useEffect(() => {
    document.documentElement.dataset.konami = konamiActive ? 'true' : 'false';
  }, [konamiActive]);

  // Restore direct ?project=<id> deep links and browser back navigation
  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const pid = params.get('project');
      const found = pid ? PROJECTS.find((p) => p.id === pid) ?? null : null;
      setSelectedProject(found);
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const openProject = useCallback(
    (project: ProjectItem) => {
      setSelectedProject(project);
      unlockAchievement('projects');
      const url = new URL(window.location.href);
      url.searchParams.set('project', project.id);
      window.history.pushState({ projectId: project.id }, '', url.toString());
    },
    [unlockAchievement],
  );

  const closeProject = useCallback(() => {
    setSelectedProject(null);
    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.pushState({}, '', url.toString());
  }, []);

  // Global keyboard shortcuts: CTRL/CMD+K for Command Center + Konami Sequence
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => {
          const next = !prev;
          if (next) unlockAchievement('command');
          return next;
        });
        return;
      }

      // Skip Konami sequence while typing in form controls
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const { nextBuffer, matched } = advanceKonamiBuffer(konamiBufferRef.current, event.key);
      konamiBufferRef.current = nextBuffer;
      if (matched) {
        setKonamiActive((prev) => !prev);
        unlockAchievement('konami');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [unlockAchievement]);

  const commands = useMemo<CommandItem[]>(
    () => [
      { id: 'nav-home', label: 'Go to Home', description: 'Scroll to top hero experience', group: 'Navigation', keywords: ['top', 'hero'] },
      { id: 'nav-about', label: 'Go to About', description: 'The human behind the code', group: 'Navigation', keywords: ['profile', 'bio'] },
      { id: 'nav-work', label: 'Go to Projects', description: 'Proof of Work horizontal showcase', group: 'Navigation', keywords: ['portfolio', 'case studies'] },
      { id: 'nav-skills', label: 'Go to Skills', description: 'My weapons of choice arsenal', group: 'Navigation', keywords: ['tech', 'stack'] },
      { id: 'nav-lab', label: 'Go to Developer Lab', description: 'Color, gradient, motion & responsive tools', group: 'Navigation', keywords: ['experiments', 'workshop'] },
      { id: 'nav-code', label: 'Go to Code Playground', description: 'Sandboxed HTML/CSS/JS live editor', group: 'Navigation', keywords: ['editor', 'sandbox'] },
      { id: 'nav-arch', label: 'Go to Architecture', description: 'Under The Hood interactive system diagrams', group: 'Navigation', keywords: ['diagrams', 'systems'] },
      { id: 'nav-github', label: 'Go to GitHub Feed', description: 'Live public GitHub transmission', group: 'Navigation', keywords: ['repos', 'api'] },
      { id: 'nav-contact', label: 'Go to Contact', description: 'Start a conversation or draft a brief', group: 'Navigation', keywords: ['email', 'hire'] },
      { id: 'proj-vanta', label: 'Open VANTA ATHLETICS', description: 'Project 001 — Featured gym concept case study', group: 'Projects', keywords: ['001', 'gym', 'vercel'] },
      { id: 'proj-meeting', label: 'Open Virtual Meeting Platform', description: 'Project 002 — Full-stack concept case study', group: 'Projects', keywords: ['002', 'socket', 'mysql'] },
      { id: 'proj-office', label: 'Open Office Management System', description: 'Project 003 — Configurable operations system', group: 'Projects', keywords: ['003', 'productivity'] },
      {
        id: 'act-mode',
        label: devMode === 'normal' ? 'Activate Chaos Mode' : 'Restore Normal Mode',
        description: 'Switch site typography and glitch energy',
        group: 'Interactions',
        keywords: ['chaos', 'normal', 'glitch', 'theme'],
      },
      { id: 'act-terminal', label: 'Open Terminal', description: 'Jump to interactive developer shell', group: 'Interactions', keywords: ['cli', 'shell', 'sudo'] },
      { id: 'act-quiz', label: 'Open JavaScript Quiz', description: 'Test closures, event loop & scope', group: 'Interactions', keywords: ['challenge', 'code'] },
      { id: 'act-stack', label: 'Open Stack Builder', description: 'Compose a hypothetical architecture blueprint', group: 'Interactions', keywords: ['builder', 'blueprint'] },
      { id: 'act-matrix', label: matrixActive ? 'Disable Matrix Rain' : 'Enable Matrix Rain', description: 'Toggle subtle falling matrix background', group: 'Interactions', keywords: ['easter egg', 'secret'] },
      { id: 'ext-github', label: 'Open GitHub', description: 'Visit public GitHub profile', group: 'External', keywords: ['source', 'code'] },
      { id: 'ext-linkedin', label: 'Open LinkedIn', description: 'Visit LinkedIn profile', group: 'External', keywords: ['network'] },
      { id: 'ext-email', label: 'Send an Email', description: `Compose mail to ${PROFILE.email}`, group: 'External', keywords: ['contact', 'mailto'] },
    ],
    [devMode, matrixActive],
  );

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleExecuteCommand = useCallback(
    (commandId: string) => {
      switch (commandId) {
        case 'nav-home':
          window.scrollTo({ top: 0, behavior: 'smooth' });
          break;
        case 'nav-about':
          scrollTo('about');
          break;
        case 'nav-work':
          scrollTo('work');
          break;
        case 'nav-skills':
          scrollTo('skills');
          break;
        case 'nav-lab':
          scrollTo('lab');
          unlockAchievement('lab');
          break;
        case 'nav-code':
          scrollTo('code-playground');
          break;
        case 'nav-arch':
          scrollTo('architecture');
          unlockAchievement('architecture');
          break;
        case 'nav-github':
          scrollTo('github');
          unlockAchievement('github');
          break;
        case 'nav-contact':
          scrollTo('contact');
          break;
        case 'proj-vanta':
          openProject(PROJECTS[0]);
          break;
        case 'proj-meeting':
          openProject(PROJECTS[1]);
          break;
        case 'proj-office':
          openProject(PROJECTS[2]);
          break;
        case 'act-mode':
          setDevMode((prev) => (prev === 'normal' ? 'chaos' : 'normal'));
          break;
        case 'act-terminal':
        case 'act-quiz':
        case 'act-stack':
          scrollTo('playground');
          break;
        case 'act-matrix':
          setMatrixActive((prev) => !prev);
          unlockAchievement('matrix');
          break;
        case 'ext-github':
          window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
          break;
        case 'ext-linkedin':
          window.open(PROFILE.linkedinUrl, '_blank', 'noopener,noreferrer');
          break;
        case 'ext-email':
          window.location.href = `mailto:${PROFILE.email}`;
          break;
        default:
          break;
      }
    },
    [openProject, unlockAchievement],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        data-devmode={devMode}
        className="relative min-h-screen bg-[#090909] text-[#F5F3EE] overflow-x-clip"
      >
        <MatrixRainCanvas active={matrixActive} />
        <div className="grain-overlay" aria-hidden="true" />
        <div className="chaos-scanline" aria-hidden="true" />

        <BootScreen />
        <CustomCursor mode={devMode} />

        <Navbar
          onOpenCommand={() => {
            setCommandOpen(true);
            unlockAchievement('command');
          }}
          onLogoDoubleClick={() => unlockAchievement('logo')}
        />

        <main className="relative z-10">
          <HeroSection mode={devMode} onToggleMode={setDevMode} />
          <MarqueeSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection onSelectProject={openProject} />
          <PlaygroundSection
            mode={devMode}
            onToggleMode={setDevMode}
            onToggleMatrix={() => setMatrixActive((prev) => !prev)}
            onAchievement={unlockAchievement}
          />
          <Suspense
            fallback={
              <div className="border-b border-[#262626] bg-[#090909] py-20 text-center font-mono text-xs uppercase tracking-[0.14em] text-[#929292]">
                Loading Interactive Workshop...
              </div>
            }
          >
            <DeveloperLabSection onInteract={() => unlockAchievement('lab')} />
            <LiveCodePlaygroundSection />
            <ArchitectureSection onInteract={() => unlockAchievement('architecture')} />
            <GithubSection onInteract={() => unlockAchievement('github')} />
          </Suspense>
          <ProcessSection />
          <PersonalitySection />
          <ContactSection />
        </main>

        <Footer />

        <CaseStudyModal
          project={selectedProject}
          onClose={closeProject}
          onSelectProject={openProject}
        />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          commands={commands}
          onExecute={handleExecuteCommand}
        />

        <AchievementToast
          achievement={toastAchievement}
          unlockedCount={unlockedIds.length}
          totalCount={ACHIEVEMENTS.length}
          onDismiss={() => setToastAchievement(null)}
        />
      </div>
    </MotionConfig>
  );
}
