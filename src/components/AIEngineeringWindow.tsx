import type { CSSProperties } from 'react'
import { projects } from '../data/projects'
import type { Project } from '../data/projects'
import { WindowShell } from './WindowShell'

const FONT = 'var(--font-sans)'
const INK = 'rgb(24,24,27)'
const MUTED = 'rgb(88,88,96)'
const SUBTLE = 'rgb(144,144,152)'

type AIEngineeringWindowProps = {
  onClose: () => void
  onOpenProject: (project: Project) => void
  onOpenAbout: () => void
}

const AI_PILLARS = [
  {
    eyebrow: '01 · Production LLM Pipelines',
    title: 'Deduplication, Verification & Structured Scoring',
    summary:
      'Built multi-provider LLM pipelines (Claude, OpenAI, and Google Gemini APIs) with structured JSON outputs, prompt pipelines, semantic clustering, 0–100 severity scoring, and automated fallback/retry logic.',
    tags: ['Claude · OpenAI · Gemini', 'Structured JSON', 'Prompt Pipelines', 'Zod Schemas'],
    projectSlug: 'kairo-news',
    projectLabel: 'Inspect Kairo News',
  },
  {
    eyebrow: '02 · Agent Protocols & Commerce',
    title: 'MCP Servers, x402 Payments & Agent Registries',
    summary:
      'Designed machine-consumable infrastructure: Model Context Protocol (MCP) servers for Claude & Cursor, x402 USDC-settled API endpoints, and a 24,461-agent on-chain discovery index across 8 networks.',
    tags: ['MCP Server', 'x402 Protocol', 'ERC-8004', 'WebSocket Gateway'],
    projectSlug: 'agentranking',
    projectLabel: 'Inspect AgentRanking',
  },
  {
    eyebrow: '03 · Multimodal Vision & Local NLP',
    title: 'Vision OCR, Conversational Memory & Offline Speech',
    summary:
      'Shipped Gemini Vision OCR inside LINE for reading real Japanese signs, menus, and notices with rolling SQLite memory — plus build-time Kuromoji morphological furigana and neural Japanese TTS pipelines for offline study.',
    tags: ['Gemini Vision OCR', 'Kuromoji NLP', 'edge-tts / VOICEVOX', 'SQLite Memory'],
    projectSlug: 'nihongo-companion',
    projectLabel: 'Inspect Nihongo Companion',
  },
  {
    eyebrow: '04 · AI-Native Engineering & QA',
    title: 'Fast Iteration Backed by Deterministic Verification',
    summary:
      'Use Claude Code and Cursor daily alongside local open-weight LLM hosting and fine-tuning — pairing fast AI-assisted iteration with strict TypeScript types, Playwright & Vitest test suites, CI/CD, and senior code review.',
    tags: ['Claude Code · Cursor', 'Local LLMs & Fine-Tuning', 'Playwright / Vitest', 'CI/CD'],
    projectSlug: 'jlptbuddy',
    projectLabel: 'Inspect JLPTBuddy',
  },
] as const

const PRODUCTION_MATRIX = [
  {
    capability: 'LLM Event Clustering & Scoring',
    stack: 'Claude / AI SDK · BullMQ · SQLite WAL',
    shippedIn: 'Kairo News',
    slug: 'kairo-news',
  },
  {
    capability: 'Model Context Protocol (MCP) Server',
    stack: '@modelcontextprotocol/server · REST · WS',
    shippedIn: 'Kairo News · AgentRanking',
    slug: 'kairo-news',
  },
  {
    capability: 'Machine-Payable Agent APIs',
    stack: 'x402 (USDC) · Signed WS Pass Tokens',
    shippedIn: 'Kairo News',
    slug: 'kairo-news',
  },
  {
    capability: 'On-Chain AI Agent Indexing (24k+)',
    stack: 'Next.js 16 · PostgreSQL · Valkey · pg-boss',
    shippedIn: 'AgentRanking',
    slug: 'agentranking',
  },
  {
    capability: 'Multimodal Photo OCR & Chat Memory',
    stack: 'Google Gemini · LINE API · SQLite',
    shippedIn: 'Nihongo Companion',
    slug: 'nihongo-companion',
  },
  {
    capability: 'Morphological NLP & Neural TTS',
    stack: 'Kuromoji · edge-tts · VOICEVOX · SRS',
    shippedIn: 'JLPTBuddy',
    slug: 'jlptbuddy',
  },
] as const

