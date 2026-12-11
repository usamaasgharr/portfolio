import donutnv from './assets/images/donutnv-site.webp';
import greetaPhoto from './assets/images/greeta-photo.webp';
import franfinanceShot from './assets/images/franfinance-site.webp';
import scanshieldShot from './assets/images/scanshield-site.webp';
import mindrepShot from './assets/images/mindrep-site.webp';
import zelfi from './assets/images/zelfi.webp';
import bloominShot from './assets/images/bloominblinds-site.webp';

export const profile = {
  name: 'Usama Asghar',
  role: 'Full Stack Developer',
  location: 'Lahore, Pakistan',
  email: 'usama.asghar005@gmail.com',
  phone: '+92 308 0115026',
  phoneHref: 'tel:+923080115026',
  github: 'https://github.com/usamaasgharr',
  linkedin: 'https://www.linkedin.com/in/usamaasgharr/',
  // Your Calendly scheduling link, e.g. 'https://calendly.com/your-name/30min'.
  // While empty, the "Book a call" button falls back to an email.
  calendly: 'https://calendly.com/usama-asghar005/30min',
};

export const typedRoles = [
  'Full Stack Developer',
  'NestJS & Next.js Engineer',
  'AI Integrations Builder',
];

export const stats = [
  { value: '2+', label: 'Years of experience' },
  { value: '5+', label: 'Production projects' },
  { value: '10+', label: 'Third-party APIs integrated' },
];

export const about = [
  'I am a full-stack developer from Lahore who builds scalable web and mobile products end to end: Next.js and React front ends, NestJS, Node.js and Django backends, and the data layer in between.',
  'I care about clean architecture, secure authentication and dependable integrations with payments, accounting and AI APIs. Most of my recent work ships inside pnpm and Turborepo monorepos.',
];

export const experience = [
  {
    company: 'Scaylar Technologies',
    role: 'Software Engineer',
    period: 'May 2025 – Present',
    points: [
      'Architected and launched 5+ production projects across web and cross-platform mobile (React Native/Expo, Next.js, Django, NestJS) in pnpm + Turborepo monorepos.',
      'Built NestJS backends (REST APIs, TypeORM/PostgreSQL, Redis, role-based access control) with Stripe, Square, QuickBooks, Zoho and Twilio integrations; used Supabase where a managed backend fit.',
      'Integrated AI features via ChatGPT, Gemini and OpenRouter, using pgvector for RAG knowledge-base retrieval and AI-driven workflows.',
      'Designed complex database schemas and added Redis caching for fast data retrieval and responsive user experiences.',
    ],
  },
  {
    company: 'Micro Data Tech Solutions',
    role: 'Associate Software Engineer',
    period: 'Dec 2024 – May 2025',
    points: [
      'Worked as a MERN stack developer across multiple projects with relational and non-relational databases.',
      'Used React Query for data fetching and state management; added Redis caching to cut load times.',
      'Developed backend services with Node.js, Express.js and TypeScript.',
    ],
  },
];

export const education = {
  school: 'University of South Asia',
  degree: 'BS Computer Science',
  period: '2020 – 2024',
};

export const skills = [
  { group: 'Frontend', items: ['React.js', 'Next.js', 'React Native', 'Expo', 'TypeScript', 'Redux Toolkit', 'RTK Query', 'Tailwind CSS', 'ShadCN'] },
  { group: 'Backend', items: ['NestJS', 'Node.js', 'Express.js', 'Django REST', 'REST', 'GraphQL', 'RBAC', 'Supabase'] },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis', 'TypeORM', 'pgvector'] },
  { group: 'Cloud', items: ['AWS EC2', 'AWS S3', 'AWS RDS', 'Supabase'] },
  { group: 'AI & Integrations', items: ['ChatGPT', 'Gemini', 'OpenRouter', 'ElevenLabs', 'RAG', 'Stripe', 'Twilio', 'Square', 'QuickBooks', 'Zoho'] },
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python'] },
];

