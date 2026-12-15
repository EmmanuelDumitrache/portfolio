import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { GITHUB_ICON } from '../data/projects'
import type { Project } from '../data/projects'
import { useMediaQuery } from '../hooks/useMediaQuery'
import {
  AgentRankingLiveDemo,
  JlptBuddyDrillDemo,
  KairoPipelineDemo,
  NihongoChatDemo,
} from './ProjectDemos'
import { WindowShell } from './WindowShell'

const FONT = 'var(--font-sans)'
const INK = 'rgb(24,24,27)'
const MUTED = 'rgb(88,88,96)'
const SUBTLE = 'rgb(144,144,152)'
const ACCENT = 'rgb(0,102,221)'

type WindowTab = 'showcase' | 'architecture' | 'features'

type ProjectWindowProps = {
  project: Project
  projectIndex: number
  totalProjects: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

function renderDemo(kind: Project['demoKind']) {
  if (kind === 'agentranking-live') return <AgentRankingLiveDemo />
  if (kind === 'kairo-pipeline') return <KairoPipelineDemo />
  if (kind === 'nihongo-chat') return <NihongoChatDemo />
  if (kind === 'jlpt-drill') return <JlptBuddyDrillDemo />
  return null
}

export function ProjectWindow({
  project,
  projectIndex,
  totalProjects,
  onClose,
  onPrev,
  onNext,
}: ProjectWindowProps) {
  const [activeTab, setActiveTab] = useState<WindowTab>('showcase')
  const [showDemo, setShowDemo] = useState(Boolean(project.defaultToDemo))
  const [galleryIndex, setGalleryIndex] = useState(0)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const narrowTitlebar = useMediaQuery('(max-width: 420px)')

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (lightboxOpen) {
        if (event.key === 'Escape') {
          event.stopPropagation()
          setLightboxOpen(false)
        }
        return
      }
      const target = event.target as HTMLElement | null
      if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') return
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onPrev()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [lightboxOpen, onNext, onPrev])

  const gallery = project.gallery?.length
    ? project.gallery
    : [
        {
          label: project.previewLabel,
          src: project.previewImage,
          caption: project.previewCaption,
        },
      ]

  const currentShot = gallery[galleryIndex] ?? gallery[0]
  const hasGitHub = Boolean(project.githubUrl)
  const hasLive = Boolean(project.liveUrl)
  const hasSecondaryLive = Boolean(project.secondaryLiveUrl)
  const hasDemo = Boolean(project.demoKind)

  const navButtonStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 28,
    borderRadius: 8,
    border: '1px solid rgb(232,232,237)',
    background: 'white',
    color: 'rgb(63,63,70)',
    cursor: 'pointer',
    fontSize: 13,
    lineHeight: 1,
  }

  const headerRight = (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
      {!narrowTitlebar && (
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontVariantNumeric: 'tabular-nums',
            color: SUBTLE,
            marginRight: 2,
          }}
        >
          {String(projectIndex + 1).padStart(2, '0')} /{' '}
          {String(totalProjects).padStart(2, '0')}
        </span>
      )}
      <button
        type="button"
        style={navButtonStyle}
        onClick={onPrev}
        aria-label="Previous project"
        title="Previous project (←)"
      >
        ‹
      </button>
      <button
        type="button"
        style={navButtonStyle}
        onClick={onNext}
        aria-label="Next project"
        title="Next project (→)"
      >
        ›
      </button>
    </div>
  )

  const coverStyle: CSSProperties = {
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    padding: 18,
    borderRadius: 20,
    background: project.themeGradient,
    color: 'white',
    border: '1px solid rgba(255,255,255,0.08)',
  }

  const primaryCtaStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 12px',
    borderRadius: 9,
    background: 'white',
    color: INK,
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 12,
    lineHeight: 1.2,
    letterSpacing: '-0.015em',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    boxShadow: '0 8px 22px rgba(0,0,0,0.22)',
  }

  const secondaryCtaStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '8px 11px',
    borderRadius: 9,
    border: '1px solid rgba(255,255,255,0.22)',
    background: 'rgba(255,255,255,0.09)',
    color: 'rgba(255,255,255,0.92)',
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 11.5,
    lineHeight: 1.2,
    letterSpacing: '-0.01em',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
  }

  const sectionLabelStyle: CSSProperties = {
    margin: 0,
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 10,
    lineHeight: 1.2,
    letterSpacing: '0.09em',
    textTransform: 'uppercase',
    color: SUBTLE,
  }

  const metaCellStyle: CSSProperties = {
    padding: '10px 12px',
    borderRadius: 10,
    background: 'rgb(248,248,250)',
    display: 'flex',
    flexDirection: 'column',
    gap: 3,
    minWidth: 0,
  }

  const tabs: Array<{ id: WindowTab; label: string }> = [
    {
      id: 'showcase',
      label: hasDemo ? 'Showcase & Demo' : 'Showcase',
    },
    {
      id: 'architecture',
      label: project.aiBadge ? 'AI & Architecture' : 'Architecture',
    },
    { id: 'features', label: 'Features & Stack' },
  ]

  return (
    <>
      <WindowShell
        title={project.title}
        onClose={onClose}
        wide
        headerRight={headerRight}
      >
        <div style={coverStyle}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 14,
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                flex: '1 1 260px',
                minWidth: 0,
              }}
            >
              <img
                src={project.thumbnail}
                alt=""
                width={68}
                height={68}
                style={{
                  width: 68,
                  height: 68,
                  flexShrink: 0,
                  borderRadius: 17,
                  objectFit: 'cover',
                  display: 'block',
                  border: '1px solid rgba(255,255,255,0.2)',
                  boxShadow: '0 14px 36px rgba(0,0,0,0.34)',
                  background: '#111622',
                }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontWeight: 500,
                      fontSize: 10,
                      letterSpacing: '0.09em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.64)',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className={project.isLive ? 'live-pulse' : undefined}
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: project.isLive
                          ? 'rgb(52,199,90)'
                          : project.accentColor,
                        flexShrink: 0,
                      }}
                    />
                    {project.statusLabel}
                  </span>

                  {project.aiBadge && (
                    <span
                      style={{
                        padding: '2px 7px',
                        borderRadius: 999,
                        background: 'rgba(56,189,248,0.16)',
                        border: '1px solid rgba(125,211,252,0.3)',
                        color: 'rgb(186,230,253)',
                        fontSize: 10,
                        fontWeight: 600,
                      }}
                    >
                      ✦ {project.aiBadge}
                    </span>
                  )}
                </div>

                <h2
                  style={{
                    margin: '4px 0 0',
                    fontFamily: FONT,
                    fontWeight: 600,
                    fontSize: 'clamp(23px, 2.8vw, 30px)',
                    lineHeight: 1.06,
                    letterSpacing: '-0.04em',
                    color: 'white',
                  }}
                >
                  {project.title}
                </h2>
                <p
                  style={{
                    margin: '4px 0 0',
                    maxWidth: 460,
                    fontWeight: 400,
                    fontSize: 13,
                    lineHeight: 1.5,
                    letterSpacing: '-0.015em',
                    color: 'rgba(255,255,255,0.74)',
                  }}
                >
                  {project.subtitle}
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 7,
                flexWrap: 'wrap',
              }}
            >
              {hasLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  style={primaryCtaStyle}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: 'rgb(34,197,94)',
                    }}
                  />
                  {project.liveLabel ?? 'Live site'}
                  <span aria-hidden="true" style={{ opacity: 0.55 }}>
                    ↗
                  </span>
                </a>
              )}

              {hasSecondaryLive && (
                <a
                  href={project.secondaryLiveUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  style={secondaryCtaStyle}
                >
                  {project.secondaryLiveLabel}
                  <span aria-hidden="true" style={{ opacity: 0.6 }}>
                    ↗
                  </span>
                </a>
              )}

              {hasGitHub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  style={hasLive ? secondaryCtaStyle : primaryCtaStyle}
                >
                  <img
                    src={GITHUB_ICON}
                    alt=""
                    width={14}
                    height={14}
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: 3,
                      filter: hasLive ? 'invert(1)' : 'none',
                    }}
                  />
                  GitHub
                  <span aria-hidden="true" style={{ opacity: 0.55 }}>
                    ↗
                  </span>
                </a>
              )}
            </div>
          </div>

          {project.metrics && project.metrics.length > 0 && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))',
                gap: 7,
              }}
            >
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    padding: '8px 11px',
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                  }}
                >
                  <span
                    style={{
                      fontSize: 9.5,
                      fontWeight: 500,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: 'rgba(255,255,255,0.48)',
                    }}
                  >
                    {metric.label}
                  </span>
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      letterSpacing: '-0.02em',
                      color: 'white',
                    }}
                  >
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Segmented Inspector Tabs */}
        <div
          role="tablist"
          aria-label="Project details sections"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            padding: 4,
            borderRadius: 12,
            background: 'rgb(244,244,247)',
            border: '1px solid rgb(235,235,240)',
            overflowX: 'auto',
          }}
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: '1 0 auto',
                  padding: '8px 12px',
                  borderRadius: 9,
                  border: 0,
                  background: active ? 'white' : 'transparent',
                  color: active ? INK : MUTED,
                  boxShadow: active ? '0 2px 8px rgba(0,0,0,0.07)' : 'none',
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: '-0.015em',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'background-color 0.15s ease, color 0.15s ease',
                }}
              >
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* TAB 1: SHOWCASE & INTERACTIVE DEMO */}
        {activeTab === 'showcase' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                border: '1px solid rgb(235,235,239)',
                background: 'rgb(249,249,251)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  padding: '9px 12px',
                  borderBottom: '1px solid rgb(238,238,242)',
                  background: 'white',
                  flexWrap: 'wrap',
                }}
              >
                <span style={sectionLabelStyle}>
                  {showDemo && project.demoLabel
                    ? `Interactive · ${project.demoLabel}`
                    : project.previewLabel}
                </span>

                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                  {hasDemo && (
                    <button
                      type="button"
                      onClick={() => setShowDemo(true)}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        padding: '4px 9px',
                        borderRadius: 7,
                        border: showDemo
                          ? '1px solid rgb(0,102,221)'
                          : '1px solid rgba(0,102,221,0.32)',
                        background: showDemo
                          ? ACCENT
                          : 'rgba(0,102,221,0.08)',
                        color: showDemo ? 'white' : ACCENT,
                        fontSize: 11,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      <span aria-hidden="true">▶</span>
                      {project.demoLabel ?? 'Interactive Demo'}
                    </button>
                  )}

                  {gallery.map((shot, idx) => {
                    const active = !showDemo && idx === galleryIndex
                    return (
                      <button
                        key={shot.label}
                        type="button"
                        onClick={() => {
                          setShowDemo(false)
                          setGalleryIndex(idx)
                        }}
                        style={{
                          padding: '4px 9px',
                          borderRadius: 7,
                          border: active
                            ? '1px solid rgb(24,24,27)'
                            : '1px solid rgb(230,230,236)',
                          background: active ? INK : 'rgb(248,248,250)',
                          color: active ? 'white' : MUTED,
                          fontSize: 11,
                          fontWeight: 600,
                          cursor: 'pointer',
                        }}
                      >
                        {shot.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div style={{ padding: 12 }}>
                {showDemo && hasDemo ? (
                  renderDemo(project.demoKind)
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 9,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={`Zoom ${project.title} preview image`}
                      style={{
                        position: 'relative',
                        padding: 0,
                        border: 0,
                        background: 'transparent',
                        cursor: 'zoom-in',
                        borderRadius: 11,
                        overflow: 'hidden',
                        display: 'block',
                        width: '100%',
                      }}
                    >
                      <img
                        src={currentShot.src}
                        alt={`${project.title} — ${currentShot.label}`}
                        style={{
                          width: '100%',
                          maxHeight: 420,
                          objectFit: 'contain',
                          display: 'block',
                          borderRadius: 11,
                          background: '#0f131d',
                          border: '1px solid rgba(0,0,0,0.08)',
                        }}
                      />
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          right: 10,
                          bottom: 10,
                          padding: '4px 9px',
                          borderRadius: 999,
                          background: 'rgba(10,14,22,0.78)',
                          color: 'white',
                          fontSize: 10.5,
                          fontWeight: 600,
                          backdropFilter: 'blur(6px)',
                        }}
                      >
                        Zoom ⤢
                      </span>
                    </button>
                    <span
                      style={{
                        fontSize: 11.5,
                        lineHeight: 1.45,
                        color: SUBTLE,
                      }}
                    >
                      {currentShot.caption}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 12,
              }}
            >
              <div
                style={{
                  padding: 15,
                  borderRadius: 15,
                  border: '1px solid rgb(235,235,239)',
                  background: 'white',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 9,
                }}
              >
                <span style={sectionLabelStyle}>Overview</span>
                {project.description.map((paragraph) => (
                  <p
                    key={paragraph}
                    style={{
                      margin: 0,
                      fontSize: 13,
                      lineHeight: 1.65,
                      letterSpacing: '-0.012em',
                      color: MUTED,
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: 7,
                  alignContent: 'start',
                }}
              >
                <div style={metaCellStyle}>
                  <span style={{ ...sectionLabelStyle, fontSize: 9 }}>Year</span>
                  <span style={{ fontSize: 12.5, fontWeight: 500, color: INK }}>
                    {project.year}
                  </span>
                </div>
                <div style={metaCellStyle}>
                  <span style={{ ...sectionLabelStyle, fontSize: 9 }}>Role</span>
                  <span style={{ fontSize: 12.5, fontWeight: 500, color: INK }}>
                    {project.role}
                  </span>
                </div>
                <div style={metaCellStyle}>
                  <span style={{ ...sectionLabelStyle, fontSize: 9 }}>
                    Platform
                  </span>
                  <span style={{ fontSize: 12.5, fontWeight: 500, color: INK }}>
                    {project.platform}
                  </span>
                </div>
                <div style={metaCellStyle}>
                  <span style={{ ...sectionLabelStyle, fontSize: 9 }}>
                    Source
                  </span>
                  <span style={{ fontSize: 12.5, fontWeight: 500, color: INK }}>
                    {project.sourceLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: AI & SYSTEM ARCHITECTURE */}
        {activeTab === 'architecture' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <section style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              <span style={sectionLabelStyle}>
                {project.aiBadge
                  ? 'End-to-End AI & System Pipeline'
                  : 'End-to-End System Architecture'}
              </span>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                  gap: 8,
                }}
              >
                {project.pipeline.map((stage, idx) => (
                  <div
                    key={stage.step}
                    style={{
                      padding: 13,
                      borderRadius: 14,
                      border: '1px solid rgb(232,232,238)',
                      background: 'rgb(250,250,252)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 7,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 10.5,
                          fontWeight: 700,
                          color: ACCENT,
                        }}
                      >
                        0{idx + 1}
                      </span>
                      <span
                        style={{
                          padding: '2px 6px',
                          borderRadius: 5,
                          background: 'white',
                          border: '1px solid rgb(232,232,238)',
                          fontFamily: 'var(--font-mono)',
                          fontSize: 9.5,
                          color: MUTED,
                        }}
                      >
                        {stage.tech}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 13.5,
                        fontWeight: 600,
                        letterSpacing: '-0.02em',
                        color: INK,
                      }}
                    >
                      {stage.step}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 12,
                        lineHeight: 1.55,
                        color: MUTED,
                      }}
                    >
                      {stage.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              <span style={sectionLabelStyle}>Key Engineering Decisions</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {project.decisions.map((decision) => (
                  <div
                    key={decision.title}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 12,
                      border: '1px solid rgb(235,235,240)',
                      background: 'white',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 600,
                        letterSpacing: '-0.015em',
                        color: INK,
                      }}
                    >
                      {decision.title}
                    </div>
                    <p
                      style={{
                        margin: 0,
                        fontSize: 12.5,
                        lineHeight: 1.6,
                        color: MUTED,
                      }}
                    >
                      {decision.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: FEATURES & STACK */}
        {activeTab === 'features' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <section style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              <span style={sectionLabelStyle}>What It Does</span>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                  gap: 7,
                }}
              >
                {project.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    style={{
                      display: 'flex',
                      gap: 9,
                      padding: '11px 12px',
                      borderRadius: 11,
                      border: '1px solid rgb(238,238,242)',
                      background: 'rgb(250,250,252)',
                      fontSize: 12.5,
                      lineHeight: 1.55,
                      color: MUTED,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: 17,
                        height: 17,
                        flexShrink: 0,
                        borderRadius: 5,
                        background: 'rgb(234,243,255)',
                        color: ACCENT,
                        fontWeight: 700,
                        fontSize: 9.5,
                        marginTop: 1,
                      }}
                    >
                      ✓
                    </span>
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </section>

            <section style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={sectionLabelStyle}>Tech Stack</span>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {project.stack.map((item) => (
                  <span
                    key={item}
                    style={{
                      padding: '6px 10px',
                      borderRadius: 8,
                      border: '1px solid rgb(232,232,238)',
                      background: 'white',
                      fontSize: 12,
                      fontWeight: 500,
                      color: INK,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Footer navigation */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
            padding: '12px 14px',
            borderRadius: 13,
            border: '1px solid rgb(237,237,241)',
            background: 'rgb(248,248,250)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              minWidth: 0,
            }}
          >
            <span style={sectionLabelStyle}>
              {hasGitHub ? 'Repository' : 'Live Deployment'}
            </span>
            <span
              style={{
                fontWeight: 500,
                fontSize: 12,
                lineHeight: 1.4,
                color: MUTED,
                wordBreak: 'break-all',
              }}
            >
              {project.repoName ??
                project.liveUrl?.replace(/^https?:\/\//, '') ??
                project.location}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              onClick={onPrev}
              style={{
                padding: '7px 11px',
                borderRadius: 8,
                border: '1px solid rgb(228,228,234)',
                background: 'white',
                color: INK,
                fontSize: 11.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              ← Prev
            </button>
            <button
              type="button"
              onClick={onNext}
              style={{
                padding: '7px 11px',
                borderRadius: 8,
                border: '1px solid rgb(228,228,234)',
                background: 'white',
                color: INK,
                fontSize: 11.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Next →
            </button>
            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer noopener"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: INK,
                  color: 'white',
                  fontWeight: 600,
                  fontSize: 11.5,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                {project.liveLabel ?? 'Open live'} ↗
              </a>
            )}
            {!hasLive && hasGitHub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: INK,
                  color: 'white',
                  fontWeight: 600,
                  fontSize: 11.5,
                  textDecoration: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                View on GitHub ↗
              </a>
            )}
          </div>
        </div>
      </WindowShell>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} full preview`}
          className="fade-in"
          onClick={() => setLightboxOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 95,
            background: 'rgba(5, 8, 15, 0.88)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
            gap: 12,
            cursor: 'zoom-out',
          }}
        >
          <img
            src={currentShot.src}
            alt={`${project.title} — ${currentShot.label}`}
            style={{
              maxWidth: '94vw',
              maxHeight: '82dvh',
              borderRadius: 14,
              border: '1px solid rgba(255,255,255,0.18)',
              boxShadow: '0 28px 90px rgba(0,0,0,0.65)',
              objectFit: 'contain',
            }}
          />
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              color: 'rgba(255,255,255,0.8)',
              fontSize: 12.5,
            }}
          >
            <span>{currentShot.caption}</span>
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              style={{
                padding: '5px 10px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.24)',
                background: 'rgba(255,255,255,0.12)',
                color: 'white',
                fontSize: 11.5,
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
