export type DevMode = 'normal' | 'chaos';

export interface ProfileConfig {
  brand: string;
  tagline: string;
  developerName: string;
  role: string;
  location: string;
  timeZone: string;
  availability: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  githubConfiguredNote: string;
}

export const PROFILE: ProfileConfig = {
  brand: 'DEV//MODE',
  tagline: 'BUILT DIFFERENT. CODED DIFFERENT.',
  developerName: 'Mhaser Ansari',
  role: 'Creative Full-Stack Web Developer',
  location: 'India · Remote Worldwide',
  timeZone: 'Asia/Kolkata',
  availability: 'OPEN FOR COLLABORATION',
  email: 'hello@devmode.studio',
  linkedinUrl: 'https://www.linkedin.com',
  githubUrl: 'https://github.com',
  githubConfiguredNote: 'Update URLs in src/data/portfolioData.ts',
};

export type SkillCategory = 'All' | 'Frontend' | 'Backend' | 'Database' | 'Programming' | 'Tools';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  shortDesc: string;
  usedIn: string[];
  practiceNote: string;
}

export const SKILLS: SkillItem[] = [
  {
    id: 'html5',
    name: 'HTML5',
    category: 'Frontend',
    shortDesc: 'Semantic structure, accessible landmarks, forms, and media markup built for clarity and SEO.',
    usedIn: ['PROJECT 001 — VANTA ATHLETICS', 'PROJECT 002 — VIRTUAL MEETING PLATFORM'],
    practiceNote: 'Foundation for every interface, focusing on clean document outlines and native accessibility.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'Frontend',
    shortDesc: 'Responsive grid/flex architectures, sharp editorial typography, transitions, and keyframe motion.',
    usedIn: ['PROJECT 001 — VANTA ATHLETICS', 'DEV//MODE PORTFOLIO'],
    practiceNote: 'Used to craft brutalist layouts, dark-mode contrast systems, and compositor-only animations.',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Frontend',
    shortDesc: 'Core language powering DOM interactivity, async workflows, state logic, and API integrations.',
    usedIn: ['PROJECT 001 — VANTA ATHLETICS', 'PROJECT 002 — VIRTUAL MEETING PLATFORM'],
    practiceNote: 'Primary engine for both interactive UI behavior and server-side runtime logic.',
  },
  {
    id: 'react',
    name: 'React.js',
    category: 'Frontend',
    shortDesc: 'Component-driven UI engineering with hooks, modular state flows, and fast client rendering.',
    usedIn: ['PROJECT 002 — VIRTUAL MEETING PLATFORM', 'DEV//MODE PORTFOLIO'],
    practiceNote: 'Preferred tool for scalable interactive apps, modals, filters, and stateful playgrounds.',
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    category: 'Frontend',
    shortDesc: 'Rapid responsive grid layouts and utility scaffolding when shipping structured prototypes fast.',
    usedIn: ['UI PROTOTYPING & CONCEPT LAYOUTS'],
    practiceNote: 'Explored for accelerating layout grids before customizing typography and component styles.',
  },
  {
    id: 'jquery',
    name: 'jQuery',
    category: 'Frontend',
    shortDesc: 'Lightweight DOM selection, event wiring, and legacy frontend script comprehension.',
    usedIn: ['CORE WEB FUNDAMENTALS & LEGACY PRACTICE'],
    practiceNote: 'Useful for maintaining classic multi-page templates and understanding DOM abstractions.',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'Backend',
    shortDesc: 'Event-driven JavaScript runtime for powering backend servers, sockets, and tooling scripts.',
    usedIn: ['PROJECT 002 — VIRTUAL MEETING PLATFORM'],
    practiceNote: 'Used to unify frontend and backend development under one language.',
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'Backend',
    shortDesc: 'Minimal HTTP routing, middleware composition, validation pipelines, and API endpoints.',
    usedIn: ['PROJECT 002 — VIRTUAL MEETING PLATFORM'],
    practiceNote: 'Handles structured route definitions and server-side request processing.',
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'Backend',
    shortDesc: 'Structured HTTP resource modeling, JSON payloads, status handling, and client-server contracts.',
    usedIn: ['PROJECT 002 — VIRTUAL MEETING PLATFORM', 'PROJECT 003 — OFFICE MANAGEMENT SYSTEM'],
    practiceNote: 'Connects clean user interfaces with persistent backend data flows.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'Database',
    shortDesc: 'Relational tables, structured queries, foreign-key relationships, and dependable persistence.',
    usedIn: ['PROJECT 002 — VIRTUAL MEETING PLATFORM'],
    practiceNote: 'Chosen when structured relational models and predictable joins matter most.',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Database',
    shortDesc: 'Document-oriented NoSQL storage for flexible JSON-like schemas and rapid iteration.',
    usedIn: ['FULL-STACK LEARNING & PRACTICE'],
    practiceNote: 'Explored alongside Express and Node for document-driven web application concepts.',
  },
  {
    id: 'firebase',
    name: 'Firebase',
    category: 'Database',
    shortDesc: 'Cloud-hosted auth and real-time document storage for rapid full-stack prototypes.',
    usedIn: ['PROTOTYPING & CLOUD EXPERIMENTS'],
    practiceNote: 'Valued for spinning up real-time sync and authentication flows quickly.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    shortDesc: 'Clean scripting, algorithmic problem solving, automation helpers, and core CS fundamentals.',
    usedIn: ['PROBLEM-SOLVING & SCRIPTING PRACTICE'],
    practiceNote: 'Go-to language for breaking down logic cleanly and experimenting with data tasks.',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Programming',
    shortDesc: 'Object-oriented programming discipline, static typing, and structured software architecture.',
    usedIn: ['CORE PROGRAMMING & OOP FOUNDATIONS'],
    practiceNote: 'Strengthened understanding of classes, interfaces, and strict type thinking.',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    shortDesc: 'Version history, feature branching, clean commit discipline, and rollback safety.',
    usedIn: ['ALL PROJECTS'],
    practiceNote: 'Used daily to track experiments and keep codebases reversible.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    shortDesc: 'Remote repository hosting, pull-request workflows, documentation, and project publishing.',
    usedIn: ['ALL PROJECTS'],
    practiceNote: 'Central home for open source builds, READMEs, and deployment integrations.',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'Tools',
    shortDesc: 'Primary editing environment tuned for fast navigation, formatting, and debugging.',
    usedIn: ['DAILY WORKFLOW'],
    practiceNote: 'Configured with strict TypeScript checking, linting, and terminal splits.',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Tools',
    shortDesc: 'Rapid visual mockups, typographic poster explorations, and social/brand asset prep.',
    usedIn: ['CONCEPT BRANDING & VISUAL DIRECTION'],
    practiceNote: 'Helps test visual hierarchy and palette energy before translating to code.',
  },
  {
    id: 'excel',
    name: 'MS Excel',
    category: 'Tools',
    shortDesc: 'Structured tabular tracking, quick formula checks, and organizing project requirements.',
    usedIn: ['PLANNING & DATA ORGANIZATION'],
    practiceNote: 'Handy for mapping feature matrices and organizing structured office records.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Frontend',
  'Backend',
  'Database',
  'Programming',
  'Tools',
];

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  status: string;
  summary: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  features: string[];
  approach: string;
  liveUrl?: string;
  githubUrl?: string;
  accent: 'lime' | 'orange' | 'chalk';
  notes?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'vanta-athletics',
    number: '001',
    title: 'VANTA ATHLETICS',
    category: 'Premium Gym Website',
    status: 'LIVE DEPLOYMENT',
    summary:
      'A bold, high-energy gym website concept engineered with unapologetic athletic branding, strong editorial typography, and a focused dark visual identity.',
    image: '/src/assets/images/project_vanta_athletics_1798133857556.jpg',
    imageAlt: 'High-contrast brutalist strength training gym interior for Vanta Athletics concept',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Layout'],
    features: [
      'High-impact full-bleed athletic visual direction and stark dark-mode contrast',
      'Sharp editorial section pacing built for energy and clear navigation',
      'Responsive structure tailored across desktop and mobile screens',
      'Deployed live on Vercel for instant interactive preview',
    ],
    approach:
      'Built to break away from generic fitness templates — borrowing visual energy from underground athletic clubs, motorsport graphics, and brutalist editorial grids.',
    liveUrl: 'https://vanta-athletics-omega.vercel.app/',
    githubUrl: 'https://github.com',
    accent: 'lime',
  },
  {
    id: 'virtual-meeting-platform',
    number: '002',
    title: 'VIRTUAL MEETING PLATFORM',
    category: 'Full-Stack Web Application',
    status: 'FULL-STACK BUILD',
    summary:
      'A virtual meeting application concept combining a reactive frontend interface with a Node.js, Express.js, MySQL, and Socket.IO backend foundation.',
    image: '/src/assets/images/project_virtual_meeting_1798133857757.jpg',
    imageAlt: 'Minimalist engineering desk displaying dark grid panels representing a virtual meeting platform',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Socket.IO'],
    features: [
      'Structured frontend and backend separation with React.js and Express.js',
      'Real-time event communication wiring powered by Socket.IO',
      'Relational data modeling and persistence layer backed by MySQL',
      'Focused interface layout designed around clear meeting room navigation',
    ],
    approach:
      'Designed as a hands-on full-stack architecture exercise connecting real-time socket events, REST API handling, and relational storage into one cohesive app.',
    githubUrl: 'https://github.com',
    accent: 'orange',
    notes: 'Live deployment URL can be added once hosted publicly.',
  },
  {
    id: 'office-management-system',
    number: '003',
    title: 'OFFICE MANAGEMENT SYSTEM',
    category: 'Productivity Web Application',
    status: 'SYSTEM CONCEPT',
    summary:
      'A workflow-focused system concept created to organize daily office operations, centralize information, and simplify administrative clarity.',
    image: '/src/assets/images/project_office_system_1798133857854.jpg',
    imageAlt: 'Modern brutalist minimalist studio workspace representing structured office operations',
    technologies: ['Web Fundamentals', 'Structured Data Modeling', 'Stack Configurable'],
    features: [
      'Clear information hierarchy aimed at reducing cluttered operational tracking',
      'Workflow-first structure organized for everyday administrative tasks',
      'Modular screen concept ready to pair with relational or document backends',
      'Honest placeholder metadata ready for verified repo links and final stack confirmation',
    ],
    approach:
      'Focused on stripping away unnecessary dashboard noise so operational tasks stay readable, scannable, and effortless to navigate.',
    githubUrl: 'https://github.com',
    accent: 'chalk',
    notes: 'Tech stack tags and repository link are editable in portfolioData.ts once verified.',
  },
];