export const projects = [
  {
    title: 'MindRep',
    tag: 'Athlete development · Mobile + Web',
    link: 'https://mindrep.com/',
    art: 'mindrep',
    image: mindrepShot,
    summary:
      'Daily mental performance and NIL education platform for athletes aged 13–18, run from an admin CMS: knowledge-base-grounded AI generates curriculum and sessions that publish straight to the athlete mobile app.',
    stack: ['React Native', 'Expo', 'Next.js', 'Supabase', 'pgvector', 'RAG', 'Embeddings', 'LLMs', 'ElevenLabs', 'Zod', 'Zustand', 'Stripe'],
    highlights: [
      'Admin CMS is the single source of truth: everything authored and published there appears in the athlete mobile app (Expo), so the content team ships without developer involvement.',
      'Category-isolated knowledge bases: books are uploaded, synthesized, embedded and stored in pgvector, and each category retrieves only from its own knowledge base.',
      'Gamification in the iOS app, including a leaderboard, to keep athletes interested and practicing.',
      'In-app athlete chatbot: athletes can ask any question, and it answers only from the knowledge base, never from outside sources.',
      'Knowledge base creation: editors upload books, articles, slide decks or website links; large content is split by chapter or title, AI maps each section to the skills it supports (one book can feed several skills), and once an editor confirms the mapping it is stored and embedded.',
      'Course generation per skill: AI drafts an outline PDF (sessions, topics and durations) from that skill\'s knowledge base, a chatbot edits and regenerates it, and the owner approves it before any sessions are written.',
      'Team review: outlines and sessions go to the team in a feedback tab with threaded chat; a thread\'s feedback can be passed to the chatbot as written to make the change, and the thread is then marked resolved.',
      'Curriculum generation grounded purely on a category\'s knowledge base via RAG, followed by AI-generated sessions built from that curriculum, with audio scripts for each session and audio-driven practice sessions voiced through ElevenLabs.',
      'Built-in AI chatbots let editors revise curriculum and sessions conversationally, with every change versioned through a Draft → Preview → Published workflow.',
      'Turborepo monorepo with four apps: the iOS app (Expo), the Next.js admin CMS, an onboarding app with Stripe subscriptions and a teams app for managing teams and subscriptions; provider-abstracted LLM layer (Anthropic/OpenAI) and shared Zod schemas.',
      'Crisis safety protocol with automated referral, streak-based progression and a Free/Elite paywall.',
    ],
  },
  {
    title: "Bloomin' Blinds",
    tag: 'Franchise CRM · Dispatch',
    link: 'https://www.bloominblinds.com/',
    image: bloominShot,
    summary:
      "Franchise CRM and customer dispatch platform for Bloomin' Blinds that handles territory routing, corporate analytics, real-time appointment booking and Twilio-powered calling across franchise locations.",
    stack: ['TypeScript', 'Next.js', 'Django REST', 'Redis', 'Celery', 'Twilio', 'Stripe'],
    highlights: [
      'Territory routing sends each customer request to the right franchise, with corporate analytics dashboards across all locations.',
      'Public self-booking page: the customer\'s address is matched to the franchises covering that area and radius, and only the nearest one is notified, so no other franchise gets a false alert.',
      'Real-time appointment booking: Redis distributed locks cut booking conflicts under high concurrency by 80%.',
      'Stripe OAuth enables split-payment processing across individual franchise locations.',
      'Twilio calling with live call queues and online/offline status for each user; if a number is busy, the caller is held in the queue.',
      'Full call logs and call history for every call.',
      'Celery runs async processing and scheduled tasks.',
    ],
  },
  {
    title: 'Greeta.ai',
    tag: 'Self-serve SaaS',
    art: 'greeta',
    image: greetaPhoto,
    summary:
      'Automated SaaS that lets businesses instantly generate professional AI phone audio: IVR prompts and on-hold music.',
    stack: ['NestJS', 'Next.js 14', 'PostgreSQL', 'TypeORM', 'ElevenLabs', 'Apollo', 'FFmpeg', 'AWS S3', 'Stripe', 'Redis'],
    highlights: [
      'NestJS backend integrated with the ElevenLabs API for voice synthesis, with FFmpeg for server-side audio processing and watermarking.',
      'Role-based access control across organization, project and folder levels for enterprise workflows.',
      'Multi-tenant organizations: any company or user can create an organization, add members and invite them through in-app invitation links, and each organization works in its own isolated environment.',
      'Credit system: every character of a script costs one credit, and credits come from Stripe subscription plans (Basic, Pro and Enterprise) where bigger plans include more credits.',
      'Script-to-audio with optional background music mixed behind the voice; secure audio delivery through AWS S3 signed URLs.',
      'Next.js 14 front end with Zustand for script generation and audio previews.',
      'Automated outbound marketing: from just a company URL and a founder or manager email, Apollo gathers the company details, AI writes an audio script for that company\'s use case, the audio is generated, and the owner gets an email with a link to the marketing page to hear it.',
    ],
  },
  {
    title: 'FranFinance',
    tag: 'Signarama · Fintech',
    link: 'https://signarama.com/',
    art: 'franfinance',
    image: franfinanceShot,
    summary:
      'Financial platform for Signarama franchises that securely connects QuickBooks and Xero to compare performance across locations.',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'GraphQL', 'Next.js', 'OAuth', 'OpenAI'],
    highlights: [
      'OAuth pipelines to QuickBooks and Xero for automated retrieval of statements, transactions and charts of accounts.',
      'Scalable MongoDB architecture and Next.js dashboards comparing franchises, surfacing top and underperforming locations.',
      'Confidential by design: a franchise\'s financials are visible to another only after they agree to share, and can then be compared over any period on P&L, expenses, wages, purchases and in-house sales.',
      'AI-driven insights that turn raw transactions into actionable recommendations.',
    ],
  },
  {
    title: 'DonutNV',
    tag: 'CRM & Booking',
    link: 'https://donutnv.com/',
    image: donutnv,
    summary:
      'CRM and public booking portal for DonutNV franchises covering bookings, menus, stock and operating hours.',
    stack: ['Next.js', 'Tailwind CSS', 'Django REST', 'Celery', 'Square API', 'Google Maps'],
    highlights: [
      'Public booking portal with time-zone-aware scheduling and dynamic franchise assignment through Google Maps.',
      'Nearest-franchise matching: franchises are filtered by the area and radius they cover, the nearest one is picked automatically, and only that franchise is notified, so no other franchise gets a false alert.',
      'Square integration for menu management, stock sync and a split payment flow (50% at booking, 50% after the event).',
      'Automatic invoice generation and franchisor dashboards for bookings, fleet schedules and menus.',
    ],
  },
  {
    title: 'ScanShield',
    tag: 'AI roof inspection · SaaS',
    link: 'https://www.scanshield.ai/',
    art: 'scanshield',
    image: scanshieldShot,
    summary:
      'AI roof inspection software for contractors: roof photos go into a Photo Vault, AI finds the damage, and ScanShield builds a Roof Score and a professional report to share with homeowners and adjusters.',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'WebSockets', 'OpenRouter'],
    highlights: [
      'AI damage detection for hail impacts, missing shingles, wind damage, granule loss, exposed fasteners and damaged accessories.',
      'Photo Vault: photos are stored once, a contractor or homeowner chooses which ones to analyze, and new reports can be made later from the same photos.',
      'Professional reports with AI findings, shareable with team members, homeowners and adjusters.',
      'Roof Score: a plain damage score that helps homeowners understand the state of their roof.',
      'NestJS API on PostgreSQL, with AI models reached through OpenRouter and WebSockets for real-time updates.',
    ],
  },
  {
    title: 'Zelfi',
    tag: 'Crypto dashboard',
    image: zelfi,
    summary:
      'Real-time crypto dashboard on the CoinGecko API with price changes, market cap, volume, search and pagination.',
    stack: ['React', 'Tailwind CSS', 'Context API', 'CoinGecko API'],
    link: 'https://zelfi.netlify.app/',
    highlights: [],
  },
];

// Stock photos used on project cards (all under the Unsplash License).
export const photoCredits = [
  { name: 'dlxmedia.hu', url: 'https://unsplash.com/photos/a-close-up-of-a-microphone-with-a-light-in-the-background-mWghYOJ8i1I' },
];
