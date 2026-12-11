/**
 * Long-form case studies for the projects that deserve a page of their own.
 * `project` must match a title in data.js: the stack, highlights and journey are pulled from there.
 * Only state things that are true: no figure here unless it was confirmed.
 */
export const CASE_STUDIES = [
  {
    slug: 'mindrep',
    project: 'MindRep',
    eyebrow: 'Athlete development · iOS + Web',
    tagline:
      'Daily mental-performance and NIL education for athletes aged 13–18, delivered through an iOS app, an admin CMS, an onboarding app and a teams app.',
    role: 'Solo Full-Stack Developer: iOS app, web apps and backend.',
    links: [
      { label: 'View on the App Store', url: 'https://apps.apple.com/us/app/mindrep-athlete-development/id6783384106' },
      { label: 'Visit mindrep.com', url: 'https://mindrep.com/' },
    ],
    tiles: [
      { value: '4 Apps', label: 'In one Turborepo monorepo' },
      { value: 'Live', label: 'On the iOS App Store' },
      { value: 'Solo', label: 'iOS, web and backend' },
    ],
    problem: [
      'Athletes aged 13–18 need consistent mental-performance and NIL education, but a content team cannot ship daily programs if every change needs a developer.',
      'Anything AI-generated also has to stay grounded in the right source material and be safe for teenagers.',
      'The team’s original workflow was a scattered content studio. Books lived in Google Drive, which was connected to Claude Desktop. Someone uploaded a book to Drive, pulled it into Claude Desktop, generated an outline, uploaded it to the content portal by hand, and then told the team. When the team asked for changes, the author went back to Claude, edited, re-uploaded and informed everyone again. Sessions went through the same loop.',
      'Every step was manual and lived in a different tool, so nothing was tracked in one place, feedback was easy to lose, and each revision cost another round of copying and messaging.',
    ],
    built: [
      'A Turborepo monorepo with four apps: the published iOS app for athletes, an admin CMS for editors, an onboarding app where people sign up and subscribe through Stripe, and a teams app for managing teams and their subscriptions.',
      'The CMS is the single source of truth, so what editors publish appears in the app without any developer involvement.',
      'The iOS app also keeps athletes engaged with gamification, including a leaderboard, so they stay interested and come back to their daily practice.',
      'Athletes can also ask the in-app chatbot any question. It answers only from the knowledge base and nothing from outside, so the answers stay grounded in the source material.',
      'Each category, such as mental performance, holds several skills, for example Own Your Inner Voice or Build Grounded Confidence. Editors build a category’s knowledge base by uploading books, articles, slide decks or website links. Large content is split by chapter or title, AI synthesizes it and decides which section helps which skill, since one book can support several skills, and the section is synthesized for that skill. The editor confirms the mapping, and only then are the mapping and content saved and the embeddings generated.',
      'Once a knowledge base exists, AI generates a course for every skill from that skill’s own knowledge base. It starts with an outline, delivered as a PDF with everything about the course: how many sessions there are, what each one teaches and how long each takes. An AI chatbot edits the outline and regenerates the PDF, for example to limit the course to six sessions or to change a subject.',
      'When the owner finalizes the outline, it goes to the team for review in a feedback tab, where people chat in threads. A thread’s feedback can be passed to the chatbot exactly as written to make the change, and the thread is then marked resolved. After the outline is approved, AI generates the athlete sessions, which go through the same chatbot, team review and approval. Each session includes an audio script, and the audio is generated with ElevenLabs.',
    ],
    decisions: [
      {
        title: 'Category-isolated knowledge bases',
        body: 'Books are embedded into pgvector and each category retrieves only from its own knowledge base, so generated curriculum stays on topic.',
      },
      {
        title: 'AI maps, an editor confirms',
        body: 'AI decides which chapter belongs to which skill, but nothing is stored or embedded until an editor confirms the mapping, so a wrong match never reaches the knowledge base.',
      },
      {
        title: 'Outline first, as a PDF',
        body: 'Every course starts as an outline covering the number of sessions, what each teaches and how long each takes, so the owner approves the plan before any session is written.',
      },
      {
        title: 'Feedback becomes edits',
        body: 'Reviewers chat in threads in a feedback tab. A thread’s feedback goes to the chatbot exactly as written to make the change, and the thread is then marked resolved.',
      },
      {
        title: 'The same review loop for sessions',
        body: 'Outlines and sessions both go through chatbot editing, team review and approval, so nothing reaches an athlete without sign-off.',
      },
      {
        title: 'A provider-abstracted LLM layer',
        body: 'Anthropic and OpenAI sit behind one interface, so a provider can be swapped without touching the rest of the product.',
      },
      {
        title: 'Versioned publishing',
        body: 'Every change moves through Draft → Preview → Published, so editors can revise safely, including through the built-in chatbots.',
      },
      {
        title: 'Shared Zod schemas',
        body: 'All four apps validate against the same schemas, so the API contract cannot drift between them.',
      },
    ],
  },
  {
    slug: 'bloomin-blinds',
    project: "Bloomin' Blinds",
    eyebrow: 'Franchise CRM · Dispatch',
    tagline:
      'A franchise CRM and customer dispatch platform: territory routing, real-time booking, Twilio call queues and split payments across locations.',
    role: 'Solo Full-Stack Developer: web app and backend.',
    links: [{ label: "Visit Bloomin' Blinds", url: 'https://www.bloominblinds.com/' }],
    note: 'The platform itself is private, so there is no product gallery. The request journey below shows how a call moves through it.',
    tiles: [
      { value: '80%', label: 'Fewer booking conflicts' },
      { value: 'Solo', label: 'Web app and backend' },
    ],
    problem: [
      'A franchise network needs every customer request to reach the right location, appointments that cannot be double-booked, calls that never get lost, and payments split correctly between locations.',
      'Corporate also needs visibility across all of it.',
      'Customers can also book an appointment themselves on a public booking page. Each franchise covers a specific area and radius, so a request has to reach the right franchise. Sending every booking to every franchise would mean general messages and false alerts for all of them.',
    ],
    built: [
      'A CRM and dispatch platform with Next.js and TypeScript on the front and Django REST on the back. It handles territory routing, real-time appointment booking and corporate analytics across locations.',
      'Calls run through Twilio with live queues, online/offline status for each user, call holding when a number is busy, and full call logs and history. Celery handles async work and scheduling.',
      'A public booking page lets customers book on their own. They choose an address, the platform filters the franchises that operate in that area and radius, and the algorithm picks the nearest one. Only that franchise is notified.',
    ],
    decisions: [
      {
        title: 'Redis distributed locks on booking slots',
        body: 'They cut booking conflicts under high concurrency by 80%.',
      },
      {
        title: 'Notify only the nearest franchise',
        body: 'Franchises are filtered by area and radius, the nearest one is detected automatically, and only that franchise is informed, so no other franchise gets a false alert.',
      },
      {
        title: 'Stripe OAuth per franchise',
        body: 'Each franchise location receives its own share of a split payment.',
      },
      {
        title: 'A queue with live agent status',
        body: 'Instead of ringing a fixed number, callers wait in a queue when the number is busy, so calls are not dropped.',
      },
    ],
  },
  {
    slug: 'greeta-ai',
    project: 'Greeta.ai',
    eyebrow: 'Self-serve SaaS',
    tagline:
      'Turns a script into professional phone audio, with isolated team workspaces and an automated outbound marketing engine.',
    role: 'Solo Full-Stack Developer: web app and backend.',
    links: [],
    tiles: [
      { value: 'Multi-tenant', label: 'Isolated organizations' },
      { value: '1 URL + 1 Email', label: 'Go in, a personalized audio pitch comes out' },
      { value: 'Solo', label: 'Web app and backend' },
    ],
    problem: [
      'Businesses want professional IVR prompts and on-hold audio without hiring voice talent or booking a studio.',
      'The product also needs team workspaces that never leak into each other, and its own marketing has to scale without manual work.',
    ],
    built: [
      'A NestJS backend with a Next.js 14 front end. ElevenLabs does the voice, FFmpeg handles mixing and watermarking, and AWS S3 signed URLs deliver the audio. Billing is credit-based on Stripe.',
      'Users write a script and generate audio from it, and can put music behind the audio. Every character of the script costs one credit. Credits come from subscription plans, Basic, Pro and Enterprise, and bigger plans give more credits for the money.',
    ],
    decisions: [
      {
        title: 'Organizations as isolated environments',
        body: 'Anyone can create an organization and invite members through in-app links. Role-based access applies at organization, project and folder levels.',
      },
      {
        title: 'One credit per character',
        body: 'Each character of a script costs one credit, so the price follows exactly what a customer generates. A request only continues when the account has enough credits, and Stripe plans (Basic, Pro, Enterprise) top them up.',
      },
      {
        title: 'A fully automated outreach engine',
        body: 'A company URL and a founder’s email go in. Apollo gathers the company details, AI writes an audio script for that company’s use case, ElevenLabs generates the audio, and the owner gets an email with a link to the marketing page.',
      },
    ],
  },
  {
    slug: 'franfinance',
    project: 'FranFinance',
    eyebrow: 'Franchise fintech · Signarama',
    tagline:
      'A confidential benchmarking platform for Signarama franchises: connect QuickBooks or Xero, agree to share data with other franchises, then compare P&L, expenses, wages and sales.',
    role: 'Solo Full-Stack Developer: web app and backend.',
    links: [{ label: 'Visit Signarama', url: 'https://signarama.com/' }],
    note: 'The platform handles confidential financial records, so there is no product gallery. The request journey below shows how a franchise connects its books and compares locations.',
    tiles: [
      { value: '2', label: 'Accounting platforms: QuickBooks and Xero' },
      { value: 'Agreement-gated', label: 'Data sharing between franchises' },
      { value: 'Solo', label: 'Web app and backend' },
    ],
    problem: [
      'Signarama has many franchises, each owned by an individual and each keeping its own books in QuickBooks or Xero. The owners want to compare their financial performance, but financial records are highly confidential.',
      'Franchises only share their numbers once they have agreed to it, under a kind of NDA. So the platform has to keep every franchise’s data private while still allowing comparison between those that have agreed to share.',
    ],
    built: [
      'A Next.js dashboard on a Node.js and Express GraphQL API with MongoDB. Each franchise connects its own QuickBooks or Xero account through OAuth, and the platform pulls statements, transactions and charts of accounts automatically.',
      'Franchises that have agreed to share can compare their records over any period. Formulas run on P&L statements, expenses and more, and show which franchise is doing best on expenses, wages, purchases and in-house sales. OpenAI turns raw transactions into recommendations.',
    ],
    decisions: [
      {
        title: 'Access follows agreements',
        body: 'A franchise’s financial data is private by default. Another franchise can see it only once the two have agreed to share, which mirrors the contract they sign.',
      },
      {
        title: 'OAuth connections, not shared credentials',
        body: 'Each franchise links its own QuickBooks or Xero account, and the data is retrieved automatically from there.',
      },
      {
        title: 'Formulas over a chosen period',
        body: 'Comparisons run on P&L statements, expenses and similar records for a specific period, so franchises are measured like for like.',
      },
      {
        title: 'One comparable data model',
        body: 'A scalable MongoDB schema keeps every franchise’s records comparable across locations, whichever accounting platform they use.',
      },
    ],
  },
  {
    slug: 'donutnv',
    project: 'DonutNV',
    eyebrow: 'CRM & Booking · Franchise',
    tagline:
      'A CRM and public booking portal for DonutNV franchises: event bookings that reach only the nearest franchise, Square-powered menus, stock and split payments, and franchisor dashboards.',
    role: 'Solo Full-Stack Developer: web app and backend.',
    links: [{ label: 'Visit DonutNV', url: 'https://donutnv.com/' }],
    tiles: [
      { value: '1 Franchise', label: 'Notified per booking: the nearest one' },
      { value: '50 / 50', label: 'Split payment: at booking and after the event' },
      { value: 'Solo', label: 'Web app and backend' },
    ],
    problem: [
      'Customers book a donut truck for their events through a public booking portal. DonutNV is a franchise network, and every franchise covers a specific area and radius, so each booking has to reach the right franchise and nobody else.',
      'Sending every booking to every franchise would mean general messages and false alerts for all of them. Bookings also have to respect each franchise’s schedule and operating hours, keep menus and stock in sync, and split payment between booking and the event.',
    ],
    built: [
      'A Next.js and Tailwind CSS front end on a Django REST backend. The public booking portal collects the event details in the customer’s own time zone, and scheduling is time-zone aware.',
      'The customer chooses an address, the platform filters the franchises that operate in that area and radius, and the nearest one is assigned automatically through Google Maps. Only that franchise is notified.',
      'Square handles menu management, stock sync and the split payment. Celery builds invoices and notifications in the background, and franchisor dashboards show bookings, fleet schedules and menus.',
    ],
    decisions: [
      {
        title: 'Notify only the nearest franchise',
        body: 'Franchises are filtered by area and radius, the nearest one is detected automatically, and only that franchise is informed, so no other franchise gets a false alert.',
      },
      {
        title: 'Time-zone-aware scheduling',
        body: 'Bookings are taken in the customer’s own time zone and checked against fleet schedules and operating hours.',
      },
      {
        title: 'Split payment through Square',
        body: 'Payment is split, 50% at booking and 50% after the event, while Square also keeps menus and stock in sync.',
      },
      {
        title: 'Invoices and notifications in the background',
        body: 'Celery builds invoices and notifications asynchronously, so the booking response stays fast.',
      },
    ],
  },
  {
    slug: 'scanshield',
    project: 'ScanShield',
    eyebrow: 'AI roof inspection · SaaS',
    tagline:
      'AI roof inspection software for contractors: upload the roof photos, let AI find the damage, and share a professional report with homeowners and adjusters.',
    role: 'Solo Full-Stack Developer: web app and backend.',
    links: [{ label: 'Visit ScanShield', url: 'https://www.scanshield.ai/' }],
    tiles: [
      { value: 'Roof Score', label: 'A plain damage score for homeowners' },
      { value: 'Minutes', label: 'From roof photos to a professional report' },
      { value: 'Solo', label: 'Web app and backend' },
    ],
    problem: [
      'A roof inspection produces a lot of photos. The hard part is not taking them: it is organizing them, identifying the damage, documenting the findings and writing a report that homeowners and insurers can follow.',
      'Contractors lose hours to that paperwork, and homeowners who cannot see what is wrong with their roof are slow to trust the recommendation.',
    ],
    built: [
      'A Next.js web app on a NestJS API with PostgreSQL. Contractors upload photos to a Photo Vault and choose which ones to analyze, and AI models reached through OpenRouter look for the damage.',
      'ScanShield turns the findings into a Roof Score and a professional report that can be shared with team members, homeowners or adjusters. WebSockets keep the app updated in real time while the analysis runs.',
    ],
    decisions: [
      {
        title: 'A Photo Vault, not one-off uploads',
        body: 'Photos are stored once and stay searchable, so a new report can be made later from photos that are already there.',
      },
      {
        title: 'Analyze only the photos that matter',
        body: 'The contractor or homeowner selects the specific images for AI analysis, so each report covers what is relevant.',
      },
      {
        title: 'OpenRouter for the AI models',
        body: 'The analysis goes through OpenRouter, a single gateway to the models, so the product is not tied to one model.',
      },
      {
        title: 'Real-time updates over WebSockets',
        body: 'Progress and findings reach the app as they happen, so nobody waits on a blank screen.',
      },
      {
        title: 'A plain Roof Score',
        body: 'One score summarizes the damage in a way a homeowner understands at a glance, next to the detailed findings.',
      },
    ],
  },
];

export const caseStudyFor = (title) => CASE_STUDIES.find((c) => c.project === title);
export const caseStudyBySlug = (slug) => CASE_STUDIES.find((c) => c.slug === slug);
