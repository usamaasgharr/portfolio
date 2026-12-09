import {
  SiAmazons3,
  SiExpo,
  SiGooglemaps,
  SiGraphql,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiCelery,
  SiDjango,
  SiQuickbooks,
  SiReact,
  SiSquare,
  SiStripe,
  SiSupabase,
  SiZoho,
} from 'react-icons/si';
import { FiDatabase, FiFileText, FiFilm, FiLayers, FiMic, FiTrendingUp } from 'react-icons/fi';

/**
 * One scenario per project: a request travelling through that project's real architecture.
 * `node` is an index into `nodes`; `ms` is an illustrative step time; `response` marks the way back.
 * `project` must match a title in data.js so the stack chips can be pulled from there.
 */
export const FLOWS = [
  {
    project: 'MindRep',
    scenario: 'An editor generates a curriculum in the CMS, and an athlete opens it on their phone.',
    nodes: [
      { label: 'Admin CMS', sub: 'Next.js', icon: SiNextdotjs },
      { label: 'Knowledge base', sub: 'pgvector · per category', icon: FiDatabase },
      { label: 'LLM layer', sub: 'provider-abstracted', icon: SiOpenai },
      { label: 'Versioned store', sub: 'Supabase Postgres', icon: SiSupabase },
      { label: 'Audio sessions', sub: 'ElevenLabs', icon: FiMic },
      { label: 'Athlete app', sub: 'Expo · React Native', icon: SiExpo },
    ],
    steps: [
      { node: 0, ms: 18, title: 'Editor asks for a curriculum', log: 'POST /curriculum/generate', caption: 'In the admin CMS an editor picks a category and asks for a curriculum. The CMS is the single source of truth for everything the app shows.' },
      { node: 1, ms: 42, title: "Retrieve from that category's knowledge base", log: 'pgvector.search(category, k=8)', caption: 'The query is embedded and searched only inside the category’s isolated knowledge base: books that were uploaded, synthesised and embedded earlier.' },
      { node: 2, ms: 1400, title: 'Ground the LLM on what was retrieved', log: 'llm.generate(curriculum → sessions)', caption: 'A provider-abstracted LLM layer drafts the curriculum purely from the retrieved material, then generates the sessions from that curriculum.' },
      { node: 3, ms: 26, title: 'Save a versioned draft', log: 'INSERT version v1 status=draft', caption: 'Everything lands as a draft. Editors refine it through the built-in chatbots, and every change is a new version: Draft → Preview → Published.' },
      { node: 4, ms: 780, title: 'Voice the practice sessions', log: 'elevenlabs.tts(session)', caption: 'Audio-driven practice sessions are narrated with ElevenLabs when the content is published.' },
      { node: 5, ms: 64, response: true, title: 'Athlete opens it on mobile', log: 'GET /sessions/today → 200', caption: 'The Expo app syncs the published version, so what the CMS publishes is exactly what the athlete sees.' },
    ],
  },
  {
    project: 'Greeta.ai',
    scenario: 'A customer turns a script into a professional phone greeting.',
    nodes: [
      { label: 'Web app', sub: 'Next.js 14 · Zustand', icon: SiNextdotjs },
      { label: 'API', sub: 'NestJS · RBAC', icon: SiNestjs },
      { label: 'Credits', sub: 'Stripe billing', icon: SiStripe },
      { label: 'Voice synthesis', sub: 'ElevenLabs', icon: FiMic },
      { label: 'Audio pipeline', sub: 'FFmpeg', icon: FiFilm },
      { label: 'Storage', sub: 'AWS S3', icon: SiAmazons3 },
    ],
    steps: [
      { node: 0, ms: 12, title: 'Customer submits a script', log: 'POST /greetings', caption: 'The Next.js app sends the script and chosen voice to the API, with live audio previews handled in Zustand state.' },
      { node: 1, ms: 22, title: 'Authenticate and check permissions', log: 'guard: org → project → folder', caption: 'NestJS verifies the user and applies role-based access control at organisation, project and folder level.' },
      { node: 2, ms: 140, title: 'Check and deduct credits', log: 'credits.consume(1)', caption: 'Billing is credit based and built on Stripe, so a request only continues when the customer has credits.' },
      { node: 3, ms: 1900, title: 'Synthesise the voice', log: 'elevenlabs.tts(script)', caption: 'The NestJS backend calls the ElevenLabs API for voice synthesis.' },
      { node: 4, ms: 620, title: 'Process and watermark the audio', log: 'ffmpeg -i voice.mp3 …', caption: 'FFmpeg runs on the server to mix, process and watermark the audio before it is released.' },
      { node: 5, ms: 90, title: 'Store it and issue a signed URL', log: 's3.putObject → signedUrl', caption: 'The file is stored in S3 and delivered through short-lived signed URLs.' },
      { node: 0, ms: 30, response: true, title: 'Preview plays in the app', log: '200 OK { audioUrl }', caption: 'The app gets the signed URL back and the customer can play the greeting immediately.' },
    ],
  },
  {
    project: 'FranFinance',
    scenario: 'A franchise owner connects their books and compares locations.',
    nodes: [
      { label: 'Dashboard', sub: 'Next.js', icon: SiNextdotjs },
      { label: 'API', sub: 'Node · GraphQL', icon: SiGraphql },
      { label: 'Accounting', sub: 'QuickBooks · Xero · OAuth', icon: SiQuickbooks },
      { label: 'Data store', sub: 'MongoDB', icon: SiMongodb },
      { label: 'Insights', sub: 'OpenAI', icon: SiOpenai },
    ],
    steps: [
      { node: 0, ms: 15, title: 'Owner connects their accounting', log: 'mutation connectAccounting', caption: 'From the Next.js dashboard the owner starts the connection to QuickBooks or Xero.' },
      { node: 1, ms: 28, title: 'GraphQL starts the OAuth flow', log: 'resolver → oauth.authorize()', caption: 'The Node and GraphQL API handles the OAuth handshake securely and stores the tokens.' },
      { node: 2, ms: 920, title: 'Pull statements and transactions', log: 'GET /reports, /transactions', caption: 'Automated retrieval of financial statements, transactions and charts of accounts.' },
      { node: 3, ms: 54, title: 'Normalise and store', log: 'bulkWrite(franchise_id)', caption: 'A scalable MongoDB schema keeps every franchise comparable across locations.' },
      { node: 4, ms: 1300, title: 'Turn numbers into recommendations', log: 'openai.insights(transactions)', caption: 'AI turns raw transactions into actionable recommendations for each location.' },
      { node: 0, ms: 20, response: true, title: 'Dashboard compares locations', log: '200 OK { topLocations }', caption: 'Charts show top and under-performing franchises side by side.' },
    ],
  },
  {
    project: 'DonutNV',
    scenario: 'A customer books a donut truck for an event.',
    nodes: [
      { label: 'Booking portal', sub: 'Next.js · Tailwind', icon: SiNextdotjs },
      { label: 'API', sub: 'Django REST', icon: SiDjango },
      { label: 'Franchise match', sub: 'Google Maps', icon: SiGooglemaps },
      { label: 'Payments & menu', sub: 'Square API', icon: SiSquare },
      { label: 'Background jobs', sub: 'Celery', icon: SiCelery },
    ],
    steps: [
      { node: 0, ms: 14, title: 'Customer picks a time and place', log: 'POST /bookings', caption: 'The public booking portal collects the event details in the customer’s own time zone.' },
      { node: 1, ms: 31, title: 'Validate the schedule', log: 'tz-aware availability check', caption: 'Django REST checks fleet schedules and operating hours with time-zone aware scheduling.' },
      { node: 2, ms: 210, title: 'Assign the nearest franchise', log: 'maps.distance(franchises)', caption: 'Google Maps picks the right franchise automatically from the event location.' },
      { node: 3, ms: 480, title: 'Take the deposit', log: 'square.charge(50%)', caption: 'Square handles the split payment, 50% at booking and 50% after the event, and keeps menus and stock in sync.' },
      { node: 4, ms: 70, title: 'Generate the invoice', log: 'celery.send_task(invoice)', caption: 'Celery builds the invoice and notifications in the background so the response stays fast.' },
      { node: 0, ms: 18, response: true, title: 'Booking confirmed', log: '201 Created', caption: 'The customer gets confirmation while the franchisor dashboard updates bookings and schedules.' },
    ],
  },
  {
    project: 'ScanShield',
    scenario: 'A homeowner books a roof inspection and gets an AI damage report.',
    nodes: [
      { label: 'Booking site', sub: 'React · Next.js', icon: SiNextdotjs },
      { label: 'API', sub: 'Node.js', icon: SiNodedotjs },
      { label: 'Location', sub: 'Google Maps', icon: SiGooglemaps },
      { label: 'Scheduling', sub: 'Zoho Booking', icon: SiZoho },
      { label: 'Damage analysis', sub: 'Custom ChatGPT model', icon: SiOpenai },
      { label: 'Report', sub: 'Structured PDF', icon: FiFileText },
    ],
    steps: [
      { node: 0, ms: 12, title: 'Homeowner enters their address', log: 'POST /inspections', caption: 'The site looks the home up on a map and starts a booking.' },
      { node: 1, ms: 24, title: 'API validates and routes', log: 'lookup(lat, lng)', caption: 'The Node API resolves the location and assigns an inspector by geolocation.' },
      { node: 2, ms: 160, title: 'Resolve coordinates', log: 'geocode(address)', caption: 'Google Maps provides the latitude and longitude used for assignment.' },
      { node: 3, ms: 340, title: 'Book the inspection', log: 'zoho.book(lat, lng)', caption: 'The Zoho Booking API schedules the visit automatically from those coordinates.' },
      { node: 4, ms: 2100, title: 'Analyse the roof photos', log: 'openai.vision(photos[])', caption: 'Uploaded photos are analysed by a custom-trained ChatGPT model to find damage.' },
      { node: 5, ms: 450, title: 'Build the PDF report', log: 'render(report.pdf)', caption: 'The findings are turned into a structured PDF damage report.' },
      { node: 0, ms: 20, response: true, title: 'Report appears for the homeowner', log: '200 OK { reportUrl }', caption: 'The homeowner and inspector both get the finished report.' },
    ],
  },
  {
    project: 'Zelfi',
    scenario: 'A visitor browses live crypto prices.',
    nodes: [
      { label: 'Dashboard', sub: 'React · Tailwind', icon: SiReact },
      { label: 'App state', sub: 'Context API', icon: FiLayers },
      { label: 'Market data', sub: 'CoinGecko API', icon: FiTrendingUp },
    ],
    steps: [
      { node: 0, ms: 8, title: 'Visitor searches or pages', log: 'onSearch("btc")', caption: 'The React dashboard captures the search term and page number.' },
      { node: 1, ms: 4, title: 'State decides what to fetch', log: 'dispatch(fetchCoins)', caption: 'Context API keeps search, pagination and loading state in one place.' },
      { node: 2, ms: 380, title: 'CoinGecko returns market data', log: 'GET /coins/markets', caption: 'Live price changes, market cap and volume come back from the CoinGecko API.' },
      { node: 0, ms: 10, response: true, title: 'Table re-renders', log: 'render(coins)', caption: 'The dashboard updates instantly with the new results.' },
    ],
  },
];
