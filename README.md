# Emmanuel Dumitrache — Portfolio

Interactive macOS-inspired desktop portfolio with a dedicated mobile experience, built with React 19, TypeScript, Vite 8, and Tailwind CSS.

## Featured Work

- **Kairo News** ([kairo-news.com](https://kairo-news.com)) — AI-filtered, agent-ready breaking news & catalyst terminal (Next.js 16, SQLite WAL, BullMQ, WebSockets, MCP, x402).
- **Qonquer 3.0** ([qonquer3.com](https://qonquer3.com) / [play.qonquer3.com](https://play.qonquer3.com)) — Classic Conquer Online 5517 engine rebuilt from scratch in Rust + wgpu + WebAssembly, playable in browser and native desktop.
- **AgentRanking** ([agentranking-app.vercel.app](https://agentranking-app.vercel.app)) — Ranked directory and workspace for 24,461 on-chain AI agents across 8 networks.
- **Paydly** — Automated invoice reminders for Xero users (Next.js 14, Supabase RLS, Stripe).
- **JLPTBuddy** — Offline-first JLPT N2 study engine built for macOS (Electron + React) and iPhone (Capacitor 8 + Swift Package Manager) from one shared codebase.
- **Nihongo Companion** — AI Japanese learning and everyday-life companion inside LINE (TypeScript, Express, Google Gemini).

## Features

- **Desktop OS Shell:** Translucent menu bar with live Tokyo clock, wallpaper switcher (Mt. Fuji Dawn ⇄ Victoria Night), right-click desktop context menu, draggable project icons with hover taglines & layout reset, magnifying dock, and keyboard shortcuts (`1`–`6`, `/`, `⌘K`, `W`, `I`, `A`, `J`).
- **Spotlight (`⌘K` / `Ctrl+K`):** Instant keyboard-driven search across projects, stack tags, live links, PDF resume downloads, and portfolio actions.
- **Bilingual CV & PDF Downloads:** English (`AboutWindow`) and Japanese JIS (`履歴書・職務経歴書`) resume windows with direct PDF downloads (`/Emmanuel_Dumitrache_Resume.pdf` and `/Emmanuel_Dumitrache_Resume_JA.pdf`) plus one-click print styling.
- **Dedicated Mobile Experience:** Compact status bar, always-visible hero intro, category filter pills, responsive glass project cards, and native bottom-sheet modals with safe-area insets.
- **Rich Case Studies:** Per-project themes, engineering metrics strip, multi-view screenshot gallery, click-to-zoom lightbox, keyboard `←`/`→` cycling, and URL deep-linking (`?project=kairo-news`, `?project=qonquer3`, `?panel=about`).

## Local Development

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
npm run preview
```
