import heroWallpaper from '../assets/lake-kawaguchi-mt-fuji.webp'
import hkNightWallpaper from '../assets/archive/hong-kong-night.webp'
import aboutPortrait from '../assets/emmanuel-dumitrache.jpg'
import kairoIcon from '../assets/kairo-icon.webp'
import kairoPreview from '../assets/kairo-preview.webp'
import kairoChart from '../assets/kairo-chart.webp'
import qonquer3Icon from '../assets/qonquer3-icon.webp'
import qonquer3Preview from '../assets/qonquer3-preview.webp'
import qonquer3Armory from '../assets/qonquer3-armory.webp'
import agentRankingIcon from '../assets/agentranking-icon.webp'
import agentRankingPreview from '../assets/agentranking-preview.webp'
import paydlyIcon from '../assets/paydly-icon.svg'
import paydlyPreview from '../assets/paydly-preview.webp'
import jlptbuddyIcon from '../assets/jlptbuddy-icon.webp'
import jlptbuddyPreview from '../assets/jlptbuddy-preview.webp'
import jlptbuddyIos from '../assets/jlptbuddy-ios.webp'
import nihongoLogo from '../assets/nihongo-logo.webp'
import nihongoRichMenu from '../assets/nihongo-richmenu.webp'

export type ProjectCategory = 'ai' | 'systems' | 'saas'

export type ProjectGalleryItem = {
  label: string
  src: string
  caption: string
}

export type ProjectMetric = {
  label: string
  value: string
}

export type Project = {
  id: number
  slug: string
  title: string
  cardTitle?: string
  shortPitch: string
  category: ProjectCategory
  isLive?: boolean
  anchorX: number
  anchorY: number
  thumbnail: string
  year: string
  location: string
  format: string
  tags: string[]
  description: string[]
  kind: 'software'
  themeGradient: string
  accentColor: string
  previewImage: string
  gallery?: ProjectGalleryItem[]
  metrics?: ProjectMetric[]
  githubUrl?: string
  repoName?: string
  role: string
  stack: string[]
  highlights: string[]
  subtitle: string
  statusLabel: string
  platform: string
  sourceLabel: string
  liveUrl?: string
  liveLabel?: string
  secondaryLiveUrl?: string
  secondaryLiveLabel?: string
  previewLabel: string
  previewBadge?: string
  previewCaption: string
}

export type Wallpaper = {
  id: 'fuji' | 'hk'
  name: string
  location: string
  src: string
}

export const WALLPAPERS: readonly Wallpaper[] = [
  {
    id: 'fuji',
    name: 'Mt. Fuji Dawn',
    location: 'Lake Kawaguchi',
    src: heroWallpaper,
  },
  {
    id: 'hk',
    name: 'Victoria Night',
    location: 'Hong Kong',
    src: hkNightWallpaper,
  },
] as const

export const HERO_IMAGE = heroWallpaper
export const ABOUT_ICON = aboutPortrait

export const GITHUB_ICON = '/github.svg'
export const LINKEDIN_ICON = '/linkedin.svg'
export const EMAIL_ICON = '/email.svg'
export const RESUME_ICON = '/resume.svg'

export const GITHUB_URL = 'https://github.com/EmmanuelDumitrache'
export const LINKEDIN_URL =
  'https://www.linkedin.com/in/emmanueldumitrache/'
export const EMAIL = 'emmanueldumitrache@gmail.com'
export const EMAIL_URL = `mailto:${EMAIL}`