export interface StatusEntry {
  key: string;
  label: string;
  value: string;
  detail: string;
}

export const ABOUT_STATUS_ROWS: StatusEntry[] = [
  {
    key: 'building',
    label: 'CURRENTLY BUILDING',
    value: 'DIGITAL PRODUCTS',
    detail: 'Shipping responsive interfaces and full-stack web concepts that value speed and visual edge.',
  },
  {
    key: 'learning',
    label: 'CURRENTLY LEARNING',
    value: 'FULL-STACK ENGINEERING',
    detail: 'Deepening backend architecture, REST APIs, database modeling, and real-time systems.',
  },
  {
    key: 'mode',
    label: 'FAVOURITE MODE',
    value: 'BUILDING & BREAKING THINGS',
    detail: 'Testing weird layout ideas, debugging edge cases, and iterating until it feels sharp.',
  },
];

export interface CodeChallenge {
  id: string;
  title: string;
  snippet: string;
  prompt: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  explanation: string;
}

export const CODE_CHALLENGES: CodeChallenge[] = [
  {
    id: 'event-loop',
    title: 'CHALLENGE 01 — EVENT LOOP ORDER',
    snippet: `console.log('A');\nsetTimeout(() => console.log('B'), 0);\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');`,
    prompt: 'What order does JavaScript print to the console?',
    options: [
      { id: 'a', label: 'A, B, C, D' },
      { id: 'b', label: 'A, D, C, B' },
      { id: 'c', label: 'A, C, D, B' },
    ],
    correctOptionId: 'b',
    explanation:
      'Synchronous calls (A, D) execute first. Microtasks like Promise.then (C) drain before macrotasks like setTimeout (B), even with a 0ms delay.',
  },
  {
    id: 'equality',
    title: 'CHALLENGE 02 — REFERENCE EQUALITY',
    snippet: `const first = { mode: 'DEV' };\nconst second = { mode: 'DEV' };\nconsole.log(first === second, first.mode === second.mode);`,
    prompt: 'What gets logged?',
    options: [
      { id: 'a', label: 'true, true' },
      { id: 'b', label: 'false, true' },
      { id: 'c', label: 'false, false' },
    ],
    correctOptionId: 'b',
    explanation:
      'Objects are compared by memory reference, so two separate object literals are never strictly equal (false). Their primitive string properties match (true).',
  },
  {
    id: 'spread-mutation',
    title: 'CHALLENGE 03 — SHALLOW COPY TRAP',
    snippet: `const base = { stack: ['React'] };\nconst copy = { ...base };\ncopy.stack.push('Node');\nconsole.log(base.stack.length);`,
    prompt: 'What is base.stack.length after pushing to copy?',
    options: [
      { id: 'a', label: '1' },
      { id: 'b', label: '2' },
      { id: 'c', label: 'Throws TypeError' },
    ],
    correctOptionId: 'b',
    explanation:
      'Object spread ({ ...base }) creates a shallow copy. The nested stack array still shares the same reference, so mutating copy.stack also updates base.stack.',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  focus: string;
  outputs: string[];
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'DISCOVER',
    summary: 'Understand the problem and the user.',
    focus: 'Break down the actual goal before touching code. Clarify who is using it, what friction exists, and what defines a sharp outcome.',
    outputs: ['Problem framing', 'User flow sketch', 'Feature priority list'],
  },
  {
    number: '02',
    title: 'DESIGN',
    summary: 'Create a strong visual and functional direction.',
    focus: 'Establish typography scale, stark visual contrast, responsive grid discipline, and deliberate interaction cues that give the product identity.',
    outputs: ['Layout direction', 'Type & color system', 'Responsive wireframes'],
  },
  {
    number: '03',
    title: 'DEVELOP',
    summary: 'Build the frontend, backend and integrations.',
    focus: 'Write clean modular components, predictable state logic, API routes, and database connections without bloated dependencies.',
    outputs: ['Modular React UI', 'API & data layer', 'Interactive states'],
  },
  {
    number: '04',
    title: 'DEPLOY',
    summary: 'Test, optimise and launch.',
    focus: 'Verify responsiveness, keyboard navigation, performance, and real browser rendering before shipping the build live.',
    outputs: ['Cross-screen QA', 'Asset optimization', 'Live deployment'],
  },
];

