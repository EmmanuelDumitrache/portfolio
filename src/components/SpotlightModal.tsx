import { useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from 'react'
import {
  EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  projects,
} from '../data/projects'
import type { Project, Wallpaper } from '../data/projects'

type SpotlightItem = {
  id: string
  group: 'Projects' | 'Live Products' | 'Actions'
  title: string
  subtitle: string
  keywords: string
  badge?: string
  thumbnail?: string
  isLive?: boolean
  run: () => void
}

type SpotlightModalProps = {
  wallpaper: Wallpaper
  hasMovedIcons: boolean
  onClose: () => void
  onOpenProject: (project: Project) => void
  onOpenAI: () => void
  onOpenAbout: () => void
  onOpenResume: () => void
  onCopyEmail: () => void
  onToggleWallpaper: () => void
  onResetLayout: () => void
}

export function SpotlightModal({
  wallpaper,
  hasMovedIcons,
  onClose,
  onOpenProject,
  onOpenAI,
  onOpenAbout,
  onOpenResume,
  onCopyEmail,
  onToggleWallpaper,
  onResetLayout,
}: SpotlightModalProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const allItems = useMemo<SpotlightItem[]>(() => {
    const projectItems: SpotlightItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: 'Projects',
      title: project.title,
      subtitle: project.subtitle,
      keywords: [
        project.title,
        project.subtitle,
        project.format,
        ...project.tags,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase(),
      badge: project.year,
      thumbnail: project.thumbnail,
      isLive: project.isLive,
      run: () => {
        onClose()
        onOpenProject(project)
      },
    }))

    const liveItems: SpotlightItem[] = [
      {
        id: 'live-kairo',
        group: 'Live Products',
        title: 'Launch Kairo News Terminal',
        subtitle: 'kairo-news.com — Live AI catalyst feed & MCP',
        keywords: 'kairo news live terminal crypto stocks ai catalyst',
        badge: 'Live ↗',
        isLive: true,
        run: () => {
          onClose()
          window.open('https://kairo-news.com', '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'live-qonquer-play',
        group: 'Live Products',
        title: 'Play Qonquer 3.0 in Browser',
        subtitle: 'play.qonquer3.com — Rust + WebGPU WASM client',
        keywords: 'qonquer3 play browser game rust webgpu wasm',
        badge: 'Play ↗',
        isLive: true,
        run: () => {
          onClose()
          window.open(
            'https://play.qonquer3.com',
            '_blank',
            'noopener,noreferrer',
          )
        },
      },
      {
        id: 'live-qonquer-portal',
        group: 'Live Products',
        title: 'Visit Qonquer 3.0 Portal & Armory',
        subtitle: 'qonquer3.com — Live US-West rankings & item DB',
        keywords: 'qonquer3 portal armory rankings rust',
        badge: 'Live ↗',
        isLive: true,
        run: () => {
          onClose()
          window.open('https://qonquer3.com', '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'live-agentranking',
        group: 'Live Products',
        title: 'Open AgentRanking Demo',
        subtitle: 'agentranking-app.vercel.app — On-chain AI agent directory',
        keywords: 'agentranking demo ai agents web3 nextjs',
        badge: 'Demo ↗',
        isLive: true,
        run: () => {
          onClose()
          window.open(
            'https://agentranking-app.vercel.app',
            '_blank',
            'noopener,noreferrer',
          )
        },
      },
    ]

    const actionItems: SpotlightItem[] = [
      {
        id: 'action-ai',
        group: 'Actions',
        title: 'AI Engineering & Agent Systems',
        subtitle: 'LLM pipelines, MCP servers, x402, Gemini Vision OCR & NLP',
        keywords: 'ai llm claude gemini mcp x402 agents machine learning ocr nlp',
        badge: '✦ AI',
        run: () => {
          onClose()
          onOpenAI()
        },
      },
      {
        id: 'action-about',
        group: 'Actions',
        title: 'Open About & English Resume',
        subtitle:
          'StackCinder, Reece Tech, Inaba Foods, skills & Japan Spouse Visa',
        keywords:
          'about me resume cv bio tokyo experience skills stackcinder reece inaba spouse visa playwright qa python',
        badge: 'EN',
        run: () => {
          onClose()
          onOpenAbout()
        },
      },
      {
        id: 'action-resume-ja',
        group: 'Actions',
        title: '履歴書・職務経歴書 / Japanese CV',
        subtitle: 'Open Japanese JIS rirekisho & work history window',
        keywords:
          'japanese cv resume nihongo rirekisho 履歴書 職務経歴書 日本語 いなば食品',
        badge: '日本語',
        run: () => {
          onClose()
          onOpenResume()
        },
      },
      {
        id: 'action-download-pdf-en',
        group: 'Actions',
        title: 'Download English Resume (PDF)',
        subtitle: 'Emmanuel_Dumitrache_Resume.pdf — Full-Stack & Applied AI CV',
        keywords: 'download pdf resume cv english save file',
        badge: 'PDF ↓',
        run: () => {
          onClose()
          const link = document.createElement('a')
          link.href = '/Emmanuel_Dumitrache_Resume.pdf'
          link.download = 'Emmanuel_Dumitrache_Resume.pdf'
          link.click()
        },
      },
      {
        id: 'action-download-pdf-ja',
        group: 'Actions',
        title: '履歴書PDFをダウンロード (Japanese PDF)',
        subtitle: 'Emmanuel_Dumitrache_Resume_JA.pdf — 履歴書・職務経歴書',
        keywords: 'download pdf resume cv japanese 履歴書 職務経歴書 保存',
        badge: 'PDF ↓',
        run: () => {
          onClose()
          const link = document.createElement('a')
          link.href = '/Emmanuel_Dumitrache_Resume_JA.pdf'
          link.download = 'Emmanuel_Dumitrache_Resume_JA.pdf'
          link.click()
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        title: 'Copy Email Address',
        subtitle: EMAIL,
        keywords: 'email contact copy gmail hire reach out',
        badge: 'Copy',
        run: () => {
          onClose()
          onCopyEmail()
        },
      },
      {
        id: 'action-wallpaper',
        group: 'Actions',
        title: `Switch Wallpaper (${wallpaper.id === 'fuji' ? 'Victoria Night' : 'Mt. Fuji Dawn'})`,
        subtitle: `Currently showing ${wallpaper.name} · ${wallpaper.location}`,
        keywords: 'wallpaper background theme fuji hong kong dark light',
        badge: 'Theme',
        run: () => {
          onClose()
          onToggleWallpaper()
        },
      },
      ...(hasMovedIcons
        ? [
            {
              id: 'action-reset-layout',
              group: 'Actions' as const,
              title: 'Reset Desktop Icon Layout',
              subtitle: 'Snap dragged project icons back to their default rails',
              keywords: 'reset layout icons positions desktop',
              badge: 'Reset',
              run: () => {
                onClose()
                onResetLayout()
              },
            },
          ]
        : []),
      {
        id: 'action-github',
        group: 'Actions',
        title: 'Open GitHub Profile',
        subtitle: 'github.com/EmmanuelDumitrache',
        keywords: 'github code repos open source',
        badge: '↗',
        run: () => {
          onClose()
          window.open(GITHUB_URL, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        title: 'Open LinkedIn Profile',
        subtitle: 'linkedin.com/in/emmanueldumitrache',
        keywords: 'linkedin profile network work',
        badge: '↗',
        run: () => {
          onClose()
          window.open(LINKEDIN_URL, '_blank', 'noopener,noreferrer')
        },
      },
    ]

    return [...projectItems, ...liveItems, ...actionItems]
  }, [
    hasMovedIcons,
    onClose,
    onCopyEmail,
    onOpenAI,
    onOpenAbout,
    onOpenProject,
    onOpenResume,
    onResetLayout,
    onToggleWallpaper,
    wallpaper.id,
    wallpaper.location,
    wallpaper.name,
  ])

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.includes(q),
    )
  }, [allItems, query])

  useEffect(() => {
    const frame = requestAnimationFrame(() => inputRef.current?.focus())
    return () => cancelAnimationFrame(frame)
  }, [])

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setSelectedIndex((prev) =>
        filteredItems.length ? (prev + 1) % filteredItems.length : 0,
      )
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setSelectedIndex((prev) =>
        filteredItems.length
          ? (prev - 1 + filteredItems.length) % filteredItems.length
          : 0,
      )
      return
    }
    if (event.key === 'Enter' && filteredItems[selectedIndex]) {
      event.preventDefault()
      filteredItems[selectedIndex].run()
    }
  }

  const backdropStyle: CSSProperties = {
    position: 'fixed',
    inset: 0,
    zIndex: 80,
    background: 'rgba(5, 9, 16, 0.56)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'center',
    padding: 'max(10vh, 52px) 14px 24px',
  }

  const dialogStyle: CSSProperties = {
    width: '100%',
    maxWidth: 580,
    maxHeight: 'min(74dvh, 540px)',
    borderRadius: 20,
    border: '1px solid rgba(255,255,255,0.16)',
    background: 'rgba(17, 20, 28, 0.92)',
    backdropFilter: 'blur(26px) saturate(160%)',
    WebkitBackdropFilter: 'blur(26px) saturate(160%)',
    boxShadow: '0 28px 90px rgba(0,0,0,0.55)',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  }

  const groups: Array<SpotlightItem['group']> = [
    'Projects',
    'Live Products',
    'Actions',
  ]

  return (
    <div
      className="fade-in"
      style={backdropStyle}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
      onKeyDown={handleKeyDown}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Spotlight search"
        className="spring-in"
        style={dialogStyle}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 16px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <svg
            aria-hidden="true"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ flexShrink: 0 }}
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setSelectedIndex(0)
            }}
            placeholder="Search projects, Rust, Next.js, MCP, or actions…"
            aria-label="Search projects and actions"
            autoComplete="off"
            spellCheck={false}
            style={{
              flex: 1,
              minWidth: 0,
              border: 0,
              outline: 'none',
              background: 'transparent',
              color: 'white',
              fontSize: 15,
              fontFamily: 'var(--font-sans)',
              letterSpacing: '-0.015em',
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            style={{
              padding: '3px 7px',
              borderRadius: 6,
              border: '1px solid rgba(255,255,255,0.16)',
              background: 'rgba(255,255,255,0.06)',
              color: 'rgba(255,255,255,0.62)',
              fontSize: 11,
              fontFamily: 'var(--font-mono)',
              cursor: 'pointer',
            }}
          >
            ESC
          </button>
        </div>

        <div
          className="portfolio-scroll"
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '8px',
            overscrollBehavior: 'contain',
          }}
        >
          {filteredItems.length === 0 ? (
            <div
              style={{
                padding: '32px 16px',
                textAlign: 'center',
                color: 'rgba(255,255,255,0.52)',
                fontSize: 13,
              }}
            >
              No matching projects or actions for “{query}”.
            </div>
          ) : (
            groups.map((group) => {
              const groupItems = filteredItems.filter((i) => i.group === group)
              if (groupItems.length === 0) return null

              return (
                <div key={group} style={{ marginBottom: 8 }}>
                  <div
                    style={{
                      padding: '6px 10px 4px',
                      fontSize: 10,
                      fontWeight: 600,
                      letterSpacing: '0.09em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.42)',
                    }}
                  >
                    {group}
                  </div>
                  {groupItems.map((item) => {
                    const flatIndex = filteredItems.findIndex(
                      (candidate) => candidate.id === item.id,
                    )
                    const active = flatIndex === selectedIndex

                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={item.run}
                        onMouseEnter={() => setSelectedIndex(flatIndex)}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 11,
                          padding: '9px 10px',
                          borderRadius: 11,
                          border: 0,
                          background: active
                            ? 'rgba(56, 130, 246, 0.28)'
                            : 'transparent',
                          color: 'white',
                          textAlign: 'left',
                          cursor: 'pointer',
                          transition: 'background-color 0.12s ease',
                        }}
                      >
                        {item.thumbnail ? (
                          <img
                            src={item.thumbnail}
                            alt=""
                            width={32}
                            height={32}
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: 8,
                              objectFit: 'cover',
                              flexShrink: 0,
                              border: '1px solid rgba(255,255,255,0.16)',
                            }}
                          />
                        ) : (
                          <span
                            aria-hidden="true"
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: 8,
                              background: 'rgba(255,255,255,0.08)',
                              border: '1px solid rgba(255,255,255,0.12)',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 12,
                              color: item.isLive
                                ? 'rgb(52,199,90)'
                                : 'rgba(255,255,255,0.7)',
                              flexShrink: 0,
                            }}
                          >
                            {item.isLive ? '●' : '⌘'}
                          </span>
                        )}

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              fontSize: 13.5,
                              fontWeight: 500,
                              letterSpacing: '-0.015em',
                              color: 'white',
                            }}
                          >
                            <span
                              style={{
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {item.title}
                            </span>
                            {item.isLive && item.thumbnail && (
                              <span
                                style={{
                                  width: 6,
                                  height: 6,
                                  borderRadius: '50%',
                                  background: 'rgb(52,199,90)',
                                  flexShrink: 0,
                                }}
                              />
                            )}
                          </div>
                          <div
                            style={{
                              fontSize: 11.5,
                              color: 'rgba(255,255,255,0.56)',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              whiteSpace: 'nowrap',
                              marginTop: 1,
                            }}
                          >
                            {item.subtitle}
                          </div>
                        </div>

                        {item.badge && (
                          <span
                            style={{
                              padding: '3px 7px',
                              borderRadius: 6,
                              background: 'rgba(255,255,255,0.09)',
                              color: 'rgba(255,255,255,0.72)',
                              fontSize: 10.5,
                              fontWeight: 500,
                              whiteSpace: 'nowrap',
                              flexShrink: 0,
                            }}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              )
            })
          )}
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 14px',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            background: 'rgba(255,255,255,0.03)',
            fontSize: 11,
            color: 'rgba(255,255,255,0.45)',
          }}
        >
          <span>↑↓ Navigate · ↵ Open · 1–6 Quick open</span>
          <span>Emmanuel OS · Spotlight</span>
        </div>
      </div>
    </div>
  )
}