export const projects: Project[] = [
  {
    id: 1,
    slug: 'kairo-news',
    title: 'Kairo News',
    cardTitle: 'Kairo News',
    shortPitch: 'AI Catalyst Terminal · Live',
    category: 'ai',
    isLive: true,
    anchorX: 17,
    anchorY: 25,
    thumbnail: kairoIcon,
    previewImage: kairoPreview,
    gallery: [
      {
        label: 'Catalyst Feed',
        src: kairoPreview,
        caption:
          'Deduplicated, source-clustered breaking catalysts with severity scoring, sparklines, and live prices.',
      },
      {
        label: 'Price Reaction',
        src: kairoChart,
        caption:
          'Event drawer with TradingView Lightweight Charts, detection timestamp markers, and clustered source verification.',
      },
    ],
    kind: 'software',
    themeGradient:
      'radial-gradient(circle at 92% -10%, rgba(244,208,108,0.34), transparent 44%), radial-gradient(circle at 4% 115%, rgba(217,119,6,0.22), transparent 48%), rgb(15,15,18)',
    accentColor: '#d9a441',
    year: '2026',
    location: 'Live production terminal',
    format: 'Next.js 16 · SQLite WAL · BullMQ · MCP',
    tags: ['AI', 'Real-time', 'Next.js', 'MCP'],
    role: 'Creator & full-stack engineer',
    subtitle:
      'Signal, not noise — an AI-filtered, agent-ready breaking catalyst terminal.',
    statusLabel: 'Live production · kairo-news.com',
    platform: 'Web · WebSocket · MCP',
    sourceLabel: 'Private production repo',
    liveUrl: 'https://kairo-news.com',
    liveLabel: 'Open terminal',
    secondaryLiveUrl: 'https://kairo-news.com/api-docs',
    secondaryLiveLabel: 'Agent API & MCP',
    previewLabel: 'Terminal · live UI',
    previewBadge: 'kairo-news.com',
    previewCaption:
      'Deduplicated, source-clustered breaking catalysts with severity scores and live price reactions.',
    metrics: [
      { label: 'Delivery', value: 'Web + WS + MCP' },
      { label: 'Payments', value: 'x402 + Stripe' },
      { label: 'Engine', value: 'SQLite WAL + BullMQ' },
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'SQLite (WAL)',
      'Drizzle ORM',
      'Redis / BullMQ',
      'WebSockets',
      'Anthropic / AI SDK',
      'MCP Server',
      'x402 Payments',
      'Better Auth',
      'Lightweight Charts',
    ],
    description: [
      'Kairo News ingests breaking crypto, equities, macro, security, and AI catalysts from institutional wires, exchange notices, Telegram, and X — clustering duplicate reports into a single verified event with a 0–100 severity score.',
      'Built for both human traders and autonomous AI agents, it pairs a fast virtualized Next.js 16 terminal and TradingView charts with an authenticated WebSocket stream, an MCP server, and x402 machine-payable API endpoints.',
    ],
    highlights: [
      'Multi-source event clustering, LLM deduplication, and 0–100 severity scoring',
      'Live market price reactions and detection-time markers on Lightweight Charts',
      'Dedicated BullMQ + Redis ingestion worker with strict SQLite WAL concurrency',
      'Agent-ready MCP server, REST API, and authenticated real-time WebSocket gateway',
      'Better Auth multi-provider accounts plus x402 crypto and card subscriptions',
      'Virtualized feed, keyboard navigation (j/k, Ctrl+/), watchlists, and alerts',
    ],
  },
  {
    id: 2,
    slug: 'qonquer3',
    title: 'Qonquer 3.0',
    cardTitle: 'Qonquer 3.0',
    shortPitch: 'Rust + WebGPU Engine · Live',
    category: 'systems',
    isLive: true,
    anchorX: 83,
    anchorY: 25,
    thumbnail: qonquer3Icon,
    previewImage: qonquer3Preview,
    gallery: [
      {
        label: 'WebGPU Client',
        src: qonquer3Preview,
        caption:
          'Rust + wgpu game client compiled to WebAssembly running live in Chrome, Edge, and Safari at play.qonquer3.com.',
      },
      {
        label: 'Live Armory',
        src: qonquer3Armory,
        caption:
          'Real-time US-West Character Armory, equipped gear inspection, and full 5517 item database on qonquer3.com.',
      },
    ],
    kind: 'software',
    themeGradient:
      'radial-gradient(circle at 92% -12%, rgba(234,158,52,0.36), transparent 44%), radial-gradient(circle at 2% 115%, rgba(185,28,28,0.32), transparent 50%), rgb(16,18,26)',
    accentColor: '#e09a36',
    year: '2026',
    location: 'Live US-West beta',
    format: 'Rust · wgpu · WebAssembly · Cloudflare Workers',
    tags: ['Rust', 'WebGPU', 'WASM', 'MMORPG'],
    role: 'Engine & full-stack developer',
    subtitle:
      'Classic Conquer Online 5517 rebuilt from scratch in Rust — playable in the browser and native desktop.',
    statusLabel: 'Live public beta · v0.4.5',
    platform: 'WebGPU / WASM · macOS · Windows',
    sourceLabel: 'Private engine repo',
    liveUrl: 'https://qonquer3.com',
    liveLabel: 'Visit portal',
    secondaryLiveUrl: 'https://play.qonquer3.com',
    secondaryLiveLabel: 'Play in browser',
    previewLabel: 'Engine · live build',
    previewBadge: 'Rust + wgpu',
    previewCaption:
      'Authentic 5517 gameplay running on a custom Rust + wgpu engine over WebAssembly and native Metal/Vulkan.',
    metrics: [
      { label: 'Core Stack', value: '100% Rust' },
      { label: 'Renderer', value: 'wgpu · WASM / Metal' },
      { label: 'Portal', value: 'Cloudflare Workers' },
    ],
    stack: [
      'Rust',
      'wgpu (Metal/Vulkan/WebGPU)',
      'WebAssembly (wasm32)',
      'winit',
      'WebSockets',
      'Web Audio',
      'BLAKE3 Asset Packs',
      'Argon2id',
      'Cloudflare Workers',
      'Vite 8 / React',
      'Caddy',
    ],
    description: [
      'A clean-room Rust workspace recreating the classic Patch 5517 Conquer Online engine: custom binary parsers for legacy TQ archives (WDF, WDB, C3, DMap), an authoritative headless game server, and a single wgpu client that targets native macOS/Windows and WebAssembly browsers.',
      'Paired with qonquer3.com on Cloudflare Workers — a multilingual web portal featuring a live US-West Character Armory, item database, rankings, guides, and instant browser play at play.qonquer3.com with WebGPU and WebGL2 fallback.',
    ],
    highlights: [
      'Pure-Rust binary parsers for WDF, WDB, C3 3D meshes, DMap walkgrids, and INI tables',
      'Single wgpu/winit client compiling to native Metal/Vulkan and wasm32 WebGPU/WebGL2',
      'Content-addressed BLAKE3 asset packing for on-demand HTTP streaming in the browser',
      'Authoritative headless Rust game server behind Caddy with Argon2id auth & rate limits',
      'Live Cloudflare Workers portal (qonquer3.com) with Armory, rankings, and 9-language UI',
      'Built-in 8-step quest onboarding, 3D wings, auto-updates, and hourly VPS backups',
    ],
  },
  {
    id: 3,
    slug: 'agentranking',
    title: 'AgentRanking',
    cardTitle: 'AgentRanking',
    shortPitch: '24k+ On-Chain AI Agents · Live',
    category: 'ai',
    isLive: true,
    anchorX: 21,
    anchorY: 48,
    thumbnail: agentRankingIcon,
    previewImage: agentRankingPreview,
    kind: 'software',
    themeGradient:
      'radial-gradient(circle at 90% -8%, rgba(56,189,248,0.34), transparent 45%), radial-gradient(circle at 2% 115%, rgba(99,102,241,0.3), transparent 48%), rgb(15,21,36)',
    accentColor: '#38bdf8',
    year: '2026',
    location: 'Web application',
    format: 'Next.js 16 · PostgreSQL · Valkey',
    tags: ['AI agents', 'Next.js', 'PostgreSQL', 'Web3'],
    githubUrl: 'https://github.com/EmmanuelDumitrache/agentranking-app',
    repoName: 'EmmanuelDumitrache/agentranking-app',
    role: 'Full-stack developer',
    subtitle: 'A ranked directory and workspace for on-chain AI agents.',
    statusLabel: 'Live demo · public repo',
    platform: 'Web · Next.js 16',
    sourceLabel: 'Public repo',
    liveUrl: 'https://agentranking-app.vercel.app',
    liveLabel: 'Live demo',
    previewLabel: 'Product · preview',
    previewBadge: '24k+ indexed',
    previewCaption:
      'Search, rankings, agent profiles, and an agent workspace in one product.',
    metrics: [
      { label: 'Indexed', value: '24,461 agents' },
      { label: 'Scale', value: '135 pages · 460 APIs' },
      { label: 'Coverage', value: '8 networks' },
    ],
    stack: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'PostgreSQL',
      'Prisma',
      'Valkey',
      'pg-boss',
      'viem / wagmi',
      'Solana',
    ],
    description: [
      'A ranked, searchable directory of on-chain AI agents, plus a workspace for creating and managing your own. AgentRanking reads ERC-8004 and Metaplex agent registries and gives every agent an AR score from 0 to 100.',
      'The production index held 24,461 agents across 8 networks. PostgreSQL is the source of truth for ranking and search, Valkey handles cache, rate limits, and locks, and a background worker keeps the index fresh.',
    ],
    highlights: [
      'Browse, filter, and compare agents across 8 networks',
      'Agent profiles with score breakdowns, services, and metadata',
      'Workspace for creating agents and verifying wallet ownership',
      '135 pages, 460 route handlers, 181 Prisma models',
      'Background chain indexer with SQL-powered search and ranking',
      'Read-only public demo with a 99-agent snapshot',
    ],
  },
  {
    id: 4,
    slug: 'paydly',
    title: 'Paydly',
    cardTitle: 'Paydly',
    shortPitch: 'Xero Invoice Reminders · SaaS',
    category: 'saas',
    isLive: false,
    anchorX: 79,
    anchorY: 48,
    thumbnail: paydlyIcon,
    previewImage: paydlyPreview,
    kind: 'software',
    themeGradient:
      'radial-gradient(circle at 92% -10%, rgba(16,185,129,0.34), transparent 44%), radial-gradient(circle at 4% 115%, rgba(14,165,233,0.24), transparent 48%), rgb(14,24,28)',
    accentColor: '#10b981',
    year: '2025',
    location: 'Web application',
    format: 'Next.js 14 · Supabase · Xero',
    tags: ['Next.js', 'Xero', 'Supabase', 'Stripe'],
    githubUrl: 'https://github.com/EmmanuelDumitrache/paydly',
    repoName: 'EmmanuelDumitrache/paydly',
    role: 'Full-stack developer',
    subtitle:
      'Automated invoice reminders for freelancers and small businesses.',
    statusLabel: 'SaaS product · MIT',
    platform: 'Web · Next.js',
    sourceLabel: 'MIT license',
    previewLabel: 'Dashboard · preview',
    previewBadge: 'Xero + Stripe',
    previewCaption:
      'Overdue totals, reminder activity, and recovery stats in one calm dashboard.',
    metrics: [
      { label: 'Cadence', value: '7 / 14 / 21 days' },
      { label: 'Auth', value: 'Xero OAuth 2.0' },
      { label: 'Security', value: 'Supabase RLS' },
    ],
    stack: [
      'Next.js 14',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'Xero OAuth 2.0',
      'Resend',
      'Stripe',
      'Vercel Cron',
    ],
    description: [
      'Paydly connects to Xero once and sends polite reminders at 7, 14, and 21 days overdue, so freelancers and small service businesses get paid without chasing.',
      'Built with Next.js 14, Supabase Auth and row-level security, Xero OAuth 2.0, Resend, and Stripe. A daily Vercel cron scans overdue invoices, renders reminder emails, and records every send to prevent duplicates.',
    ],
    highlights: [
      'Xero OAuth 2.0 with automatic token refresh and invoice sync',
      'Automated 7/14/21-day reminder cadence with per-invoice pauses',
      'Dashboard for overdue totals, reminders sent, and money recovered',
      'Supabase Auth + row-level security and Stripe subscriptions',
      'Cron-protected reminder job with duplicate-send prevention',
      'Interactive demo mode with sample data',
    ],
  },
  {
    id: 5,
    slug: 'jlptbuddy',
    title: 'JLPTBuddy',
    cardTitle: 'JLPTBuddy',
    shortPitch: 'Offline JLPT N2 · macOS & iOS',
    category: 'systems',
    isLive: false,
    anchorX: 16.5,
    anchorY: 71,
    thumbnail: jlptbuddyIcon,
    previewImage: jlptbuddyPreview,
    gallery: [
      {
        label: 'macOS App',
        src: jlptbuddyPreview,
        caption:
          'Native macOS Electron app with adaptive daily study sessions, check-in mocks, furigana toggle, and section progress.',
      },
      {
        label: 'iPhone App',
        src: jlptbuddyIos,
        caption:
          'Capacitor 8 iOS build sharing the exact same React study engine, bundled neural audio, and isolated local profiles.',
      },
    ],
    kind: 'software',
    themeGradient:
      'radial-gradient(circle at 92% -10%, rgba(244,63,94,0.36), transparent 45%), radial-gradient(circle at 4% 115%, rgba(59,130,246,0.24), transparent 48%), rgb(20,18,28)',
    accentColor: '#f43f5e',
    year: '2026',
    location: 'macOS & iOS',
    format: 'Electron · Capacitor 8 · React 19 · Kuromoji',
    tags: ['Electron', 'iOS', 'Offline-First', 'Japanese'],
    role: 'Creator & solo developer',
    subtitle:
      'An offline-first JLPT N2 study engine built for macOS and iPhone from a single shared codebase.',
    statusLabel: 'Desktop & iOS app · Offline-first',
    platform: 'macOS (Electron) · iOS (Capacitor 8)',
    sourceLabel: 'Personal native build',
    previewLabel: 'Native app · macOS & iOS',
    previewBadge: 'Electron + iOS',
    previewCaption:
      'One React + TypeScript study engine packaged for macOS arm64 and iOS via Capacitor 8 (Swift Package Manager).',
    metrics: [
      { label: 'Targets', value: 'macOS + iOS' },
      { label: 'Audio', value: 'Neural TTS (Offline)' },
      { label: 'Engine', value: 'SRS + Adaptive Plan' },
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Electron',
      'Capacitor 8 (SPM)',
      'Vite 8',
      'Kuromoji NLP',
      'edge-tts / VOICEVOX',
      'Offline Storage',
    ],
    description: [
      'An offline-first JLPT N2 preparation app that builds a daily adaptive study session — spaced-repetition reviews, new vocabulary, grammar points, test-format drills, reading passages, and listening clips — automatically weighting whichever exam section is weakest.',
      'Engineered with a single React/TypeScript core that ships as a native arm64 macOS Electron app (with daily JSON backups) and an iPhone app via Capacitor 8 + Swift Package Manager with bundled listening audio and isolated local profiles.',
    ],
    highlights: [
      'Single shared study engine running on macOS (Electron) and iOS (Capacitor 8 + SPM)',
      'Adaptive daily planner + timed mini check-in mocks scored out of 60 per section',
      'Build-time Kuromoji morphological furigana generation with tappable kanji gloss popups',
      'Offline neural Japanese listening audio pipeline (Microsoft edge-tts & VOICEVOX fallback)',
      'Unified review queue merging due SRS cards and past mistakes with source deep-links',
      'Multi-profile local accounts on iOS and automated rolling daily backups on macOS',
    ],
  },
  {
    id: 6,
    slug: 'nihongo-companion',
    title: 'Nihongo Companion',
    cardTitle: 'Nihongo',
    shortPitch: 'AI Japanese Assistant · LINE',
    category: 'ai',
    isLive: false,
    anchorX: 83.5,
    anchorY: 71,
    thumbnail: nihongoLogo,
    previewImage: nihongoRichMenu,
    kind: 'software',
    themeGradient:
      'radial-gradient(circle at 92% -10%, rgba(244,114,182,0.3), transparent 44%), radial-gradient(circle at 4% 115%, rgba(52,211,153,0.28), transparent 48%), rgb(18,24,33)',
    accentColor: '#34d399',
    year: '2026',
    location: 'LINE Messaging API',
    format: 'TypeScript · Express · Google Gemini',
    tags: ['LINE', 'TypeScript', 'Gemini', 'Japanese'],
    githubUrl: 'https://github.com/EmmanuelDumitrache/line-nihongo-companion',
    repoName: 'EmmanuelDumitrache/line-nihongo-companion',
    role: 'Solo developer',
    subtitle:
      'A Japanese learning and everyday-life companion that lives inside LINE.',
    statusLabel: 'LINE bot · ISC',
    platform: 'LINE · TypeScript',
    sourceLabel: 'ISC license',
    previewLabel: 'Rich menu · preview',
    previewBadge: '6 modes',
    previewCaption:
      'A rich menu and quick replies keep every mode one tap away.',
    metrics: [
      { label: 'Modes', value: '6 AI tools' },
      { label: 'Vision', value: 'Photo OCR + explain' },
      { label: 'Runtime', value: 'Linux VPS + SQLite' },
    ],
    stack: [
      'TypeScript',
      'Express',
      'LINE Messaging API',
      'Google Gemini',
      'SQLite',
      'better-sqlite3',
      'Cloudflare Tunnel',
    ],
    description: [
      'A LINE bot for learning Japanese and getting through everyday life in Japan. It brings translation, grammar help, conversation practice, image reading, and reminders into the app where the conversations already happen.',
      'Built as a TypeScript/Express service on the LINE Messaging API and Google Gemini, with SQLite for conversation memory and reminders. It is open source and running on a Linux VPS.',
    ],
    highlights: [
      'Translate Japanese ⇄ English with a note on nuance and politeness',
      'Explain grammar, correct sentences, teach vocabulary, and practise conversation by JLPT level',
      'Read signs, menus, notices, and forms from a photo',
      'Draft casual, polite, or business Japanese',
      'Reminders in English or Japanese, interpreted in JST',
      'Quick replies, a rich menu, and rolling conversation memory',
    ],
  },
]
