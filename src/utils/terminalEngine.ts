import { PROFILE, PROJECTS, SKILLS, type DevMode } from '../data/portfolioData';

export interface TerminalEntry {
  id: string;
  kind: 'system' | 'input' | 'output' | 'error';
  text: string;
  timestamp: string;
}

export interface TerminalResult {
  entries: Omit<TerminalEntry, 'id' | 'timestamp'>[];
  clear?: boolean;
  toggleMode?: DevMode;
  toggleMatrix?: boolean;
  triggerAchievement?: string;
  scrollToSection?: string;
}

export const TERMINAL_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'contact',
  'whoami',
  'mode',
  'chaos',
  'normal',
  'matrix',
  'sudo devmode',
  'clear',
] as const;

export function executeTerminalCommand(rawInput: string, currentMode: DevMode): TerminalResult {
  const cleaned = rawInput.trim();
  if (!cleaned) {
    return { entries: [] };
  }

  const lowerFull = cleaned.toLowerCase();
  if (lowerFull === 'sudo devmode') {
    return {
      triggerAchievement: 'sudo',
      entries: [
        {
          kind: 'system',
          text: [
            '[ROOT ACCESS GRANTED — DEV//MODE 2.0]',
            'Hidden memo: Most portfolios decorate rectangles.',
            'This one ships actual interactive systems.',
            'Try "matrix" or the Konami code next.',
          ].join('\n'),
        },
      ],
    };
  }

  const [cmdRaw, ...args] = cleaned.split(/\s+/);
  const cmd = cmdRaw.toLowerCase();

  switch (cmd) {
    case 'help':
      return {
        entries: [
          {
            kind: 'output',
            text: [
              'AVAILABLE COMMANDS:',
              '  about        -> Who is behind DEV//MODE',
              '  skills       -> List full-stack arsenal by layer',
              '  projects     -> Inspect Proof of Work catalog',
              '  contact      -> Display collaboration links & email',
              '  whoami       -> Print active developer identity',
              '  mode         -> Show or switch mode (mode chaos | mode normal)',
              '  matrix       -> Toggle subtle Matrix rain background effect',
              '  sudo devmode -> Reveal hidden developer message',
              '  clear        -> Wipe terminal screen',
            ].join('\n'),
          },
        ],
      };

    case 'matrix':
      return {
        toggleMatrix: true,
        triggerAchievement: 'matrix',
        entries: [
          {
            kind: 'system',
            text: 'Matrix rain background toggled. Type "matrix" again to switch it off.',
          },
        ],
      };

    case 'about':
      return {
        entries: [
          {
            kind: 'output',
            text: [
              `${PROFILE.brand} — ${PROFILE.tagline}`,
              'Creative full-stack developer turning ideas into bold,',
              'fast, high-contrast digital products that refuse to blend in.',
              'Focus: frontend craft, backend systems, and interactive experiments.',
            ].join('\n'),
          },
        ],
      };

    case 'skills': {
      const grouped = (['Frontend', 'Backend', 'Database', 'Programming', 'Tools'] as const).map((cat) => {
        const list = SKILLS.filter((s) => s.category === cat)
          .map((s) => s.name)
          .join(', ');
        return `  ${cat.toUpperCase().padEnd(12, ' ')} : ${list}`;
      });
      return {
        entries: [
          {
            kind: 'output',
            text: ['TECH STACK ARSENAL:', ...grouped].join('\n'),
          },
        ],
      };
    }

    case 'projects': {
      const lines = PROJECTS.map(
        (p) =>
          `  [${p.number}] ${p.title} — ${p.category}${p.liveUrl ? ` (${p.liveUrl})` : ` (${p.status})`}`,
      );
      return {
        entries: [
          {
            kind: 'output',
            text: ['PROOF OF WORK:', ...lines, 'Tip: scroll to #work for full case studies.'].join('\n'),
          },
        ],
      };
    }

    case 'contact':
      return {
        entries: [
          {
            kind: 'output',
            text: [
              'GET IN TOUCH:',
              `  EMAIL    : ${PROFILE.email} (editable placeholder)`,
              `  LINKEDIN : ${PROFILE.linkedinUrl}`,
              `  GITHUB   : ${PROFILE.githubUrl}`,
              `  STATUS   : ${PROFILE.availability}`,
            ].join('\n'),
          },
        ],
      };

    case 'whoami':
      return {
        entries: [
          {
            kind: 'output',
            text: `${PROFILE.developerName.toLowerCase().replace(/\s+/g, '_')} // ${PROFILE.role} // MODE: ${currentMode.toUpperCase()}`,
          },
        ],
      };

    case 'chaos':
      return {
        toggleMode: 'chaos',
        entries: [
          {
            kind: 'system',
            text: 'CHAOS MODE ENGAGED. Typography sharpened, glitch filters armed, marquees accelerated.',
          },
        ],
      };

    case 'normal':
      return {
        toggleMode: 'normal',
        entries: [
          {
            kind: 'system',
            text: 'NORMAL MODE RESTORED. Clean editorial discipline active.',
          },
        ],
      };

    case 'mode': {
      const target = args[0]?.toLowerCase();
      if (target === 'chaos') {
        return {
          toggleMode: 'chaos',
          entries: [{ kind: 'system', text: 'Switched site visual mode -> CHAOS MODE.' }],
        };
      }
      if (target === 'normal') {
        return {
          toggleMode: 'normal',
          entries: [{ kind: 'system', text: 'Switched site visual mode -> NORMAL MODE.' }],
        };
      }
      return {
        entries: [
          {
            kind: 'output',
            text: `ACTIVE MODE: ${currentMode.toUpperCase()}\nUsage: "mode chaos" or "mode normal"`,
          },
        ],
      };
    }

    case 'clear':
      return { entries: [], clear: true };

    default:
      return {
        entries: [
          {
            kind: 'error',
            text: `Command not found: "${cmd}". Type "help" to list valid commands.`,
          },
        ],
      };
  }
}