export interface PersonalityTile {
  id: string;
  index: string;
  title: string;
  note: string;
  detail: string;
  image?: string;
  imageAlt?: string;
  accent: 'lime' | 'orange' | 'dark';
  spanClass: string;
}

export const PERSONALITY_TILES: PersonalityTile[] = [
  {
    id: 'fitness',
    index: '01',
    title: 'FITNESS',
    note: 'Discipline transfers directly from training to engineering.',
    detail: 'Progressive overload, consistency on slow days, and showing up even when the set feels heavy.',
    image: '/src/assets/images/beyond_fitness_editorial_1798133858730.jpg',
    imageAlt: 'Monochrome matte black kettlebells with chalk dust on dark gym floor',
    accent: 'dark',
    spanClass: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'tech',
    index: '02',
    title: 'TECHNOLOGY',
    note: 'Obsessed with clean interfaces, fast tooling, and tactile hardware.',
    detail: 'From minimalist mechanical keyboards to figuring out why a browser renders a frame the way it does.',
    image: '/src/assets/images/beyond_hardware_editorial_1798133857277.jpg',
    imageAlt: 'Overhead shot of custom matte black mechanical keyboard with signal orange escape key',
    accent: 'dark',
    spanClass: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 'experiments',
    index: '03',
    title: 'CREATIVE EXPERIMENTATION',
    note: 'Trying loud layouts before dialing them in.',
    detail: 'Testing brutalist grids, kinetic text motion, and interactive playground toys that break template fatigue.',
    accent: 'lime',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'learning',
    index: '04',
    title: 'LEARNING',
    note: 'Always curious about what is under the hood.',
    detail: 'Currently sharpening full-stack architecture, data modeling, and modern frontend craft.',
    accent: 'dark',
    spanClass: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'problem-solving',
    index: '05',
    title: 'PROBLEM-SOLVING',
    note: 'Calm when things break. Stubborn until they work.',
    detail: 'Every stubborn bug is just a puzzle waiting to be traced down to one honest line of logic.',
    accent: 'orange',
    spanClass: 'md:col-span-4 md:row-span-1',
  },
];

