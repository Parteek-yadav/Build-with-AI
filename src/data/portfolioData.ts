import { ProjectItem, ExperienceItem, EducationItem } from '../types';

export const HERO_BACKGROUND_IMAGE = "https://lh3.googleusercontent.com/aida-public/AB6AXuAg4KwD0wCxzeGmaPeRYMDf2qQz5IO6T4ZEMePIDYPsEsKv9SpOTNtFUoR3mf9rQXJBpjWFfoxoxWtOpRIAnqoORR-lr9ttF__2QBTMhulor3lm5M5AQ0Gr4yubeul4cSNQfsChjZcHLfnjMpRPx7fRxs_WklqUjPNOC4NWGLvZ2Lw6FSBHcTDVGKJIvfZpkUtxi8SAzx073pn31NRO4xJwxADSwlPT1Uti52cWBGFE8XN_FECkewIEuA";

export const PROJECTS: ProjectItem[] = [
  {
    id: 'proj-1',
    number: '01',
    title: 'MedFlow AI',
    subtitle: 'Multi-agent diagnostic support system.',
    description: 'A production-ready multi-agent system designed to assist medical professionals in preliminary diagnostics. Built with a custom orchestration layer handling asynchronous LLM calls to specialized medical models.',
    architecture: 'LangChain, FastAPI, Redis Pub/Sub',
    challenge: 'Handling context window limitations across 5+ specialized agents while maintaining response latency under 3 seconds.',
    stack: ['Python', 'LangChain', 'FastAPI', 'Redis', 'PyTorch', 'Docker'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDWx0iErbgvyAfrT0_2-sAU8z6vADCk0ApeXDtVfYU190LREPKOsAJgIbSH8K4NH5WyefhdKjn2oyZZqYrNYUkI2asX-Stv6wu5ovz_TMMG0u3S8PxePQDBeb23ysWEmLNzMp7zZkDpdpTx90qz9AmijwKc5U5jn-Bd5h1fbCR3Izt7vrryyk40-7op4p8UE77DjnM5Bcg5OQ0o610rS93jJWfSlPabkNbbeLjnfvJeiRB1hAOm5pqdEw',
    imageAlt: 'MedFlow AI Scrollytelling network architecture visualization',
    hasLiveDemo: true,
    demoUrl: '#',
    githubUrl: 'https://github.com/parteekyadav/medflow-ai',
    metrics: [
      { label: 'Latency', value: '< 2.8s' },
      { label: 'Agents', value: '5 Coordinated' },
      { label: 'Diagnostic Recall', value: '94.2%' }
    ],
    architectureDiagram: [
      'Client Request -> API Gateway (FastAPI)',
      'Orchestrator Agent evaluates query triage',
      'Parallel dispatch: [Cardiology Agent, Radiology Agent, Pathology Agent]',
      'Redis Pub/Sub message broker streams reasoning state',
      'Synthesis Agent aggregates cross-specialty differential diagnosis'
    ],
    keyHighlights: [
      'Implemented token streaming over WebSockets for instant clinician feedback',
      'Built HIPAA-compliant vector embeddings store with role-based access validation',
      'Engineered automated agent verification loop to eliminate medical hallucinations'
    ]
  },
  {
    id: 'proj-2',
    number: '02',
    title: 'Prompt Wars',
    subtitle: 'Real-time multiplayer LLM arena.',
    description: 'A competitive multiplayer platform where developers battle by writing prompts to achieve specific outputs from various LLMs. Real-time evaluation and leaderboard tracking.',
    architecture: 'Next.js, Socket.io, OpenAI API, PostgreSQL',
    challenge: 'Achieving sub-100ms synchronized round timers and deterministic scoring across concurrent LLM token streams.',
    stack: ['Next.js', 'Socket.io', 'TypeScript', 'PostgreSQL', 'TailwindCSS'],
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
    imageAlt: 'Prompt Wars Arena dark mode abstract interface',
    hasLiveDemo: true,
    demoUrl: '#',
    githubUrl: 'https://github.com/parteekyadav/prompt-wars',
    metrics: [
      { label: 'Concurrent Users', value: '1,200+' },
      { label: 'Avg Battle Time', value: '90s' },
      { label: 'Evaluated Prompts', value: '45k+' }
    ],
    architectureDiagram: [
      'Players Matchmake via WebSocket Lobby',
      'Round starts with constrained objective (e.g. Jailbreak resistance / specific token length)',
      'Server-side prompt injection into isolated LLM execution sandbox',
      'Real-time semantic similarity and metric scoring',
      'Global ELO rating calculated and updated in PostgreSQL'
    ],
    keyHighlights: [
      'Custom rate limiter & prompt sanitization preventing malicious bypasses',
      'Server-sent events for instant leaderboard rank transitions',
      'Integrated dynamic AI judge for qualitative evaluation with strict schema output'
    ]
  },
  {
    id: 'proj-3',
    number: '03',
    title: 'Will-You',
    subtitle: 'Event planning & coordination platform.',
    description: 'A robust full-stack application for event lifecycle management. Features include ticketing, real-time analytics dashboards for organizers, and automated email workflows.',
    architecture: 'React, Node.js, Express, MongoDB, Stripe API',
    challenge: 'High-throughput concurrency handling during flash ticket sales drops with zero overselling.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Redis'],
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLC2dZRQGapyd_bPP9rhd7j-YC_B0wFcQ2XGmmudyhxbfvFe5-fZBedxFYt2rchrI8TDyg5iPWisbyEatuRoosxVJj5_nww8AegxbrrDa5UGIk36vbpsjEA_C4pKn2lvTzC7GjJpClZ25NMLzyMjpjVdpvt4HxL2dwSJXyt6vJfmqqOhOOT9bm9bUHJntJDdNNeyESQAeDsRjpIzuIuzJuTwOeWg3-mTEsZwycu3LnNAtzLCpqEkgWNA',
    imageAlt: 'Will-You Analytics and Dashboard dark mode screenshot',
    hasLiveDemo: true,
    demoUrl: '#',
    githubUrl: 'https://github.com/parteekyadav/will-you',
    metrics: [
      { label: 'Tickets Processed', value: '25,000+' },
      { label: 'Uptime', value: '99.98%' },
      { label: 'Checkout Latency', value: '< 450ms' }
    ],
    architectureDiagram: [
      'Event Discovery & Booking Flow (React SPA)',
      'Transactional Redis lock prevents inventory race conditions',
      'Stripe Payment Intent webhook verification',
      'Asynchronous ticket QR code generation & Cloudinary dispatch',
      'Real-time organizer analytics stream via MongoDB change streams'
    ],
    keyHighlights: [
      'Atomic inventory reservation with 8-minute TTL lock',
      'Automated batch email dispatch with dynamic QR check-in badges',
      'Interactive seat map with SVGs and optimized React memoization'
    ]
  }
];

