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
    role: 'Solo full-stack developer: iOS app, web apps and backend.',
    links: [
      { label: 'View on the App Store', url: 'https://apps.apple.com/us/app/mindrep-athlete-development/id6783384106' },
      { label: 'Visit mindrep.com', url: 'https://mindrep.com/' },
    ],
    tiles: [
      { value: '4 apps', label: 'in one Turborepo monorepo' },
      { value: 'Live', label: 'on the iOS App Store' },
      { value: 'Solo', label: 'iOS, web and backend' },
    ],
    problem: [
      'Athletes aged 13–18 need consistent mental-performance and NIL education, but a content team cannot ship daily programs if every change needs a developer.',
      'Anything AI-generated also has to stay grounded in the right source material and be safe for teenagers.',
    ],
    built: [
      'A Turborepo monorepo with four apps: the published iOS app for athletes, an admin CMS for editors, an onboarding app where people sign up and subscribe through Stripe, and a teams app for managing teams and their subscriptions.',
      'The CMS is the single source of truth, so what editors publish appears in the app without any developer involvement.',
    ],
    decisions: [
      {
        title: 'Category-isolated knowledge bases',
        body: 'Books are embedded into pgvector and each category retrieves only from its own knowledge base, so generated curriculum stays on topic.',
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
    role: 'Solo full-stack developer: web app and backend.',
    links: [{ label: "Visit Bloomin' Blinds", url: 'https://www.bloominblinds.com/' }],
    note: 'The platform itself is private, so there is no product gallery. The request journey below shows how a call moves through it.',
    tiles: [
      { value: '80%', label: 'fewer booking conflicts' },
      { value: 'Solo', label: 'web app and backend' },
    ],
    problem: [
      'A franchise network needs every customer request to reach the right location, appointments that cannot be double-booked, calls that never get lost, and payments split correctly between locations.',
      'Corporate also needs visibility across all of it.',
    ],
    built: [
      'A CRM and dispatch platform with Next.js and TypeScript on the front and Django REST on the back. It handles territory routing, real-time appointment booking and corporate analytics across locations.',
      'Calls run through Twilio with live queues, online/offline status for each user, call holding when a number is busy, and full call logs and history. Celery handles async work and scheduling.',
    ],
    decisions: [
      {
        title: 'Redis distributed locks on booking slots',
        body: 'They cut booking conflicts under high concurrency by 80%.',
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
    role: 'Solo full-stack developer: web app and backend.',
    links: [],
    tiles: [
      { value: 'Multi-tenant', label: 'isolated organizations' },
      { value: '1 URL + 1 email', label: 'in, a personalized audio pitch out' },
      { value: 'Solo', label: 'web app and backend' },
    ],
    problem: [
      'Businesses want professional IVR prompts and on-hold audio without hiring voice talent or booking a studio.',
      'The product also needs team workspaces that never leak into each other, and its own marketing has to scale without manual work.',
    ],
    built: [
      'A NestJS backend with a Next.js 14 front end. ElevenLabs does the voice, FFmpeg handles mixing and watermarking, and AWS S3 signed URLs deliver the audio. Billing is credit-based on Stripe.',
    ],
    decisions: [
      {
        title: 'Organizations as isolated environments',
        body: 'Anyone can create an organization and invite members through in-app links. Role-based access applies at organization, project and folder levels.',
      },
      {
        title: 'A fully automated outreach engine',
        body: 'A company URL and a founder’s email go in. Apollo gathers the company details, AI writes an audio script for that company’s use case, ElevenLabs generates the audio, and an email sends the owner a link to the marketing page.',
      },
    ],
  },
];

export const caseStudyFor = (title) => CASE_STUDIES.find((c) => c.project === title);
export const caseStudyBySlug = (slug) => CASE_STUDIES.find((c) => c.slug === slug);
