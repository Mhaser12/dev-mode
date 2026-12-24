import {
  PROFILE as BASE_PROFILE,
  PROJECTS,
  SKILLS,
  SKILL_CATEGORIES,
  ABOUT_STATUS_ROWS,
  CODE_CHALLENGES,
  PROCESS_STEPS,
  PERSONALITY_TILES,
  STACK_OPTIONS,
  type DevMode,
  type ProfileConfig,
  type SkillCategory,
  type SkillItem,
  type ProjectItem,
  type StatusEntry,
  type CodeChallenge,
  type ProcessStep,
  type PersonalityTile,
  type StackOption,
} from './portfolioData';

export {
  BASE_PROFILE,
  PROJECTS,
  SKILLS,
  SKILL_CATEGORIES,
  ABOUT_STATUS_ROWS,
  CODE_CHALLENGES,
  PROCESS_STEPS,
  PERSONALITY_TILES,
  STACK_OPTIONS,
};
export type {
  DevMode,
  ProfileConfig,
  SkillCategory,
  SkillItem,
  ProjectItem,
  StatusEntry,
  CodeChallenge,
  ProcessStep,
  PersonalityTile,
  StackOption,
};

export interface GithubConfig {
  username: string;
  isPlaceholder: boolean;
  cacheTtlMs: number;
  profileNote: string;
}

export const GITHUB_CONFIG: GithubConfig = {
  username: 'octocat',
  isPlaceholder: true,
  cacheTtlMs: 1000 * 60 * 15, // 15 minutes
  profileNote:
    'Configure your own GitHub username in src/data/devmodeV2Data.ts to stream your live public repositories.',
};

export interface ArchLayerNode {
  id: string;
  label: string;
  sublabel: string;
  purpose: string;
  howItWorks: string;
  technologies: string[];
  exampleSnippet: string;
  relatedProject?: string;
  x: number;
  y: number;
  accent: 'lime' | 'orange' | 'chalk';
}

export interface ArchitectureDiagramData {
  id: string;
  code: string;
  title: string;
  summary: string;
  nodes: ArchLayerNode[];
}

