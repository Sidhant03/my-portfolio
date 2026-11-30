export interface SkillItem {
  name: string;
  description: string;
  focus: string;
}

export interface SkillCategory {
  id: 'programming' | 'ai-dev' | 'design-media' | 'creative';
  label: string;
  code: string;
  tagline: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  image: string;
  liveDemoUrl: string;
  secondaryUrl?: string;
  secondaryLabel: string;
  features: string[];
  techStack: { group: string; items: string[] }[];
  maturityNote: string;
  architectureSteps: { layer: string; detail: string }[];
}

export interface AchievementItem {
  id: string;
  featured?: boolean;
  rankBadge: string;
  title: string;
  organizer: string;
  venue?: string;
  date?: string;
  competitionStat: string;
  projectUsed?: string;
  summary: string;
  highlights: string[];
  phrases?: string[];
  builderIdentity?: string[];
  partners?: string[];
  image?: string;
}

export interface ServiceItem {
  id: string;
  priority: 'primary' | 'additional';
  title: string;
  description: string;
  deliverables: string[];
  iconName: string;
}

export const SOCIAL_LINKS = {
  email: 'imanapplepie69@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sidhant-gupta-19193b421',
  github: 'https://github.com/Sidhant03',
  githubUsername: 'Sidhant03',
  instagram: 'https://www.instagram.com/wake_up_sid003/',
  instagramHandle: '@wake_up_sid003',
};

export const FLOATING_KEYWORDS = [
  'AI/ML',
  'INNOVATION',
  'CREATIVITY',
  'TECHNOLOGY',
  'MUSIC',
  'POETRY',
  'DEVELOPMENT',
];

