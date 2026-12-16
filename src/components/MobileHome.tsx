import { useMemo, useState } from 'react'
import type { CSSProperties } from 'react'
import { ABOUT_ICON, projects } from '../data/projects'
import type { Project, Wallpaper } from '../data/projects'
import { useTokyoTime } from '../hooks/useTokyoTime'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { DockBar } from './DockBar'

type MobileFilter = 'all' | 'live' | 'ai' | 'systems'

type MobileHomeProps = {
  wallpaper: Wallpaper
  activePanel: 'about' | 'resume' | 'ai' | null
  onOpenProject: (project: Project) => void
  onOpenAI: () => void
  onOpenAbout: () => void
  onOpenResume: () => void
  onOpenSpotlight: () => void
  onToggleWallpaper: () => void
  onCopyEmail: () => void
}

export function MobileHome({
  wallpaper,
  activePanel,
  onOpenProject,
  onOpenAI,
  onOpenAbout,
  onOpenResume,
  onOpenSpotlight,
  onToggleWallpaper,
  onCopyEmail,
}: MobileHomeProps) {
  const [filter, setFilter] = useState<MobileFilter>('all')
  const tokyoTime = useTokyoTime()
  const veryNarrow = useMediaQuery('(max-width: 360px)')

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return projects
    if (filter === 'live') return projects.filter((p) => p.isLive)
    if (filter === 'ai') return projects.filter((p) => p.category === 'ai')
    return projects.filter(
      (p) => p.category === 'systems' || p.category === 'saas',
    )
  }, [filter])

  const liveCount = useMemo(
    () => projects.filter((p) => p.isLive).length,
    [],
  )

  const filters: Array<{ id: MobileFilter; label: string }> = [
    { id: 'all', label: `All (${projects.length})` },
    { id: 'live', label: `Live (${liveCount})` },
    { id: 'ai', label: 'AI & Data' },
    { id: 'systems', label: 'Apps & SaaS' },
  ]

  const containerStyle: CSSProperties = {
    position: 'relative',
    zIndex: 4,
    width: '100%',
    maxWidth: '100vw',
    height: '100dvh',
    overflowY: 'auto',
    overflowX: 'hidden',
    overscrollBehaviorY: 'contain',
    paddingTop: 'max(12px, env(safe-area-inset-top))',
    paddingBottom: 'calc(104px + env(safe-area-inset-bottom))',
    paddingLeft: 16,
    paddingRight: 16,
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    color: 'white',
  }

  const topBarStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    padding: '8px 12px',
    borderRadius: 999,
    background: 'rgba(10, 15, 26, 0.56)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    backdropFilter: 'blur(16px) saturate(150%)',
    WebkitBackdropFilter: 'blur(16px) saturate(150%)',
  }

  const iconButtonStyle: CSSProperties = {
    width: 32,
    height: 32,
    borderRadius: 999,
    border: '1px solid rgba(255,255,255,0.16)',
    background: 'rgba(255,255,255,0.08)',
    color: 'white',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
  }

  const heroCardStyle: CSSProperties = {
    padding: 18,
    borderRadius: 22,
    background: 'rgba(10, 15, 26, 0.58)',
    border: '1px solid rgba(255, 255, 255, 0.16)',
    backdropFilter: 'blur(18px) saturate(150%)',
    WebkitBackdropFilter: 'blur(18px) saturate(150%)',
    boxShadow: '0 16px 40px rgba(0, 0, 0, 0.3)',
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
  }

  const actionChipStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: '8px 12px',
    borderRadius: 11,
    border: '1px solid rgba(255,255,255,0.18)',
    background: 'rgba(255,255,255,0.09)',
    color: 'white',
    fontSize: 12.5,
    fontWeight: 600,
    letterSpacing: '-0.015em',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  }

  return (
    <>
      <div className="portfolio-scroll" style={containerStyle}>
        <header style={topBarStyle} aria-label="Status bar">
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 7,
              fontFamily: 'var(--font-mono)',
              fontSize: 11.5,
              fontVariantNumeric: 'tabular-nums',
              color: 'rgba(255,255,255,0.9)',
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
                flexShrink: 0,
              }}
            />
            <span>Tokyo · {tokyoTime} JST</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <button
              type="button"
              style={iconButtonStyle}
              onClick={onToggleWallpaper}
              aria-label={`Switch wallpaper. Current: ${wallpaper.name}`}
              title={`Wallpaper: ${wallpaper.name}`}
            >
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {wallpaper.id === 'fuji' ? (
                  <>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </>
                ) : (
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                )}
              </svg>
            </button>
            <button
              type="button"
              style={iconButtonStyle}
              onClick={onOpenSpotlight}
              aria-label="Search projects and actions"
            >
              <svg
                aria-hidden="true"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
          </div>
        </header>

        <section style={heroCardStyle} aria-label="Introduction">
          <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
            <img
              src={ABOUT_ICON}
              alt="Emmanuel Dumitrache"
              width={56}
              height={56}
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                objectFit: 'cover',
                border: '1px solid rgba(255,255,255,0.22)',
                flexShrink: 0,
              }}
            />
            <div style={{ minWidth: 0 }}>
              <h1
                style={{
                  margin: 0,
                  fontSize: 21,
                  fontWeight: 600,
                  lineHeight: 1.15,
                  letterSpacing: '-0.035em',
                  color: 'white',
                }}
              >
                Emmanuel Dumitrache
              </h1>
              <p
                style={{
                  margin: '3px 0 0',
                  fontSize: 12.5,
                  color: 'rgb(147,197,253)',
                  fontWeight: 500,
                }}
              >
                Full-Stack &amp; Applied AI Engineer · Tokyo
              </p>
            </div>
          </div>

          <p
            style={{
              margin: 0,
              fontSize: 13.5,
              lineHeight: 1.55,
              color: 'rgba(255,255,255,0.78)',
              letterSpacing: '-0.01em',
            }}
          >
            Shipping production web apps, LLM-powered workflows, and real-time
            Rust systems — end to end.
          </p>

          <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={onOpenAI}
              style={{
                ...actionChipStyle,
                background: 'rgba(14,116,144,0.38)',
                borderColor: 'rgba(125,211,252,0.36)',
                color: 'rgb(224,242,254)',
              }}
            >
              ✦ AI Stack
            </button>
            <button
              type="button"
              onClick={onOpenAbout}
              style={{
                ...actionChipStyle,
                background: 'white',
                color: 'rgb(17,17,19)',
                borderColor: 'white',
              }}
            >
              About &amp; CV
            </button>
            <button
              type="button"
              onClick={onOpenResume}
              style={actionChipStyle}
            >
              日本語 CV
            </button>
            <button
              type="button"
              onClick={onCopyEmail}
              style={actionChipStyle}
            >
              Copy Email
            </button>
          </div>
        </section>

        <section
          aria-label="Selected projects"
          style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              overflowX: 'auto',
              paddingBottom: 2,
            }}
          >
            {filters.map((item) => {
              const active = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  style={{
                    padding: '7px 12px',
                    borderRadius: 999,
                    border: `1px solid ${
                      active
                        ? 'rgba(255,255,255,0.9)'
                        : 'rgba(255,255,255,0.18)'
                    }`,
                    background: active
                      ? 'rgba(255,255,255,0.94)'
                      : 'rgba(10,15,26,0.5)',
                    color: active
                      ? 'rgb(17,17,19)'
                      : 'rgba(255,255,255,0.82)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '-0.015em',
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: veryNarrow
                ? '1fr'
                : 'repeat(2, minmax(0, 1fr))',
              gap: 11,
            }}
          >
            {filteredProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                className="mobile-card"
                onClick={() => onOpenProject(project)}
                aria-label={`Open project: ${project.title}`}
                style={{
                  textAlign: 'left',
                  minWidth: 0,
                  width: '100%',
                  overflow: 'hidden',
                  padding: 14,
                  borderRadius: 20,
                  border: '1px solid rgba(255,255,255,0.16)',
                  background: 'rgba(10, 15, 26, 0.62)',
                  backdropFilter: 'blur(18px) saturate(155%)',
                  WebkitBackdropFilter: 'blur(18px) saturate(155%)',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.28)',
                  color: 'white',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: 8,
                    width: '100%',
                  }}
                >
                  <img
                    src={project.thumbnail}
                    alt=""
                    width={48}
                    height={48}
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 13,
                      objectFit: 'cover',
                      border: '1px solid rgba(255,255,255,0.2)',
                      background: '#111622',
                      flexShrink: 0,
                    }}
                  />
                  {project.isLive ? (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        padding: '3px 7px',
                        borderRadius: 999,
                        background: 'rgba(34,197,94,0.16)',
                        border: '1px solid rgba(74,222,128,0.34)',
                        color: 'rgb(134,239,172)',
                        fontSize: 10,
                        fontWeight: 600,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: '50%',
                          background: 'rgb(74,222,128)',
                        }}
                      />
                      Live
                    </span>
                  ) : (
                    <span
                      style={{
                        padding: '3px 7px',
                        borderRadius: 999,
                        background: 'rgba(255,255,255,0.08)',
                        color: 'rgba(255,255,255,0.62)',
                        fontSize: 10,
                        fontWeight: 500,
                      }}
                    >
                      {project.year}
                    </span>
                  )}
                </div>

                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 600,
                      lineHeight: 1.2,
                      letterSpacing: '-0.025em',
                      color: 'white',
                    }}
                  >
                    {project.title}
                  </div>
                  <p
                    style={{
                      margin: '5px 0 0',
                      fontSize: 11.5,
                      lineHeight: 1.45,
                      color: 'rgba(255,255,255,0.68)',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {project.subtitle}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: 'auto',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 4,
                  }}
                >
                  {project.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: '3px 6px',
                        borderRadius: 6,
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        fontSize: 10,
                        fontWeight: 500,
                        color: 'rgba(255,255,255,0.78)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      <div
        aria-hidden="true"
        className="no-print"
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          height: 'calc(112px + env(safe-area-inset-bottom))',
          background:
            'linear-gradient(180deg, rgba(6,10,18,0) 0%, rgba(6,10,18,0.72) 65%, rgba(6,10,18,0.92) 100%)',
          pointerEvents: 'none',
          zIndex: 20,
        }}
      />

      <DockBar
        activePanel={activePanel === 'ai' ? null : activePanel}
        onOpenAbout={onOpenAbout}
        onOpenResume={onOpenResume}
        onCopyEmail={onCopyEmail}
        mobile
      />
    </>
  )
}