export const ARCHITECTURE_DIAGRAMS: ArchitectureDiagramData[] = [
  {
    id: 'frontend-app',
    code: 'ARCH 001',
    title: 'Frontend Application',
    summary: 'Reference flow showing how browser UI state, modular components, and API requests render a responsive interface.',
    nodes: [
      {
        id: 'browser',
        label: 'Browser',
        sublabel: 'DOM + Events',
        purpose: 'Loads HTML/CSS/JS bundles, dispatches user input events, and paints frames.',
        howItWorks: 'The browser parses the entry document, hydrates the root React container, and routes pointer/keyboard actions.',
        technologies: ['HTML5', 'CSS3', 'JavaScript'],
        exampleSnippet: `createRoot(document.getElementById('root')!).render(<App />);`,
        relatedProject: 'PROJECT 001 — VANTA ATHLETICS',
        x: 60,
        y: 120,
        accent: 'chalk',
      },
      {
        id: 'components',
        label: 'React Components',
        sublabel: 'Modular UI Tree',
        purpose: 'Breaks complex screens into reusable, testable, single-responsibility sections.',
        howItWorks: 'Props flow downward cleanly while callbacks lift user actions upward to the owning state boundary.',
        technologies: ['React.js', 'TypeScript', 'Tailwind CSS'],
        exampleSnippet: `export function HeroSection({ mode, onToggleMode }: Props) {\n  return <section>...</section>;\n}`,
        relatedProject: 'DEV//MODE 2.0',
        x: 270,
        y: 120,
        accent: 'lime',
      },
      {
        id: 'state',
        label: 'State Management',
        sublabel: 'Hooks & Derived Logic',
        purpose: 'Holds active filters, modals, preferences, and predictable view transitions.',
        howItWorks: 'Pure utility functions compute derived results from minimal React state to avoid stale sync bugs.',
        technologies: ['useState', 'useEffect', 'Pure TS Modules'],
        exampleSnippet: `const filtered = category === 'All'\n  ? SKILLS\n  : SKILLS.filter(s => s.category === category);`,
        x: 480,
        y: 120,
        accent: 'orange',
      },
      {
        id: 'api-req',
        label: 'API Requests',
        sublabel: 'Async Fetch Layer',
        purpose: 'Fetches external public data or submits validated payloads over HTTP.',
        howItWorks: 'Uses AbortController, caching, and explicit loading/error states so the interface stays resilient.',
        technologies: ['Fetch API', 'JSON', 'REST'],
        exampleSnippet: `const res = await fetch(url, { signal: controller.signal });\nif (!res.ok) throw new Error('Request failed');`,
        x: 690,
        y: 120,
        accent: 'chalk',
      },
      {
        id: 'ui-render',
        label: 'User Interface',
        sublabel: 'Accessible Output',
        purpose: 'Delivers fast, high-contrast feedback with keyboard and reduced-motion support.',
        howItWorks: 'Compositor-only transforms and semantic HTML ensure smooth interaction across desktop and mobile.',
        technologies: ['ARIA', 'Framer Motion', 'CSS Grid'],
        exampleSnippet: `<button aria-pressed={active} onClick={toggle}>\n  {label}\n</button>`,
        relatedProject: 'PROJECT 001 — VANTA ATHLETICS',
        x: 900,
        y: 120,
        accent: 'lime',
      },
    ],
  },
  {
    id: 'fullstack-app',
    code: 'ARCH 002',
    title: 'Full-Stack Application',
    summary: 'Educational blueprint of a client-server web stack connecting React, Express REST routes, and persistent storage.',
    nodes: [
      {
        id: 'fs-react',
        label: 'React Frontend',
        sublabel: 'SPA Client',
        purpose: 'Renders forms, tables, and interactive workflows in the user browser.',
        howItWorks: 'Collects validated user actions and issues typed JSON requests to backend endpoints.',
        technologies: ['React.js', 'JavaScript', 'CSS3'],
        exampleSnippet: `await fetch('/api/items', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify(payload),\n});`,
        relatedProject: 'PROJECT 002 — VIRTUAL MEETING PLATFORM',
        x: 60,
        y: 120,
        accent: 'lime',
      },
      {
        id: 'fs-rest',
        label: 'REST API',
        sublabel: 'HTTP Contracts',
        purpose: 'Defines predictable resource routes, verbs (GET/POST/PATCH/DELETE), and status codes.',
        howItWorks: 'Acts as a strict contract boundary separating UI markup from server logic.',
        technologies: ['HTTP/HTTPS', 'JSON', 'OpenAPI'],
        exampleSnippet: `GET  /api/meetings\nPOST /api/meetings\nGET  /api/meetings/:id`,
        x: 270,
        y: 120,
        accent: 'chalk',
      },
      {
        id: 'fs-express',
        label: 'Node.js / Express',
        sublabel: 'Application Server',
        purpose: 'Processes middleware, validates payloads, executes business rules, and guards routes.',
        howItWorks: 'Non-blocking event loop routes incoming requests through validation and controller handlers.',
        technologies: ['Node.js', 'Express.js'],
        exampleSnippet: `app.post('/api/items', validate, async (req, res) => {\n  const row = await db.insert(req.body);\n  res.status(201).json(row);\n});`,
        relatedProject: 'PROJECT 002 — VIRTUAL MEETING PLATFORM',
        x: 480,
        y: 120,
        accent: 'orange',
      },
      {
        id: 'fs-db',
        label: 'Database',
        sublabel: 'Relational / NoSQL',
        purpose: 'Stores structured records durably across user sessions and server restarts.',
        howItWorks: 'Parameterized SQL queries or document schemas prevent injection and maintain integrity.',
        technologies: ['MySQL', 'MongoDB', 'Firebase'],
        exampleSnippet: `SELECT id, title, created_at\nFROM meetings\nWHERE owner_id = ?\nORDER BY created_at DESC;`,
        relatedProject: 'PROJECT 002 — VIRTUAL MEETING PLATFORM',
        x: 690,
        y: 120,
        accent: 'chalk',
      },
      {
        id: 'fs-res',
        label: 'Response to UI',
        sublabel: 'Synced Client State',
        purpose: 'Returns clean JSON payloads or structured error codes back to the frontend.',
        howItWorks: 'The frontend updates local state, shows confirmation or validation hints, and clears spinners.',
        technologies: ['JSON', 'Status Codes'],
        exampleSnippet: `if (!res.ok) {\n  setError('Unable to save changes.');\n  return;\n}\nsetItems(await res.json());`,
        x: 900,
        y: 120,
        accent: 'lime',
      },
    ],
  },
  {
    id: 'auth-flow',
    code: 'ARCH 003',
    title: 'Authentication Flow',
    summary: 'Reference authentication pipeline illustrating credential verification, hashing, and protected route checks.',
    nodes: [
      {
        id: 'auth-user',
        label: 'User',
        sublabel: 'Client Session',
        purpose: 'Initiates sign-in and requests access to protected screens or records.',
        howItWorks: 'Interacts with an accessible login form over encrypted HTTPS transport.',
        technologies: ['HTTPS', 'Web Browser'],
        exampleSnippet: `// Always transmit credentials over HTTPS only`,
        x: 40,
        y: 120,
        accent: 'chalk',
      },
      {
        id: 'auth-form',
        label: 'Login Form',
        sublabel: 'Input Capture',
        purpose: 'Validates format client-side for quick feedback before posting credentials.',
        howItWorks: 'Prevents empty submissions while keeping real security enforcement on the server.',
        technologies: ['HTML5 Forms', 'React.js'],
        exampleSnippet: `<input type="email" autoComplete="email" required />\n<input type="password" autoComplete="current-password" required />`,
        x: 215,
        y: 120,
        accent: 'lime',
      },
      {
        id: 'auth-val',
        label: 'Backend Validation',
        sublabel: 'Schema Check',
        purpose: 'Normalizes email, enforces field bounds, and throttles repeated attempts.',
        howItWorks: 'Rejects malformed payloads early with consistent HTTP 400 responses.',
        technologies: ['Express Middleware', 'Rate Limiting'],
        exampleSnippet: `if (!email || password.length < 8) {\n  return res.status(400).json({ error: 'Invalid input' });\n}`,
        x: 390,
        y: 120,
        accent: 'orange',
      },
      {
        id: 'auth-hash',
        label: 'Password Verify',
        sublabel: 'Salted Hash Check',
        purpose: 'Compares incoming password against a salted one-way hash stored in DB.',
        howItWorks: 'Uses slow adaptive hashing algorithms (bcrypt/scrypt) so plaintext passwords are never stored.',
        technologies: ['bcrypt / scrypt', 'Constant-Time Compare'],
        exampleSnippet: `const ok = await bcrypt.compare(password, user.passwordHash);`,
        x: 565,
        y: 120,
        accent: 'chalk',
      },
      {
        id: 'auth-token',
        label: 'Token Issue',
        sublabel: 'Signed Session',
        purpose: 'Issues a short-lived signed token or HttpOnly session cookie.',
        howItWorks: 'Signing secret remains strictly in server environment variables, never in client JS.',
        technologies: ['JWT', 'HttpOnly Cookies'],
        exampleSnippet: `const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });`,
        x: 740,
        y: 120,
        accent: 'orange',
      },
      {
        id: 'auth-guard',
        label: 'Protected Route',
        sublabel: 'Auth Guard',
        purpose: 'Verifies token signature and ownership before returning private resources.',
        howItWorks: 'Denies missing, expired, or mismatched claims with 401/403 status codes.',
        technologies: ['Auth Middleware', 'RBAC'],
        exampleSnippet: `app.get('/api/profile', requireAuth, (req, res) => {\n  res.json({ id: req.user.sub });\n});`,
        x: 915,
        y: 120,
        accent: 'lime',
      },
    ],
  },
  {
    id: 'realtime-app',
    code: 'ARCH 004',
    title: 'Real-Time Application',
    summary: 'Event-driven WebSocket architecture for instant bi-directional messaging and live room synchronization.',
    nodes: [
      {
        id: 'rt-client',
        label: 'Client',
        sublabel: 'Browser Event UI',
        purpose: 'Initiates actions like joining a room, sending chat events, or toggling media state.',
        howItWorks: 'Maintains a lightweight listener mapping incoming socket events into React state.',
        technologies: ['React.js', 'Socket.IO Client'],
        exampleSnippet: `socket.emit('room:join', { roomId });\nsocket.on('room:update', setParticipants);`,
        relatedProject: 'PROJECT 002 — VIRTUAL MEETING PLATFORM',
        x: 60,
        y: 120,
        accent: 'lime',
      },
      {
        id: 'rt-ws',
        label: 'WebSocket Link',
        sublabel: 'Persistent Tunnel',
        purpose: 'Upgrades HTTP into a full-duplex TCP connection avoiding repeated polling.',
        howItWorks: 'Low-overhead frames push updates instantly in both directions with reconnect handling.',
        technologies: ['WebSockets', 'Socket.IO'],
        exampleSnippet: `// Upgraded from HTTP 101 Switching Protocols`,
        relatedProject: 'PROJECT 002 — VIRTUAL MEETING PLATFORM',
        x: 270,
        y: 120,
        accent: 'chalk',
      },
      {
        id: 'rt-server',
        label: 'Socket Server',
        sublabel: 'Event Router',
        purpose: 'Authenticates connections, tracks active rooms, and validates emitted payloads.',
        howItWorks: 'Routes typed events to targeted room channels rather than broadcasting globally.',
        technologies: ['Node.js', 'Socket.IO Server'],
        exampleSnippet: `io.on('connection', (socket) => {\n  socket.on('room:join', ({ roomId }) => {\n    socket.join(roomId);\n  });\n});`,
        relatedProject: 'PROJECT 002 — VIRTUAL MEETING PLATFORM',
        x: 480,
        y: 120,
        accent: 'orange',
      },
      {
        id: 'rt-broadcast',
        label: 'Event Broadcast',
        sublabel: 'Room Fan-Out',
        purpose: 'Dispatches validated state deltas to everyone subscribed to the room channel.',
        howItWorks: 'Delivers only minimal event payloads so bandwidth and client CPU stay lean.',
        technologies: ['Pub / Sub Channels', 'Rooms'],
        exampleSnippet: `socket.to(roomId).emit('message:new', safePayload);`,
        x: 690,
        y: 120,
        accent: 'chalk',
      },
      {
        id: 'rt-peers',
        label: 'Connected Clients',
        sublabel: 'Synced Viewers',
        purpose: 'All active participants receive the same event stream almost simultaneously.',
        howItWorks: 'Deduplicates events by ID and cleans up socket listeners on unmount.',
        technologies: ['React Cleanup', 'State Sync'],
        exampleSnippet: `useEffect(() => {\n  socket.on('msg', handler);\n  return () => { socket.off('msg', handler); };\n}, []);`,
        x: 900,
        y: 120,
        accent: 'lime',
      },
    ],
  },
];

