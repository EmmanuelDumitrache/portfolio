import heroWallpaper from '../assets/lake-kawaguchi-mt-fuji.webp'
import hkNightWallpaper from '../assets/archive/hong-kong-night.webp'
import aboutPortrait from '../assets/emmanuel-dumitrache.jpg'
import kairoIcon from '../assets/kairo-icon.webp'
import kairoPreview from '../assets/kairo-preview.webp'
import kairoChart from '../assets/kairo-chart.webp'
import kairoApi from '../assets/kairo-api.webp'
import qonquer3Icon from '../assets/qonquer3-icon.webp'
import qonquer3Preview from '../assets/qonquer3-preview.webp'
import qonquer3Armory from '../assets/qonquer3-armory.webp'
import agentRankingIcon from '../assets/agentranking-icon.webp'
import agentRankingPreview from '../assets/agentranking-preview.webp'
import agentRankingAgents from '../assets/agentranking-agents.webp'
import paydlyIcon from '../assets/paydly-icon.svg'
import paydlyPreview from '../assets/paydly-preview.webp'
import jlptbuddyIcon from '../assets/jlptbuddy-icon.webp'
import jlptbuddyPreview from '../assets/jlptbuddy-preview.webp'
import jlptbuddyIos from '../assets/jlptbuddy-ios.webp'
import nihongoLogo from '../assets/nihongo-logo.webp'
import nihongoRichMenu from '../assets/nihongo-richmenu.webp'

export type ProjectCategory = 'ai' | 'systems' | 'saas'

export type ProjectDemoKind =
  | 'agentranking-live'
  | 'kairo-pipeline'
  | 'nihongo-chat'
  | 'jlpt-drill'

export type ProjectGalleryItem = {
  label: string
  src: string
  caption: string
}

export type ProjectMetric = {
  label: string
  value: string
}

export type PipelineStage = {
  step: string
  detail: string
  tech: string
}

