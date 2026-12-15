import { useState } from 'react'
import type { CSSProperties } from 'react'

const FONT = 'var(--font-sans)'
const MONO = 'var(--font-mono)'

/* -------------------------------------------------------------------------- */
/* 1. AgentRanking — Live Embedded Interactive Browser Frame                  */
/* -------------------------------------------------------------------------- */

const AR_ROUTES = [
  { label: 'Rankings', path: '/agents' },
  { label: 'Overview', path: '/' },
  { label: 'MCP', path: '/mcp' },
] as const

export function AgentRankingLiveDemo() {
  const [routeIndex, setRouteIndex] = useState(0)
  const [reloadKey, setReloadKey] = useState(0)
  const route = AR_ROUTES[routeIndex] ?? AR_ROUTES[0]
  const url = `https://agentranking-app.vercel.app${route.path}`

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid rgb(228,228,234)',
        background: '#0b0e16',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          padding: '8px 10px',
          background: 'rgb(20,24,34)',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {AR_ROUTES.map((item, idx) => (
            <button
              key={item.path}
              type="button"
              onClick={() => setRouteIndex(idx)}
              style={{
                padding: '4px 8px',
                borderRadius: 6,
                border: '1px solid rgba(255,255,255,0.14)',
                background:
                  idx === routeIndex
                    ? 'rgba(56,189,248,0.22)'
                    : 'rgba(255,255,255,0.05)',
                color: idx === routeIndex ? 'rgb(125,211,252)' : 'rgba(255,255,255,0.7)',
                fontSize: 11,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div
          style={{
            flex: '1 1 180px',
            minWidth: 0,
            padding: '4px 9px',
            borderRadius: 6,
            background: 'rgba(0,0,0,0.34)',
            border: '1px solid rgba(255,255,255,0.08)',
            fontFamily: MONO,
            fontSize: 10.5,
            color: 'rgba(255,255,255,0.68)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {url.replace('https://', '')}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
          <button
            type="button"
            onClick={() => setReloadKey((k) => k + 1)}
            aria-label="Reload embedded demo"
            style={{
              padding: '4px 8px',
              borderRadius: 6,
              border: '1px solid rgba(255,255,255,0.14)',
              background: 'rgba(255,255,255,0.06)',
              color: 'rgba(255,255,255,0.8)',
              fontSize: 11,
              cursor: 'pointer',
            }}
          >
            ↻
          </button>
          <a
            href={url}
            target="_blank"
            rel="noreferrer noopener"
            style={{
              padding: '4px 8px',
              borderRadius: 6,
              background: 'white',
              color: 'rgb(17,17,19)',
              fontSize: 11,
              fontWeight: 600,
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            Open ↗
          </a>
        </div>
      </div>

      <iframe
        key={`${url}-${reloadKey}`}
        src={url}
        title="AgentRanking live interactive demo"
        loading="lazy"
        style={{
          width: '100%',
          height: 390,
          border: 0,
          display: 'block',
          background: '#0b0e16',
        }}
      />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 2. Kairo News — Interactive AI Catalyst Pipeline & MCP Output              */
/* -------------------------------------------------------------------------- */

const KAIRO_SCENARIOS = [
  {
    id: 'multi',
    label: 'Multi-source cluster',
    rawSources: [
      { source: 'Reuters Wire', time: '07:41:02', text: 'Nvidia halts China shipments of H200-compliant AI chips, sources say' },
      { source: '@WatcherGuru (X)', time: '07:41:09', text: 'JUST IN: Nvidia pauses AI chip shipments to China per Reuters' },
      { source: 'FinancialJuice (TG)', time: '07:41:14', text: 'NVIDIA HALTS CHINA AI CHIP SHIPMENTS $NVDA' },
    ],
    headline: 'Nvidia halts China shipments of US-compliant AI chips, sources say',
    category: 'REGULATORY',
    severity: 78,
    sentiment: 'bearish',
    ticker: '$NVDA',
    reaction: '-3.1% since alert',
    verified: '3 sources clustered · Reuters primary',
    mcpJson: `{
  "event_id": "evt_0a87b245",
  "category": "regulatory",
  "severity": 78,
  "sentiment": "bearish",
  "tickers": ["NVDA"],
  "clustered_sources": 3,
  "primary_source": "reuters.com",
  "price_reaction_5m": "-3.1%",
  "verified_official": false
}`,
  },
  {
    id: 'exchange',
    label: 'Exchange notice',
    rawSources: [
      { source: 'Upbit Official TG', time: '09:00:01', text: '[거래] 신규 디지털 자산 상장 안내 (KRW 마켓)' },
      { source: 'Aggregator RSS', time: '09:00:18', text: 'Upbit announces new KRW spot market listing' },
    ],
    headline: 'Upbit lists new KRW spot market pair with trading open at 11:00 KST',
    category: 'LISTINGS',
    severity: 72,
    sentiment: 'bullish',
    ticker: '$LINK',
    reaction: '+6.4% since alert',
    verified: 'Official exchange channel · translated & verified',
    mcpJson: `{
  "event_id": "evt_5fc53cfd",
  "category": "listings",
  "severity": 72,
  "sentiment": "bullish",
  "tickers": ["LINK"],
  "clustered_sources": 2,
  "primary_source": "t.me/upbit_news",
  "price_reaction_5m": "+6.4%",
  "verified_official": true
}`,
  },
  {
    id: 'security',
    label: 'DeFi exploit alert',
    rawSources: [
      { source: 'DefiLlama Hacks', time: '14:12:04', text: 'Oracle price feed manipulation detected on Solana stable pool' },
      { source: 'On-chain Watcher', time: '14:12:11', text: 'Stable pool briefly depegs to $0.94; redemptions paused' },
    ],
    headline: 'Oracle manipulation pushes stable pool to $0.94; redemptions paused',
    category: 'SECURITY',
    severity: 86,
    sentiment: 'bearish',
    ticker: '$AST',
    reaction: '-4.8% since alert',
    verified: '2 independent sources · high urgency',
    mcpJson: `{
  "event_id": "evt_91e4f012",
  "category": "security",
  "severity": 86,
  "sentiment": "bearish",
  "tickers": ["AST"],
  "clustered_sources": 2,
  "primary_source": "defillama.com",
  "price_reaction_5m": "-4.8%",
  "verified_official": true
}`,
  },
] as const

export function KairoPipelineDemo() {
  const [scenarioIdx, setScenarioIdx] = useState(0)
  const [outputMode, setOutputMode] = useState<'card' | 'mcp'>('card')
  const scenario = KAIRO_SCENARIOS[scenarioIdx] ?? KAIRO_SCENARIOS[0]

  return (
    <div
      style={{
        borderRadius: 12,
        border: '1px solid rgb(36,38,48)',
        background: 'rgb(14,15,20)',
        color: 'white',
        padding: 14,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
          {KAIRO_SCENARIOS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setScenarioIdx(idx)}
              style={{
                padding: '5px 9px',
                borderRadius: 7,
                border:
                  idx === scenarioIdx
                    ? '1px solid rgba(244,208,108,0.65)'
                    : '1px solid rgba(255,255,255,0.12)',
                background:
                  idx === scenarioIdx
                    ? 'rgba(244,208,108,0.16)'
                    : 'rgba(255,255,255,0.05)',
                color:
                  idx === scenarioIdx ? '#f4d06c' : 'rgba(255,255,255,0.72)',
                fontSize: 11,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 4 }}>
          {(['card', 'mcp'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setOutputMode(mode)}
              style={{
                padding: '4px 8px',
                borderRadius: 6,
                border: '1px solid rgba(255,255,255,0.14)',
                background:
                  outputMode === mode ? 'white' : 'rgba(255,255,255,0.06)',
                color: outputMode === mode ? '#111' : 'rgba(255,255,255,0.7)',
                fontSize: 10.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              {mode === 'card' ? 'Terminal Card' : 'MCP JSON'}
            </button>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 10,
          alignItems: 'stretch',
        }}
      >
        <div
          style={{
            padding: 12,
            borderRadius: 10,
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <span
            style={{
              fontSize: 9.5,
              fontWeight: 600,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.45)',
            }}
          >
            1 · Raw Incoming Wire / Social ({scenario.rawSources.length})
          </span>
          {scenario.rawSources.map((raw) => (
            <div
              key={raw.source}
              style={{
                padding: '8px 9px',
                borderRadius: 8,
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 10,
                  color: 'rgba(255,255,255,0.5)',
                  fontFamily: MONO,
                }}
              >
                <span>{raw.source}</span>
                <span>{raw.time}</span>
              </div>
              <div
                style={{
                  marginTop: 3,
                  fontSize: 11.5,
                  color: 'rgba(255,255,255,0.78)',
                  lineHeight: 1.4,
                }}
              >
                {raw.text}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            padding: 12,
            borderRadius: 10,
            background:
              'linear-gradient(180deg, rgba(244,208,108,0.08) 0%, rgba(255,255,255,0.03) 100%)',
            border: '1px solid rgba(244,208,108,0.28)',
            display: 'flex',
            flexDirection: 'column',
            gap: 9,
          }}
        >
          <span
            style={{
              fontSize: 9.5,
              fontWeight: 600,
              letterSpacing: '0.09em',
              textTransform: 'uppercase',
              color: '#f4d06c',
            }}
          >
            2 · LLM Deduplicated &amp; Scored Output
          </span>

          {outputMode === 'card' ? (
            <>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                <span
                  style={{
                    padding: '2px 7px',
                    borderRadius: 5,
                    background: 'rgba(244,208,108,0.18)',
                    color: '#f4d06c',
                    fontSize: 10,
                    fontWeight: 700,
                  }}
                >
                  {scenario.category}
                </span>
                <span
                  style={{
                    padding: '2px 7px',
                    borderRadius: 5,
                    background: 'rgba(255,255,255,0.1)',
                    fontFamily: MONO,
                    fontSize: 10.5,
                    fontWeight: 600,
                  }}
                >
                  {scenario.ticker}
                </span>
                <span
                  style={{
                    marginLeft: 'auto',
                    fontFamily: MONO,
                    fontSize: 11,
                    color:
                      scenario.sentiment === 'bullish'
                        ? 'rgb(74,222,128)'
                        : 'rgb(248,113,113)',
                    fontWeight: 600,
                  }}
                >
                  Severity {scenario.severity}/100
                </span>
              </div>

              <div
                style={{
                  fontSize: 14,
                  fontWeight: 600,
                  lineHeight: 1.35,
                  letterSpacing: '-0.02em',
                  color: 'white',
                }}
              >
                {scenario.headline}
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: 8,
                  flexWrap: 'wrap',
                  paddingTop: 8,
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  fontSize: 11,
                  color: 'rgba(255,255,255,0.68)',
                }}
              >
                <span>✓ {scenario.verified}</span>
                <span
                  style={{
                    fontFamily: MONO,
                    color:
                      scenario.sentiment === 'bullish'
                        ? 'rgb(74,222,128)'
                        : 'rgb(248,113,113)',
                  }}
                >
                  {scenario.reaction}
                </span>
              </div>
            </>
          ) : (
            <pre
              style={{
                margin: 0,
                padding: 10,
                borderRadius: 8,
                background: 'rgba(0,0,0,0.45)',
                fontFamily: MONO,
                fontSize: 11,
                lineHeight: 1.5,
                color: 'rgb(226,232,240)',
                overflowX: 'auto',
              }}
            >
              {scenario.mcpJson}
            </pre>
          )}
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 3. Nihongo Companion — Interactive LINE Bot Chat Simulator                 */
/* -------------------------------------------------------------------------- */

const LINE_PROMPTS = [
  {
    id: 'translate',
    label: 'Translate politely',
    mode: '翻訳 · Translate',
    userMsg: 'Can we move tomorrow’s meeting to 3pm?',
    botReply:
      'Polite (Teineigo):\n明日の会議を15時に変更できますか？\n\nBusiness (Keigo):\n明日の打ち合わせにつきまして、15時へご変更いただくことは可能でしょうか。\n\nNuance: Use 打ち合わせ for internal/client syncs; ご変更いただく softens the request.',
  },
  {
    id: 'vision',
    label: 'Read menu photo',
    mode: '画像読み取り · Gemini Vision',
    userMsg: '📷 [Photo: Izakaya handwritten menu board]',
    botReply:
      'Detected 3 specials:\n• 刺身盛り合わせ (Sashimi moriawase) — Assorted sashimi · ¥1,480\n• 鶏の唐揚げ (Tori no karaage) — Fried chicken · ¥680\n• 本日の焼き魚 (Honjitsu no yakizakana) — Today’s grilled fish · ¥850\n\nTip: Ask 「本日の焼き魚は何ですか？」 to check today’s catch.',
  },
  {
    id: 'grammar',
    label: 'Explain grammar',
    mode: '文法 · Grammar Coach',
    userMsg: 'Difference between 〜にもかかわらず and 〜のに?',
    botReply:
      'Both mean "even though / despite":\n• 〜にもかかわらず — Formal, written, news or business ("雨にもかかわらず開催された").\n• 〜のに — Everyday speech, often carries surprise or frustration ("勉強したのに落ちた").',
  },
  {
    id: 'reminder',
    label: 'Set JST reminder',
    mode: 'リマインダー · JST Scheduler',
    userMsg: 'Remind me tomorrow 9am to pick up ward office certificate',
    botReply:
      '✓ Reminder scheduled (SQLite + JST worker)\n• Task: Pick up ward office certificate (住民票)\n• Fire time: Tomorrow 09:00 JST\n• Delivery: LINE Push API with de-duplication key',
  },
] as const

export function NihongoChatDemo() {
  const [selected, setSelected] = useState(0)
  const item = LINE_PROMPTS[selected] ?? LINE_PROMPTS[0]

  return (
    <div
      style={{
        borderRadius: 12,
        overflow: 'hidden',
        border: '1px solid rgb(228,228,234)',
        background: '#7b9ec4',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        style={{
          padding: '9px 12px',
          background: '#1e293b',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          fontSize: 12,
          fontWeight: 600,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: '#06c755',
            }}
          />
          <span>Nihongo Companion · LINE Bot</span>
        </div>
        <span style={{ fontSize: 10.5, color: 'rgba(255,255,255,0.6)' }}>
          {item.mode}
        </span>
      </div>

      <div
        style={{
          padding: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          minHeight: 220,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <div
            style={{
              maxWidth: '82%',
              padding: '9px 12px',
              borderRadius: '14px 14px 4px 14px',
              background: '#8ce67e',
              color: '#111827',
              fontSize: 12.5,
              lineHeight: 1.5,
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            }}
          >
            {item.userMsg}
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-start', gap: 8 }}>
          <span
            aria-hidden="true"
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              background: '#c94b2d',
              color: 'white',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              fontWeight: 700,
              flexShrink: 0,
              marginTop: 2,
            }}
          >
            あ
          </span>
          <div
            style={{
              maxWidth: '86%',
              padding: '10px 12px',
              borderRadius: '14px 14px 14px 4px',
              background: 'white',
              color: '#18181b',
              fontSize: 12,
              lineHeight: 1.58,
              whiteSpace: 'pre-line',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
            }}
          >
            {item.botReply}
          </div>
        </div>
      </div>

      <div
        style={{
          padding: '10px 12px',
          background: 'rgba(255,255,255,0.92)',
          borderTop: '1px solid rgba(0,0,0,0.08)',
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          flexWrap: 'wrap',
        }}
      >
        <span
          style={{
            fontSize: 10,
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.07em',
            color: 'rgb(113,113,122)',
            marginRight: 2,
          }}
        >
          Try quick reply:
        </span>
        {LINE_PROMPTS.map((prompt, idx) => (
          <button
            key={prompt.id}
            type="button"
            onClick={() => setSelected(idx)}
            style={{
              padding: '5px 10px',
              borderRadius: 999,
              border:
                idx === selected
                  ? '1px solid #06c755'
                  : '1px solid rgb(212,212,216)',
              background: idx === selected ? '#06c755' : 'white',
              color: idx === selected ? 'white' : 'rgb(39,39,42)',
              fontSize: 11.5,
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {prompt.label}
          </button>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* 4. JLPTBuddy — Interactive Mini N2 Drill with Live Furigana Toggle         */
/* -------------------------------------------------------------------------- */

type RubySegment = { base: string; rt?: string }

type DrillQuestion = {
  id: string
  tag: string
  promptSegments: RubySegment[]
  choices: string[]
  correctIndex: number
  explain: string
}

const N2_DRILLS: DrillQuestion[] = [
  {
    id: 'grammar-nimo',
    tag: 'N2 Grammar · 文法',
    promptSegments: [
      { base: '彼', rt: 'かれ' },
      { base: 'は' },
      { base: '熱', rt: 'ねつ' },
      { base: 'がある（　　）、' },
      { base: '会社', rt: 'かいしゃ' },
      { base: 'に' },
      { base: '来', rt: 'き' },
      { base: 'た。' },
    ],
    choices: ['ばかりに', 'にもかかわらず', 'だけあって', 'からには'],
    correctIndex: 1,
    explain:
      'He came in despite having a fever — a contrast. 〜にもかかわらず is formal "despite". ばかりに = just because (bad result), だけあって = as expected from.',
  },
  {
    id: 'vocab-enki',
    tag: 'N2 Paraphrase · 言い換え',
    promptSegments: [
      { base: '会議', rt: 'かいぎ' },
      { base: 'は「' },
      { base: '延期', rt: 'えんき' },
      { base: '」になった。' },
    ],
    choices: [
      '中止になった',
      '早く終わった',
      '別の日に変わった',
      '場所が変わった',
    ],
    correctIndex: 2,
    explain:
      '延期 (postponed) = moved to a later date. The classic N2 trap is 中止 (cancelled) — both mean "not today", but 延期 still happens later.',
  },
  {
    id: 'vocab-haaku',
    tag: 'N2 Usage · 用法',
    promptSegments: [
      { base: '「' },
      { base: '把握', rt: 'はあく' },
      { base: '」の' },
      { base: '使', rt: 'つか' },
      { base: 'い' },
      { base: '方', rt: 'かた' },
      { base: 'として' },
      { base: '最', rt: 'もっと' },
      { base: 'もよいものはどれか。' },
    ],
    choices: [
      '社長は会社の状況を正確に把握している。',
      '電車の中で、つり革を強く把握した。',
      '昨日の試合で優勝を把握した。',
      '卒業式で先生から花束を把握した。',
    ],
    correctIndex: 0,
    explain:
      '把握 means grasping/understanding a situation accurately — not physically grabbing (つかむ), winning (獲得する), or receiving (受け取る).',
  },
]

export function JlptBuddyDrillDemo() {
  const [index, setIndex] = useState(0)
  const [showFurigana, setShowFurigana] = useState(true)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)

  const q = N2_DRILLS[index] ?? N2_DRILLS[0]
  const isAnswered = picked !== null
  const isCorrect = picked === q.correctIndex

  const handlePick = (choiceIdx: number) => {
    if (isAnswered) return
    setPicked(choiceIdx)
    if (choiceIdx === q.correctIndex) {
      setScore((s) => s + 1)
    }
  }

  const handleNext = () => {
    const next = (index + 1) % N2_DRILLS.length
    if (next === 0) setScore(0)
    setIndex(next)
    setPicked(null)
  }

  const cardStyle: CSSProperties = {
    borderRadius: 12,
    border: '1px solid rgb(228,228,236)',
    background: '#f8f9fc',
    padding: 15,
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    fontFamily: FONT,
  }

  return (
    <div style={cardStyle}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              padding: '3px 8px',
              borderRadius: 6,
              background: 'rgba(244,63,94,0.12)',
              color: '#e11d48',
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            {q.tag}
          </span>
          <span
            style={{
              fontFamily: MONO,
              fontSize: 11,
              color: 'rgb(113,113,122)',
            }}
          >
            Q{index + 1}/{N2_DRILLS.length} · Score {score}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowFurigana((v) => !v)}
          style={{
            padding: '4px 10px',
            borderRadius: 8,
            border: showFurigana
              ? '1px solid rgb(24,24,27)'
              : '1px solid rgb(212,212,216)',
            background: showFurigana ? 'rgb(24,24,27)' : 'white',
            color: showFurigana ? 'white' : 'rgb(63,63,70)',
            fontSize: 11.5,
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          漢 Furigana: {showFurigana ? 'ON' : 'OFF'}
        </button>
      </div>

      <div
        lang="ja"
        style={{
          padding: '14px 16px',
          borderRadius: 12,
          background: 'white',
          border: '1px solid rgb(232,232,238)',
          fontSize: 17,
          fontWeight: 500,
          lineHeight: 2.1,
          color: 'rgb(24,24,27)',
        }}
      >
        {q.promptSegments.map((seg, i) =>
          seg.rt && showFurigana ? (
            <ruby key={`${q.id}-${i}`}>
              {seg.base}
              <rt style={{ fontSize: 10, color: '#e11d48', fontWeight: 500 }}>
                {seg.rt}
              </rt>
            </ruby>
          ) : (
            <span key={`${q.id}-${i}`}>{seg.base}</span>
          ),
        )}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
          gap: 7,
        }}
      >
        {q.choices.map((choice, idx) => {
          let border = '1px solid rgb(224,224,232)'
          let bg = 'white'
          let color = 'rgb(24,24,27)'

          if (isAnswered) {
            if (idx === q.correctIndex) {
              border = '1px solid rgb(22,163,74)'
              bg = 'rgb(240,253,244)'
              color = 'rgb(21,128,61)'
            } else if (idx === picked) {
              border = '1px solid rgb(225,29,72)'
              bg = 'rgb(255,241,242)'
              color = 'rgb(190,18,60)'
            }
          }

          return (
            <button
              key={choice}
              type="button"
              lang="ja"
              onClick={() => handlePick(idx)}
              style={{
                padding: '9px 11px',
                borderRadius: 10,
                border,
                background: bg,
                color,
                fontSize: 13,
                fontWeight: 500,
                textAlign: 'left',
                cursor: isAnswered ? 'default' : 'pointer',
              }}
            >
              <span
                style={{
                  opacity: 0.45,
                  marginRight: 7,
                  fontFamily: MONO,
                  fontSize: 11,
                }}
              >
                {idx + 1}.
              </span>
              {choice}
            </button>
          )
        })}
      </div>

      {isAnswered && (
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 10,
            background: isCorrect ? 'rgb(240,253,244)' : 'rgb(255,241,242)',
            border: `1px solid ${
              isCorrect ? 'rgb(187,247,208)' : 'rgb(254,205,211)'
            }`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              flex: '1 1 240px',
              fontSize: 12,
              lineHeight: 1.5,
              color: 'rgb(39,39,42)',
            }}
          >
            <strong>{isCorrect ? '✓ Correct — ' : '× Not quite — '}</strong>
            {q.explain}
          </span>
          <button
            type="button"
            onClick={handleNext}
            style={{
              padding: '6px 12px',
              borderRadius: 8,
              border: 0,
              background: 'rgb(24,24,27)',
              color: 'white',
              fontSize: 11.5,
              fontWeight: 600,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {index + 1 === N2_DRILLS.length ? 'Restart drill ↻' : 'Next question →'}
          </button>
        </div>
      )}
    </div>
  )
}