export interface DeepCaseStudyDetails {
  projectId: string;
  featured?: boolean;
  overview: string;
  problemStatement: string;
  objectives: string[];
  implementedFeatures: string[];
  plannedFeatures?: string[];
  architectureSummary: string;
  architectureSteps: string[];
  databaseNotes?: string;
  challenges: string[];
  implementationNotes: string[];
  lessonsLearned: string[];
  gallery: { src: string; alt: string; caption: string }[];
  configurableNotice?: string;
}

export const DEEP_CASE_STUDIES: Record<string, DeepCaseStudyDetails> = {
  'vanta-athletics': {
    projectId: 'vanta-athletics',
    featured: true,
    overview:
      'VANTA ATHLETICS is a high-energy gym website concept crafted to reject generic fitness templates. It fuses brutalist editorial pacing, aggressive condensed typography, and high-contrast athletic imagery into a focused live deployment.',
    problemStatement:
      'Most local gym websites look interchangeable — bright stock templates with weak visual hierarchy that fail to communicate strength, discipline, or brand personality.',
    objectives: [
      'Establish an unmistakable athletic brand identity inspired by motorsport and streetwear editorials.',
      'Deliver sharp, responsive homepage flow and clear membership presentation across desktop and mobile.',
      'Maintain clean navigation and fast page interaction with disciplined asset sizing.',
    ],
    implementedFeatures: [
      'High-impact hero section with strong dark-mode brand contrast',
      'Editorial navigation and structured section rhythm',
      'Membership presentation styled around clean hierarchy and bold CTAs',
      'Responsive layouts adapting across phone, tablet, and desktop widths',
      'Live public hosting deployed on Vercel for immediate review',
    ],
    architectureSummary: 'Lightweight static frontend architecture prioritizing instant paint and zero backend overhead.',
    architectureSteps: ['Browser Entry', 'Semantic HTML5 Structure', 'CSS3 Layout & Motion', 'Vanilla JS Interactions', 'Vercel Edge Delivery'],
    challenges: [
      'Balancing oversized display headlines so they remain bold on desktop without clipping on narrow mobile screens.',
      'Keeping contrast high on dark photography by layering measured gradient scrims behind text.',
    ],
    implementationNotes: [
      'Built around semantic HTML5 landmarks, modular CSS3 rules, and responsive fluid spacing.',
      'JavaScript handles interactive section behaviors while CSS manages crisp hover and layout transitions.',
    ],
    lessonsLearned: [
      'Typography scale and negative space carry more visual weight than flashy decorative effects.',
      'Designing mobile breakpoints alongside desktop prevents awkward text wraps later.',
    ],
    gallery: [
      {
        src: '/src/assets/images/project_vanta_athletics_1798133857556.jpg',
        alt: 'Vanta Athletics concept dark concrete strength training environment',
        caption: 'Visual Direction — Raw concrete texture, stark lighting, and subtle electric lime energy.',
      },
      {
        src: '/src/assets/images/beyond_fitness_editorial_1798133858730.jpg',
        alt: 'Cast iron kettlebells editorial athletic photography',
        caption: 'Brand Mood — Monochrome athletic discipline inspiring the typography and color palette.',
      },
    ],
  },
  'virtual-meeting-platform': {
    projectId: 'virtual-meeting-platform',
    overview:
      'A full-stack virtual meeting application concept uniting a React.js interface with Node.js, Express.js, MySQL, and Socket.IO to explore real-time communication and structured room data.',
    problemStatement:
      'Coordinating remote sessions requires keeping frontend interface state, backend room records, and real-time participant updates reliably synchronized.',
    objectives: [
      'Separate frontend UI components cleanly from Express REST routing and Socket.IO event handlers.',
      'Model structured relational meeting records in MySQL.',
      'Practice clear separation between implemented foundations and future planned enhancements.',
    ],
    implementedFeatures: [
      'React.js frontend structure organized for meeting room navigation',
      'Node.js and Express.js backend routing foundation',
      'MySQL relational database layer for structured application data',
      'Socket.IO event-driven communication wiring for real-time updates',
    ],
    plannedFeatures: [
      'Full production authentication flow and JWT session verification (documenting only once deployed)',
      'Cloud media relay / persistent public live deployment URL',
      'Expanded meeting scheduling controls and participant moderation',
    ],
    architectureSummary: 'Classic full-stack split pairing REST HTTP contracts with a persistent Socket.IO event channel.',
    architectureSteps: ['React.js Client', 'Express REST API & Socket.IO', 'Event Broadcast Layer', 'MySQL Database'],
    databaseNotes:
      'Uses MySQL relational structure suited for users, meetings, and room membership links. Exact schema columns can be attached here once the repository link is finalized.',
    challenges: [
      'Keeping real-time socket events synchronized without triggering redundant UI re-renders.',
      'Cleaning up socket event listeners reliably when components unmount or users leave rooms.',
    ],
    implementationNotes: [
      'Separates API request handling from UI rendering for easier debugging.',
      'Clearly distinguishes implemented architecture foundations from planned production items.',
    ],
    lessonsLearned: [
      'Designing clear event names early prevents tangled Socket.IO listeners across frontend and backend.',
      'Honest documentation of scope (implemented vs planned) builds stronger technical credibility than exaggerated claims.',
    ],
    gallery: [
      {
        src: '/src/assets/images/project_virtual_meeting_1798133857757.jpg',
        alt: 'Minimalist engineering desk displaying dark grid panels representing virtual meeting rooms',
        caption: 'Interface Concept — Focused low-glare dark workspace framing multi-tile meeting views.',
      },
      {
        src: '/src/assets/images/beyond_hardware_editorial_1798133857277.jpg',
        alt: 'Custom mechanical keyboard and schematic notebook representing engineering architecture',
        caption: 'System Planning — Sketching REST contracts and event flows prior to implementation.',
      },
    ],
    configurableNotice: 'Update repository URL, live deployment URL, and verified auth/JWT status in src/data/devmodeV2Data.ts once ready.',
  },
  'office-management-system': {
    projectId: 'office-management-system',
    overview:
      'A configurable concept entry for an office operations and information management web application, designed to be updated centrally once final implementation screenshots and verified stack details are attached.',
    problemStatement:
      'Everyday office workflows often scatter across spreadsheets and disconnected notes, making simple information tracking harder than necessary.',
    objectives: [
      'Keep administrative workflows scannable and calm without cluttered dashboard noise.',
      'Structure data models cleanly before locking in UI decoration.',
      'Provide a single central config entry so verified details, screenshots, and repo links can be swapped cleanly.',
    ],
    implementedFeatures: [
      'Workflow-first concept structure focused on information clarity (editable once verified)',
      'Modular case study placeholder prepared for verified screenshots and feature notes',
    ],
    plannedFeatures: [
      'Attach verified backend stack and database schema once finalized',
      'Add real repository link, live preview link, and UI screenshots',
    ],
    architectureSummary: 'Configurable web architecture ready to pair with either SQL or document persistence once verified.',
    architectureSteps: ['Clean Operations UI', 'Configurable API Layer', 'Structured Storage (TBD)'],
    challenges: [
      'Avoiding bloated multi-widget dashboards while still surfacing essential operational information.',
    ],
    implementationNotes: [
      'All metadata for Project 003 lives inside src/data/portfolioData.ts and src/data/devmodeV2Data.ts with no invented metrics or fake features.',
    ],
    lessonsLearned: [
      'Centralizing editable content in one config file makes future portfolio updates fast and bug-free.',
    ],
    gallery: [
      {
        src: '/src/assets/images/project_office_system_1798133857854.jpg',
        alt: 'Modern brutalist minimalist studio workspace representing office organization',
        caption: 'Concept Visual — Ordered architectural clarity translated into workspace UX.',
      },
    ],
    configurableNotice: 'This entry is intentionally configurable — no unverified features have been invented. Edit in src/data/devmodeV2Data.ts.',
  },
};