export const EDUCATION_TIMELINE = [
  {
    id: 'college',
    period: '2025 — 2029 (Expected)',
    institution: 'Narula Institute of Technology',
    credential: 'B.Tech in Computer Science and Engineering (AI & ML)',
    details: [
      { label: 'Admission Year', value: '2025' },
      { label: 'Expected Graduation', value: '2029' },
      { label: 'Specialization', value: 'Artificial Intelligence & Machine Learning' },
    ],
    status: 'Currently Pursuing',
  },
  {
    id: 'school',
    period: '2022 & 2024',
    institution: "Maria's Day School, Howrah",
    credential: 'Secondary & Higher Secondary Education',
    details: [
      { label: 'Higher Secondary Education', value: '2024' },
      { label: 'Secondary Education', value: '2022' },
    ],
    status: 'Completed',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming & Computer Science',
    code: '01',
    tagline: 'Core algorithmic thinking & multi-language foundations',
    items: [
      {
        name: 'Java',
        focus: 'Object-Oriented Programming',
        description: 'Structured problem solving, OOP architecture, and foundational software engineering.',
      },
      {
        name: 'C',
        focus: 'Systems & Memory Fundamentals',
        description: 'Procedural programming, pointers, and low-level computational logic.',
      },
      {
        name: 'Python',
        focus: 'AI/ML & Backend Engineering',
        description: 'Primary language for FastAPI services, AI workflows, scripting, and rapid prototyping.',
      },
      {
        name: 'Data Structures & Algorithms',
        focus: 'Problem Solving',
        description: 'Growing foundation in algorithmic analysis, recursion, trees, graphs, and complexity.',
      },
    ],
  },
  {
    id: 'ai-dev',
    label: 'AI & Development',
    code: '02',
    tagline: 'Applied intelligence, backend APIs & rapid AI product engineering',
    items: [
      {
        name: 'Artificial Intelligence',
        focus: 'Intelligent Workflows',
        description: 'Designing practical AI-driven architectures for real-world automation and analysis.',
      },
      {
        name: 'Machine Learning',
        focus: 'Predictive & Analytical Modeling',
        description: 'Exploring model evaluation, feature reasoning, and ML integration into user-facing apps.',
      },
      {
        name: 'Prompt Engineering',
        focus: 'LLM Precision & Steering',
        description: 'Structuring deterministic, high-signal prompts and multi-step reasoning pipelines.',
      },
      {
        name: 'Vibe Coding',
        focus: 'Rapid AI-Native Prototyping',
        description: 'Accelerating concept-to-product execution through iterative AI-assisted engineering.',
      },
      {
        name: 'AI-Powered Application Development',
        focus: 'End-to-End AI Products',
        description: 'Connecting language models, risk engines, and responsive frontends into cohesive tools.',
      },
      {
        name: 'API Integration',
        focus: 'Service Orchestration',
        description: 'Connecting third-party APIs, AI inference endpoints, and web3 RPCs cleanly.',
      },
      {
        name: 'Backend Development',
        focus: 'FastAPI & REST Services',
        description: 'Building modular Python backends with clean validation, routing, and persistence.',
      },
      {
        name: 'Database Management',
        focus: 'PostgreSQL, SQLAlchemy & Redis',
        description: 'Relational data modeling, transactional ledgers, and state caching.',
      },
      {
        name: 'Git & GitHub',
        focus: 'Version Control & Collaboration',
        description: 'Branch workflows, hackathon team synchronization, and clean commit histories.',
      },
      {
        name: 'Cloud Platforms',
        focus: 'Modern Deployment',
        description: 'Shipping web frontends and APIs smoothly on modern cloud and edge hosting.',
      },
    ],
  },
  {
    id: 'design-media',
    label: 'Design & Multimedia',
    code: '03',
    tagline: 'Visual storytelling, interfaces & cinematic post-production',
    items: [
      {
        name: 'UI/UX Design',
        focus: 'Human-Centered Interfaces',
        description: 'Crafting intuitive flows, clear information hierarchy, and memorable digital aesthetics.',
      },
      {
        name: 'Web Design',
        focus: 'Interactive Editorial Experiences',
        description: 'Combining dark-luxury typography, motion pacing, and responsive spatial layouts.',
      },
      {
        name: 'Video Editing',
        focus: 'Rhythm & Narrative Cuts',
        description: 'Story-driven editing with tight pacing, audio sync, and atmospheric grading.',
      },
      {
        name: 'Instagram Reel Editing',
        focus: 'Short-Form Impact',
        description: 'High-retention vertical cuts, beat-matched transitions, and kinetic visual hooks.',
      },
      {
        name: 'YouTube Vlog Editing',
        focus: 'Long-Form Storytelling',
        description: 'Structured narrative arcs, B-roll layering, sound design, and viewer flow.',
      },
    ],
  },
  {
    id: 'creative',
    label: 'Creative Skills',
    code: '04',
    tagline: 'Expression beyond syntax — rhythm, verse, stage & emotion',
    items: [
      {
        name: 'Creative Writing',
        focus: 'Narrative & Concepts',
        description: 'Original storytelling, reflective prose, and expressive thematic world-building.',
      },
      {
        name: 'Poetry Writing',
        focus: 'Verse & Imagery',
        description: 'Crafting evocative metaphors and emotionally resonant poetic pieces.',
      },
      {
        name: 'Songwriting',
        focus: 'Melody & Lyricism',
        description: 'Writing original hooks, verses, and structured musical narratives.',
      },
      {
        name: 'Rap Composition',
        focus: 'Cadence & Wordplay',
        description: 'Rhythmic flow, internal rhyme schemes, and punchline-driven lyricism.',
      },
      {
        name: 'Professional Dancing',
        focus: 'Movement & Stage Presence',
        description: 'Precision choreography, musicality, and live kinetic expression.',
      },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'autoescrow',
    index: '01',
    title: 'AUTOESCROW',
    category: 'AI Agents | Web3 | FinTech',
    description:
      'An AI-powered escrow workflow platform designed to establish trust between users and autonomous AI agents through intelligent agent matching, agreement management and conditional settlement.',
    image: '/images/autoescrow-preview.jpg',
    liveDemoUrl: 'https://autoescrowfrontend.vercel.app/',
    secondaryLabel: 'Project Overview',
    features: [
      'Intelligent AI Agent Matching',
      'Agent Marketplace',
      'Agreement Creation & Negotiation',
      '9-Step Escrow Workflow',
      'Deliverable Verification',
      'Conditional Settlement Ledger',
    ],
    techStack: [
      { group: 'Backend & API', items: ['Python', 'FastAPI', 'SQLAlchemy'] },
      { group: 'Data & State', items: ['PostgreSQL', 'Redis'] },
      { group: 'Web3 Target', items: ['Ethereum Sepolia'] },
    ],
    maturityNote:
      'Guided Prototype Transparency: The live interactive demo runs an end-to-end 9-step workflow using synthetic agents and a database-backed simulated escrow ledger. On-chain Ethereum Sepolia smart-contract settlement, real payment rails, and autonomous AI arbitration are modeled/planned for production phases rather than live real-funds execution.',
    architectureSteps: [
      {
        layer: '01 / Discovery & Matching',
        detail: 'Requester defines task brief and constraints; platform matches capable AI agents from the registry.',
      },
      {
        layer: '02 / Agreement & Simulated Escrow',
        detail: 'Structured terms and acceptance criteria are locked into a stateful PostgreSQL & Redis ledger.',
      },
      {
        layer: '03 / Verification & Settlement',
        detail: 'Submitted deliverables undergo verification checks before conditional release or dispute resolution, designed to bridge to Ethereum Sepolia contracts.',
      },
    ],
  },
  {
    id: 'nexus',
    index: '02',
    title: 'NEXUS',
    category: 'AI | Cybersecurity | Blockchain',
    description:
      'Nexus is an AI-powered web threat intelligence platform designed to identify suspicious URLs and phishing messages through evidence-based analysis, risk scoring and digital trust verification.',
    image: '/images/nexus-preview.jpg',
    liveDemoUrl: 'https://code-nexus-five.vercel.app/',
    secondaryUrl: 'https://github.com/Sidhant03',
    secondaryLabel: 'GitHub',
    features: [
      'URL Threat Analysis',
      'Suspicious Message Analysis',
      'Phishing Detection',
      'Evidence-Based Risk Scoring',
      'Explainable Security Findings',
      'Blockchain-Backed Report Integrity Verification',
    ],
    techStack: [
      { group: 'Frontend', items: ['React', 'Vite', 'Tailwind CSS'] },
      { group: 'Backend & DB', items: ['Python', 'FastAPI', 'PostgreSQL'] },
      { group: 'Blockchain', items: ['Solidity', 'Hardhat', 'Web3.py', 'Ethereum Sepolia'] },
    ],
    maturityNote:
      'Prototype Scope: Built as a working threat-intelligence prototype with explainable risk scoring and Ethereum Sepolia testnet integrity verification. Designed for security evaluation and demonstration rather than enterprise SOC production SLA.',
    architectureSteps: [
      {
        layer: '01 / Inspection Client',
        detail: 'React + Vite + Tailwind CSS interface submits URLs and suspicious messages for real-time triage.',
      },
      {
        layer: '02 / Threat Analysis Engine',
        detail: 'Python FastAPI backend evaluates structural, phishing, and heuristic signals to compute explainable risk scores stored in PostgreSQL.',
      },
      {
        layer: '03 / Trust Anchor',
        detail: 'Report hashes are anchored via Solidity smart contracts (Hardhat + Web3.py) on Ethereum Sepolia for tamper-evident verification.',
      },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'orbian',
    featured: true,
    rankBadge: 'FIRST RUNNER-UP',
    title: 'ORBIAN — Tech Kurukshetra 2026',
    organizer: 'University of Engineering and Management, Kolkata',
    competitionStat: '2nd out of 717 Participating Teams',
    projectUsed: 'AutoEscrow',
    summary:
      'Secured First Runner-Up overall across 717 competing teams by architecting and pitching AutoEscrow — establishing structured trust workflows for AI agent commerce.',
    highlights: [
      '717 participating teams nationwide',
      'First Runner-Up podium finish',
      'Built & demonstrated AutoEscrow end-to-end',
    ],
  },
  {
    id: 'hack-in-hills',
    featured: false,
    rankBadge: 'TOP 500 BUILDER — ROUND 1 QUALIFIED',
    title: "HACK IN HILLS '26",
    organizer: 'Galgotia University',
    venue: 'Manali, Himachal Pradesh (2,050 M)',
    date: '20–21 November 2026',
    competitionStat: 'Top 500 among 10,000+ Registrations',
    summary:
      'Qualified through Round 1 among 10,000+ registrations, earning the official Hack in Hills ’26 Builder Pass for the Manali finals.',
    highlights: [
      'Selected in Top 500 from 10,000+ registrations',
      'Round 1 Qualified for Manali Offline Finals',
    ],
    phrases: ['Base camp cleared!', 'Low oxygen, high output.'],
    builderIdentity: ['AI Builder', 'Vibe Coder', 'Design Engineer'],
    partners: ['Powered by TinyFish', 'Sponsored by Google Developers', 'Organized by Web3 India & Builder Base'],
    image: '/images/hih-builder-pass.jpg',
  },
  {
    id: 'hackometrics',
    featured: false,
    rankBadge: 'TOP 30 FINALIST — 28TH POSITION',
    title: 'Hackometrics 2026',
    organizer: 'Adamas University Student Chapter 2026',
    venue: 'Adamas University, Kolkata',
    date: '14 November 2026',
    competitionStat: '28th Position out of 115 Participating Teams',
    summary:
      'Advanced past the competitive online screening round into the Top 30 offline finalists and competed on-site at Adamas University.',
    highlights: [
      'Cleared the online hackathon qualification round',
      'Qualified as a Top 30 Finalist (28th out of 115 teams)',
      'Competed in the offline hackathon on 14 November 2026',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-apps',
    priority: 'primary',
    title: 'AI-Powered Application Development',
    description:
      'Building functional, interactive web applications powered by modern AI models — taking concepts from early prototype to deployed demo.',
    deliverables: ['Full-Stack Prototypes', 'Intelligent Workflows', 'Interactive Dashboards'],
    iconName: 'Cpu',
  },
  {
    id: 'prompt-eng',
    priority: 'primary',
    title: 'AI Integration & Prompt Engineering',
    description:
      'Designing structured prompt systems, evaluation heuristics, and reliable API integrations that turn raw LLMs into purposeful product features.',
    deliverables: ['Structured Prompt Pipelines', 'Model API Wiring', 'Output Verification'],
    iconName: 'Sparkles',
  },
  {
    id: 'ui-ux',
    priority: 'primary',
    title: 'UI/UX Design & Web Design',
    description:
      'Crafting dark-luxury, intuitive, and motion-rich web interfaces focused on visual storytelling, clarity, and memorable user journeys.',
    deliverables: ['Interface Architecture', 'Responsive Web Design', 'Interactive Motion'],
    iconName: 'Layers',
  },
  {
    id: 'backend-api',
    priority: 'additional',
    title: 'API Integration & Backend Development',
    description:
      'Developing clean Python & FastAPI REST backends with PostgreSQL/Redis persistence and third-party service orchestration.',
    deliverables: ['FastAPI Services', 'Database Schemas', 'Third-Party Integrations'],
    iconName: 'Server',
  },
  {
    id: 'web-dev',
    priority: 'additional',
    title: 'Website Development',
    description:
      'Responsive, fast-loading websites built with React, TypeScript, and Tailwind CSS with careful attention to performance and polish.',
    deliverables: ['React + TypeScript', 'Performance Tuning', 'SEO Foundations'],
    iconName: 'Globe',
  },
  {
    id: 'creative-writing',
    priority: 'additional',
    title: 'Creative Writing & Content Creation',
    description:
      'Original narrative writing, brand voice copy, poetry, and concept scripting shaped with rhythm and emotional clarity.',
    deliverables: ['Concept Storytelling', 'Lyrical & Poetic Copy', 'Creative Scripts'],
    iconName: 'Feather',
  },
  {
    id: 'video-editing',
    priority: 'additional',
    title: 'Video Editing & Multimedia Content Creation',
    description:
      'Engaging Instagram Reels and YouTube vlog editing driven by musical timing, smooth cuts, and atmospheric visual pacing.',
    deliverables: ['Instagram Reels', 'YouTube Vlogs', 'Beat-Synced Cuts'],
    iconName: 'Film',
  },
];