export interface StackOption {
  id: string;
  label: string;
  layer: 'frontend' | 'backend' | 'database';
  tag: string;
  strength: string;
}

export const STACK_OPTIONS: StackOption[] = [
  { id: 'react', label: 'React.js', layer: 'frontend', tag: 'UI', strength: 'Component-driven SPA interactivity' },
  { id: 'html-css-js', label: 'HTML / CSS / JS', layer: 'frontend', tag: 'WEB', strength: 'Zero-overhead native speed' },
  { id: 'bootstrap-ui', label: 'Bootstrap + JS', layer: 'frontend', tag: 'GRID', strength: 'Rapid structured prototypes' },
  { id: 'node-express', label: 'Node.js + Express', layer: 'backend', tag: 'API', strength: 'Unified JS server & REST routing' },
  { id: 'socket-node', label: 'Node + Socket.IO', layer: 'backend', tag: 'RT', strength: 'Bi-directional live events' },
  { id: 'rest-python', label: 'Python REST Layer', layer: 'backend', tag: 'PY', strength: 'Readable scripting & data APIs' },
  { id: 'mysql', label: 'MySQL', layer: 'database', tag: 'SQL', strength: 'Structured relational integrity' },
  { id: 'mongodb', label: 'MongoDB', layer: 'database', tag: 'DOC', strength: 'Flexible JSON document storage' },
  { id: 'firebase', label: 'Firebase', layer: 'database', tag: 'SYNC', strength: 'Fast hosted auth & realtime sync' },
];