export interface PlaygroundChallengeItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  html: string;
  css: string;
  js: string;
}

export const PLAYGROUND_CHALLENGES: PlaygroundChallengeItem[] = [
  {
    id: 'neon-button',
    number: '001',
    title: 'Animated Neon Button',
    summary: 'Craft a sharp brutalist button with kinetic lime offset shadow and click feedback.',
    html: `<main class="stage">\n  <button id="voltBtn" class="volt-btn">INITIATE BUILD</button>\n  <p id="status" class="hint">Clicks: 0</p>\n</main>`,
    css: `body {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  background: #090909;\n  color: #f5f3ee;\n  font-family: monospace;\n}\n.stage { text-align: center; }\n.volt-btn {\n  padding: 16px 32px;\n  font: 700 14px monospace;\n  letter-spacing: 0.14em;\n  background: #090909;\n  color: #c6ff00;\n  border: 2px solid #c6ff00;\n  cursor: pointer;\n  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease, color 0.15s ease;\n}\n.volt-btn:hover {\n  background: #c6ff00;\n  color: #090909;\n  transform: translate(-4px, -4px);\n  box-shadow: 6px 6px 0 #ff4d00;\n}\n.hint { margin-top: 18px; color: #929292; font-size: 12px; }`,
    js: `let count = 0;\nconst btn = document.getElementById('voltBtn');\nconst status = document.getElementById('status');\nbtn.addEventListener('click', () => {\n  count += 1;\n  status.textContent = 'Clicks: ' + count;\n  console.log('Button clicked -> total:', count);\n});`,
  },
  {
    id: 'responsive-nav',
    number: '002',
    title: 'Responsive Navigation Bar',
    summary: 'Clean 3-zone header bar that toggles a mobile menu under narrow widths.',
    html: `<header class="bar">\n  <span class="brand">DEV//MODE</span>\n  <nav id="menu" class="links">\n    <a href="#work">Work</a>\n    <a href="#lab">Lab</a>\n    <a href="#contact">Contact</a>\n  </nav>\n  <button id="toggle" class="toggle">Menu</button>\n</header>\n<p class="note">Resize or click Menu on narrow screens.</p>`,
    css: `body { margin: 0; background: #090909; color: #f5f3ee; font-family: monospace; }\n.bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  padding: 16px 24px;\n  border-bottom: 1px solid #262626;\n  background: #111;\n}\n.brand { font-weight: 700; letter-spacing: 0.12em; color: #c6ff00; }\n.links { display: flex; gap: 20px; }\n.links a { color: #f5f3ee; text-decoration: none; font-size: 12px; text-transform: uppercase; }\n.links a:hover { color: #c6ff00; }\n.toggle {\n  display: none;\n  border: 1px solid #c6ff00;\n  background: transparent;\n  color: #c6ff00;\n  padding: 6px 12px;\n  font-family: monospace;\n  cursor: pointer;\n}\n.note { padding: 24px; color: #929292; font-size: 12px; }\n@media (max-width: 520px) {\n  .toggle { display: inline-block; }\n  .links { display: none; position: absolute; top: 58px; right: 16px; flex-direction: column; background: #141414; padding: 14px 20px; border: 1px solid #262626; }\n  .links.open { display: flex; }\n}`,
    js: `const toggle = document.getElementById('toggle');\nconst menu = document.getElementById('menu');\ntoggle.addEventListener('click', () => {\n  const open = menu.classList.toggle('open');\n  console.log('Mobile menu open:', open);\n});`,
  },
  {
    id: 'css-loader',
    number: '003',
    title: 'CSS Loading Animation',
    summary: 'Sharp industrial kinetic loader using pure CSS keyframes and zero JS loops.',
    html: `<div class="wrap">\n  <div class="blocks">\n    <span></span><span></span><span></span><span></span>\n  </div>\n  <p class="label">COMPILING ASSETS</p>\n</div>`,
    css: `body {\n  margin: 0;\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n  background: #090909;\n  font-family: monospace;\n}\n.wrap { text-align: center; }\n.blocks { display: flex; gap: 8px; justify-content: center; }\n.blocks span {\n  width: 14px;\n  height: 44px;\n  background: #c6ff00;\n  animation: wave 0.9s infinite ease-in-out;\n}\n.blocks span:nth-child(2) { animation-delay: 0.12s; background: #f5f3ee; }\n.blocks span:nth-child(3) { animation-delay: 0.24s; background: #ff4d00; }\n.blocks span:nth-child(4) { animation-delay: 0.36s; background: #c6ff00; }\n@keyframes wave {\n  0%, 100% { transform: scaleY(0.35); opacity: 0.5; }\n  50% { transform: scaleY(1); opacity: 1; }\n}\n.label { margin-top: 20px; font-size: 11px; letter-spacing: 0.2em; color: #929292; }`,
    js: `console.log('Pure CSS loader active');`,
  },
  {
    id: 'counter',
    number: '004',
    title: 'Interactive Counter',
    summary: 'Stateful counter with increment, decrement, reset, and console telemetry.',
    html: `<div class="panel">\n  <p class="kicker">LIVE COUNTER</p>\n  <div id="count" class="num">0</div>\n  <div class="row">\n    <button id="dec">-1</button>\n    <button id="reset">RESET</button>\n    <button id="inc" class="accent">+1</button>\n  </div>\n</div>`,
    css: `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #090909; color: #f5f3ee; font-family: monospace; }\n.panel { border: 1px solid #262626; background: #111; padding: 32px 44px; text-align: center; }\n.kicker { font-size: 11px; letter-spacing: 0.16em; color: #929292; margin: 0; }\n.num { font-size: 72px; font-weight: 700; color: #c6ff00; margin: 12px 0 24px; font-variant-numeric: tabular-nums; }\n.row { display: flex; gap: 10px; }\nbutton { padding: 10px 18px; border: 1px solid #333; background: #090909; color: #f5f3ee; font: 700 12px monospace; cursor: pointer; }\nbutton:hover { border-color: #c6ff00; }\n.accent { background: #c6ff00; color: #090909; border-color: #c6ff00; }`,
    js: `let value = 0;\nconst num = document.getElementById('count');\nconst sync = (label) => {\n  num.textContent = String(value);\n  console.log(label, '=>', value);\n};\ndocument.getElementById('inc').addEventListener('click', () => { value += 1; sync('increment'); });\ndocument.getElementById('dec').addEventListener('click', () => { value -= 1; sync('decrement'); });\ndocument.getElementById('reset').addEventListener('click', () => { value = 0; sync('reset'); });`,
  },
  {
    id: 'product-card',
    number: '005',
    title: 'Modern Product Card',
    summary: 'Sharp streetwear-inspired product drop card with variant selector and live bag feedback.',
    html: `<article class="card">\n  <div class="media">DROP 001</div>\n  <div class="body">\n    <p class="meta">HEAVYWEIGHT HOODIE · 480 GSM</p>\n    <h2>VANTA CORE SHELL</h2>\n    <div class="sizes">\n      <button class="size active">M</button>\n      <button class="size">L</button>\n      <button class="size">XL</button>\n    </div>\n    <button id="add" class="buy">ADD TO BAG — $98</button>\n  </div>\n</article>`,
    css: `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #090909; font-family: monospace; color: #f5f3ee; }\n.card { width: 280px; border: 1px solid #262626; background: #111; }\n.media { height: 140px; display: grid; place-items: center; background: linear-gradient(135deg, #1b1b1b, #090909); color: #c6ff00; font-size: 28px; font-weight: 700; letter-spacing: 0.14em; border-bottom: 1px solid #262626; }\n.body { padding: 18px; }\n.meta { margin: 0; font-size: 10px; color: #929292; letter-spacing: 0.1em; }\nh2 { margin: 6px 0 14px; font-size: 20px; }\n.sizes { display: flex; gap: 6px; margin-bottom: 14px; }\n.size { flex: 1; padding: 7px 0; border: 1px solid #262626; background: #090909; color: #f5f3ee; font-family: monospace; cursor: pointer; }\n.size.active { border-color: #c6ff00; background: #c6ff00; color: #090909; font-weight: 700; }\n.buy { width: 100%; padding: 11px; border: none; background: #ff4d00; color: #090909; font: 700 11px monospace; letter-spacing: 0.12em; cursor: pointer; }\n.buy:hover { background: #c6ff00; }`,
    js: `let size = 'M';\ndocument.querySelectorAll('.size').forEach((btn) => {\n  btn.addEventListener('click', () => {\n    document.querySelectorAll('.size').forEach(b => b.classList.remove('active'));\n    btn.classList.add('active');\n    size = btn.textContent;\n    console.log('Selected size:', size);\n  });\n});\ndocument.getElementById('add').addEventListener('click', () => {\n  console.log('Added VANTA CORE SHELL (' + size + ') to bag');\n});`,
  },
];

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  accent: 'lime' | 'orange';
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'projects', title: 'Work Inspector', description: 'Opened a deep project case study.', accent: 'lime' },
  { id: 'lab', title: 'Lab Rat', description: 'Experimented inside The Developer Lab.', accent: 'lime' },
  { id: 'architecture', title: 'System Thinker', description: 'Explored Under The Hood architecture nodes.', accent: 'orange' },
  { id: 'github', title: 'Signal Locked', description: 'Inspected the GitHub Transmission section.', accent: 'lime' },
  { id: 'terminal', title: 'Shell Pilot', description: 'Executed a command inside the terminal.', accent: 'lime' },
  { id: 'command', title: 'Power User', description: 'Summoned the Global Command Center (Ctrl/Cmd+K).', accent: 'orange' },
  { id: 'konami', title: 'Secret Code', description: 'Entered the Konami sequence. Respect.', accent: 'orange' },
  { id: 'matrix', title: 'White Rabbit', description: 'Activated Matrix rain via the terminal.', accent: 'lime' },
  { id: 'logo', title: 'Double Tap', description: 'Found the hidden DEV//MODE logo pulse.', accent: 'lime' },
  { id: 'sudo', title: 'Root Access', description: 'Ran sudo devmode inside the shell.', accent: 'orange' },
];