export type EngineeringDecision = {
  title: string
  detail: string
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
  demoKind?: ProjectDemoKind
  demoLabel?: string
  defaultToDemo?: boolean
  aiBadge?: string
  pipeline: PipelineStage[]
  decisions: EngineeringDecision[]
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
    demoKind: 'kairo-pipeline',
    demoLabel: 'AI Pipeline Demo',
    aiBadge: 'LLM Clustering · MCP Server · x402',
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
      {
        label: 'Agent API & MCP',
        src: kairoApi,
        caption:
          'Machine-first REST, WebSocket, MCP server, and x402 USDC-payable endpoints built for autonomous AI agents.',
      },
    ],
    pipeline: [
      {
        step: 'Multi-Source Ingestion',
        detail:
          'BullMQ workers poll wires, exchange Telegram channels, X, and RSS with strict dedupe locks.',
        tech: 'Redis · BullMQ',
      },
      {
        step: 'LLM Clustering & Scoring',
        detail:
          'Claude / AI SDK merges duplicate stories, checks primary provenance, and scores severity 0–100.',
        tech: 'Anthropic SDK · Zod',
      },
      {
        step: 'Price-Aware Persistence',
        detail:
          'SQLite STRICT WAL tables persist clustered events alongside live Binance spot sparklines.',
        tech: 'SQLite WAL · Drizzle',
      },
      {
        step: 'Human + Agent Delivery',
        detail:
          'Streams to the virtualized Next.js terminal, authenticated WebSocket gateway, MCP server, and x402 API.',
        tech: 'Next.js 16 · MCP · x402',
      },
    ],
    decisions: [
      {
        title: 'Strict SQLite WAL concurrency without a heavy cluster',
        detail:
          'Uses BEGIN IMMEDIATE write serialization, busy timeouts, and jittered retries so the web app reads committed snapshots while the ingestion worker writes continuously.',
      },
      {
        title: 'Idempotent delivery ledger decoupled from events',
        detail:
          'Separates outbound delivery logs from event rows so retries and destination rate-holds never duplicate alerts to Telegram, Discord, or webhooks.',
      },
      {
        title: 'Agent-native protocol surface from day one',
        detail:
          'Exposes the exact same verified event schema via REST, paid WebSocket pass tokens, MCP tools for Claude/Cursor, and x402 per-call USDC settlement.',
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
    pipeline: [
      {
        step: 'Legacy Binary Parsers',
        detail:
          'Clean-room Rust crate decodes WDF/WDB archives, C3 3D meshes, DMap walkgrids, and INI tables.',
        tech: 'sandbox-data · Rust',
      },
      {
        step: 'Content-Addressed Packs',
        detail:
          'BLAKE3 asset bundler splits gigabytes of game data into on-demand HTTP chunks for instant browser loads.',
        tech: 'BLAKE3 · Manifest',
      },
      {
        step: 'Cross-Target wgpu Client',
        detail:
          'One Rust codebase compiles to native macOS/Windows (Metal/Vulkan) and wasm32 (WebGPU + WebGL2).',
        tech: 'wgpu · winit · WASM',
      },
      {
        step: 'Authoritative Server & Portal',
        detail:
          'Headless Rust WebSocket realm behind Caddy paired with a live Cloudflare Workers Armory & Rankings portal.',
        tech: 'Rust · Caddy · CF Workers',
      },
    ],
    decisions: [
      {
        title: 'Single renderer across desktop & browser',
        detail:
          'Standardized on wgpu + winit so gameplay, UI, and 3D wing animations stay identical between native macOS/Windows builds and zero-install browser play.',
      },
      {
        title: 'Streaming BLAKE3 asset packs over HTTP',
        detail:
          'Records exact scenario asset reads and writes content-addressed blobs so browser players download only the maps, sprites, and meshes they actually enter.',
      },
      {
        title: 'Hardened auth & origin controls',
        detail:
          'Argon2id password hashing, exponential login backoff, strict WebSocket Origin allowlists, and automated hourly VPS account backups.',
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
    previewImage: agentRankingAgents,
    demoKind: 'agentranking-live',
    demoLabel: 'Live Interactive App',
    aiBadge: '24k+ AI Agents · Scoring · MCP',
    gallery: [
      {
        label: 'Agent Directory',
        src: agentRankingAgents,
        caption:
          'Searchable multi-chain AI agent index with AR Score breakdowns, chain filters, and live activity feed.',
      },
      {
        label: 'Overview',
        src: agentRankingPreview,
        caption:
          'Landing and workspace entry for verifying, ranking, and managing on-chain AI agents.',
      },
    ],
    pipeline: [
      {
        step: 'Multi-Chain Registry Indexer',
        detail:
          'Background pg-boss workers continuously sync ERC-8004 and Solana Metaplex agent registries across 8 networks.',
        tech: 'pg-boss · viem · Solana',
      },
      {
        step: 'AR Score Ranking Engine',
        detail:
          'Computes transparent 0–100 trust & activity scores from metadata, endpoints, verification, and on-chain history.',
        tech: 'PostgreSQL · Prisma',
      },
      {
        step: 'Cache & Rate-Limit Layer',
        detail:
          'Valkey caches hot rankings, enforces API rate limits, and coordinates distributed indexer locks.',
        tech: 'Valkey / Redis',
      },
      {
        step: 'Workspace & MCP Surface',
        detail:
          '135 Next.js pages, 460 route handlers, wallet ownership verification, and an MCP connector for agent discovery.',
        tech: 'Next.js 16 · MCP',
      },
    ],
    decisions: [
      {
        title: 'PostgreSQL as the single ranking source of truth',
        detail:
          'Kept search, filtering, and score computation directly in SQL with indexed materialized columns instead of managing an external search cluster.',
      },
      {
        title: 'Large-scale modular App Router architecture',
        detail:
          'Structured 135 pages, 460 API route handlers, and 181 Prisma models cleanly with strict validation and predictable caching boundaries.',
      },
      {
        title: 'Read-only public demo snapshot',
        detail:
          'Built a zero-write public demo deployment with a 99-agent dataset so anyone can explore the live UI safely without touching production infrastructure.',
      },
    ],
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
    liveUrl: 'https://agentranking-app.vercel.app/agents',
    liveLabel: 'Live demo',
    previewLabel: 'Product · live UI',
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
    pipeline: [
      {
        step: 'Xero OAuth 2.0 Sync',
        detail:
          'Connects once with automatic token refresh and pulls unpaid AUTHORISED invoices per tenant.',
        tech: 'Xero API · OAuth 2.0',
      },
      {
        step: 'Tenant-Isolated Storage',
        detail:
          'Supabase PostgreSQL with Row-Level Security isolates invoices, cadence rules, and per-invoice pauses.',
        tech: 'Supabase · RLS',
      },
      {
        step: 'Idempotent Cron Engine',
        detail:
          'Daily Bearer-protected Vercel Cron matches 7/14/21-day overdue rules and checks send logs to prevent duplicates.',
        tech: 'Vercel Cron · SQL Logs',
      },
      {
        step: 'Email & Subscription Billing',
        detail:
          'Renders escalating polite reminders via Resend and manages trials & upgrades through Stripe Checkout.',
        tech: 'Resend · Stripe',
      },
    ],
    decisions: [
      {
        title: 'Idempotent reminder logs prevent double-nagging',
        detail:
          'Every dispatched reminder writes a unique (invoice_id, tier) audit record before finishing so cron retries never email a client twice.',
      },
      {
        title: 'Automatic OAuth token renewal on every sync',
        detail:
          'Handles Xero’s short-lived access tokens transparently before API calls, preventing silent background job failures.',
      },
      {
        title: 'Zero-setup interactive demo mode',
        detail:
          'Automatically falls back to realistic sample agency data when external credentials aren’t configured, simplifying evaluation and QA.',
      },
    ],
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
    demoKind: 'jlpt-drill',
    demoLabel: 'Try Live N2 Drill',
    aiBadge: 'Kuromoji NLP · Neural TTS Pipeline',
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
    pipeline: [
      {
        step: 'Content & Validation',
        detail:
          'TypeScript content modules for vocab, grammar, reading, and listening checked by a custom build-time validator.',
        tech: 'TypeScript · Rolldown',
      },
      {
        step: 'NLP Furigana & Glosses',
        detail:
          'Kuromoji morphological analyzer precomputes kanji readings with manual override dictionaries for tricky N2 words.',
        tech: 'Kuromoji NLP',
      },
      {
        step: 'Offline Neural Audio',
        detail:
          'Build pipeline synthesizes realistic Japanese listening clips via Microsoft edge-tts (VOICEVOX fallback) and bundles them offline.',
        tech: 'edge-tts · VOICEVOX',
      },
      {
        step: 'macOS + iOS Packaging',
        detail:
          'One shared React 19 + SRS engine ships to macOS arm64 (Electron) and iPhone (Capacitor 8 + Swift Package Manager).',
        tech: 'Electron · Capacitor 8',
      },
    ],
    decisions: [
      {
        title: 'Zero-rewrite mobile wrapper with shared engine',
        detail:
          'Only a responsive CSS layer and Capacitor 8 SPM shell differ between macOS and iOS — SRS scheduling, content, and bundled listening clips stay 100% shared.',
      },
      {
        title: 'Precomputed furigana + neural audio for true offline speed',
        detail:
          'Moves morphological analysis and neural TTS to build time so the app boots instantaneously on a Tokyo train with zero network dependency.',
      },
      {
        title: 'Resilient local persistence & multi-profile isolation',
        detail:
          'Writes atomic JSON snapshots with rolling daily backups on macOS, and isolates iOS profiles by per-profile storage keys with clean remounts.',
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
    demoKind: 'nihongo-chat',
    demoLabel: 'Interactive LINE Chat',
    defaultToDemo: true,
    aiBadge: 'Gemini Text + Vision OCR · Memory',
    gallery: [
      {
        label: 'Rich Menu UI',
        src: nihongoRichMenu,
        caption:
          'A 6-mode LINE rich menu and quick replies keep translation, grammar, vision OCR, and reminders one tap away.',
      },
    ],
    pipeline: [
      {
        step: 'Async LINE Webhook',
        detail:
          'Express server verifies signatures, acknowledges fast, and deduplicates retried webhook IDs in SQLite.',
        tech: 'Express · LINE API',
      },
      {
        step: 'Mode & Memory Routing',
        detail:
          'Loads rolling per-user conversation context and JLPT level settings before constructing the prompt.',
        tech: 'SQLite · Context Window',
      },
      {
        step: 'Gemini Text & Vision',
        detail:
          'Processes nuance translation, grammar explanations, keigo drafting, and photo OCR for real Japanese menus/forms.',
        tech: 'Google Gemini API',
      },
      {
        step: 'Push Fallback & JST Cron',
        detail:
          'Falls back to Push API when reply tokens expire and dispatches natural-language JST reminders on schedule.',
        tech: 'Linux VPS · CF Tunnel',
      },
    ],
    decisions: [
      {
        title: 'Webhook de-duplication & reply-to-push fallback',
        detail:
          'LINE retries slow webhooks and expires reply tokens quickly; persisting event IDs in SQLite and falling back to Push API prevents lost or duplicated replies.',
      },
      {
        title: 'Multimodal vision tuned for everyday life in Japan',
        detail:
          'Handles vertical signage, handwritten izakaya menus, and municipal ward notices by extracting items, readings, and actionable next steps.',
      },
      {
        title: 'Zero-friction UX inside an app users already open daily',
        detail:
          'Pairs a 6-mode Rich Menu with one-tap Quick Replies so switching between casual chat, keigo drafting, and reminders takes zero commands.',
      },
    ],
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
    previewLabel: 'Chat & Rich Menu',
    previewBadge: '6 AI modes',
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