export const SKILLS_LIST = [
  'Python',
  'TypeScript',
  'React',
  'Node.js',
  'PyTorch',
  'LangChain',
  'AWS',
  'Docker',
  'FastAPI',
  'Redis',
  'PostgreSQL',
  'Next.js',
  'TailwindCSS',
  'Git'
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    role: 'AI Engineer Intern',
    company: 'TechNova Solutions',
    period: '2023 - Present',
    description: 'Developed and deployed a custom RAG (Retrieval-Augmented Generation) pipeline for internal documentation, reducing information retrieval time by 40%. Implemented CI/CD pipelines for model evaluation and deployment.',
    technologies: ['Python', 'LangChain', 'OpenAI API', 'ChromaDB', 'FastAPI', 'Docker', 'GitHub Actions'],
    achievements: [
      'Engineered semantic chunking strategy improving retrieval precision by 28%',
      'Containerized evaluation benchmark measuring hallucination rates under automated tests',
      'Reduced enterprise search response time from minutes to 450ms across 100k+ documents'
    ]
  }
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'edu-1',
    degree: 'Dual Degree, Computer Science',
    institution: 'State University of Technology',
    period: 'Expected 2025',
    description: 'Focusing on Machine Learning architectures and Distributed Systems. Lead developer for the university\'s autonomous robotics club.',
    focusAreas: [
      'Deep Learning & Neural Networks',
      'Distributed Systems & Concurrency',
      'Autonomous Robotics Perception & SLAM',
      'Compiler Design & Systems Programming'
    ]
  }
];