export function AIEngineeringWindow({
  onClose,
  onOpenProject,
  onOpenAbout,
}: AIEngineeringWindowProps) {
  const openBySlug = (slug: string) => {
    const found = projects.find((p) => p.slug === slug)
    if (found) onOpenProject(found)
  }

  const coverStyle: CSSProperties = {
    padding: 20,
    borderRadius: 20,
    background:
      'radial-gradient(circle at 92% -10%, rgba(56,189,248,0.34), transparent 44%), radial-gradient(circle at 4% 115%, rgba(244,208,108,0.24), transparent 48%), rgb(13,17,28)',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    border: '1px solid rgba(255,255,255,0.08)',
  }

  return (
    <WindowShell title="AI Engineering" onClose={onClose} wide>
      <div style={coverStyle}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ maxWidth: 520 }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgb(125,211,252)',
              }}
            >
              <span
                aria-hidden="true"
                className="live-pulse"
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: 'rgb(52,199,90)',
                }}
              />
              Shipped in Production
            </span>
            <h2
              style={{
                margin: '5px 0 0',
                fontFamily: FONT,
                fontWeight: 600,
                fontSize: 'clamp(22px, 3vw, 30px)',
                lineHeight: 1.08,
                letterSpacing: '-0.04em',
                color: 'white',
              }}
            >
              AI Systems, Agents &amp; LLM Infrastructure
            </h2>
            <p
              style={{
                margin: '7px 0 0',
                fontSize: 13.5,
                lineHeight: 1.55,
                color: 'rgba(255,255,255,0.72)',
              }}
            >
              End-to-end production AI engineering — from real-time LLM
              clustering, MCP servers, and x402 agent APIs to multimodal vision
              OCR and verified AI-native shipping.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenAbout}
            style={{
              padding: '8px 12px',
              borderRadius: 9,
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Full Resume →
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
            gap: 8,
          }}
        >
          {[
            { label: 'Models & SDKs', value: 'Claude · OpenAI · Gemini' },
            { label: 'Agent Protocols', value: 'MCP · x402 · ERC-8004' },
            { label: 'Reliability', value: 'Zod · Idempotent Queues' },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                padding: '9px 12px',
                borderRadius: 11,
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <div
                style={{
                  fontSize: 9.5,
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'rgba(255,255,255,0.48)',
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  marginTop: 2,
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'white',
                }}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
          gap: 10,
        }}
      >
        {AI_PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            style={{
              padding: 15,
              borderRadius: 15,
              border: '1px solid rgb(235,235,240)',
              background: 'rgb(250,250,252)',
              display: 'flex',
              flexDirection: 'column',
              gap: 9,
            }}
          >
            <span
              style={{
                fontSize: 10,
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'rgb(0,102,221)',
              }}
            >
              {pillar.eyebrow}
            </span>
            <h3
              style={{
                margin: 0,
                fontSize: 15,
                fontWeight: 600,
                letterSpacing: '-0.025em',
                color: INK,
              }}
            >
              {pillar.title}
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: 12.5,
                lineHeight: 1.6,
                color: MUTED,
              }}
            >
              {pillar.summary}
            </p>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
              {pillar.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    padding: '3px 7px',
                    borderRadius: 6,
                    background: 'white',
                    border: '1px solid rgb(232,232,238)',
                    fontSize: 10.5,
                    fontWeight: 500,
                    color: 'rgb(63,63,70)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => openBySlug(pillar.projectSlug)}
              style={{
                marginTop: 'auto',
                alignSelf: 'flex-start',
                padding: '6px 10px',
                borderRadius: 8,
                border: '1px solid rgb(224,224,232)',
                background: 'white',
                color: INK,
                fontSize: 11.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {pillar.projectLabel} →
            </button>
          </div>
        ))}
      </div>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span
          style={{
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: '0.09em',
            textTransform: 'uppercase',
            color: SUBTLE,
          }}
        >
          Production AI Capability Matrix
        </span>
        <div
          style={{
            borderRadius: 14,
            border: '1px solid rgb(235,235,240)',
            overflow: 'hidden',
            background: 'white',
          }}
        >
          {PRODUCTION_MATRIX.map((row, idx) => (
            <button
              key={row.capability}
              type="button"
              onClick={() => openBySlug(row.slug)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
                padding: '10px 14px',
                border: 0,
                borderTop: idx === 0 ? 'none' : '1px solid rgb(241,241,245)',
                background: 'white',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div
                  style={{
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: INK,
                  }}
                >
                  {row.capability}
                </div>
                <div style={{ fontSize: 11, color: SUBTLE, marginTop: 1 }}>
                  {row.stack}
                </div>
              </div>
              <span
                style={{
                  padding: '4px 9px',
                  borderRadius: 999,
                  background: 'rgb(245,247,252)',
                  border: '1px solid rgb(226,232,245)',
                  color: 'rgb(0,102,221)',
                  fontSize: 11,
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                }}
              >
                {row.shippedIn} →
              </span>
            </button>
          ))}
        </div>
      </section>
    </WindowShell>
  )
}
