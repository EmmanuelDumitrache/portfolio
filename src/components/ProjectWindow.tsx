import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { GITHUB_ICON } from '../data/projects'
import type { Project } from '../data/projects'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { WindowShell } from './WindowShell'

const FONT = 'var(--font-sans)'
const INK = 'rgb(24,24,27)'
const MUTED = 'rgb(88,88,96)'
const SUBTLE = 'rgb(144,144,152)'
const ACCENT = 'rgb(0,102,221)'

type ProjectWindowProps = {
  project: Project
  projectIndex: number
  totalProjects: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export function ProjectWindow({
  project,
  projectIndex,
  totalProjects,
  onClose,
  onPrev,
  onNext,
}: ProjectWindowProps) {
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
    gap: 16,
    padding: 20,
    borderRadius: 20,
    background: project.themeGradient,
    color: 'white',
    border: '1px solid rgba(255,255,255,0.08)',
  }

  const coverTopStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 16,
    flexWrap: 'wrap',
  }

  const identityStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 14,
    flex: '1 1 240px',
    minWidth: 0,
  }

  const logoStyle: CSSProperties = {
    width: 72,
    height: 72,
    flexShrink: 0,
    borderRadius: 18,
    objectFit: 'cover',
    display: 'block',
    border: '1px solid rgba(255,255,255,0.2)',
    boxShadow: '0 14px 36px rgba(0,0,0,0.34)',
    background: '#111622',
  }

  const statusStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 10,
    lineHeight: 1.2,
    letterSpacing: '0.09em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.62)',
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

  const stackChipStyle: CSSProperties = {
    padding: '4px 8px',
    borderRadius: 6,
    border: '1px solid rgba(255,255,255,0.14)',
    background: 'rgba(255,255,255,0.08)',
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 10.5,
    lineHeight: 1.3,
    letterSpacing: '-0.01em',
    color: 'rgba(255,255,255,0.82)',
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

  const highlightCardStyle: CSSProperties = {
    display: 'flex',
    gap: 9,
    padding: '11px 12px',
    borderRadius: 11,
    border: '1px solid rgb(238,238,242)',
    background: 'rgb(250,250,252)',
    fontFamily: FONT,
    fontWeight: 400,
    fontSize: 12.5,
    lineHeight: 1.55,
    letterSpacing: '-0.01em',
    color: MUTED,
  }

  return (
    <>
      <WindowShell
        title={project.title}
        onClose={onClose}
        wide
        headerRight={headerRight}
      >
        <div style={coverStyle}>
          <div style={coverTopStyle}>
            <div style={identityStyle}>
              <img
                src={project.thumbnail}
                alt=""
                width={72}
                height={72}
                style={logoStyle}
              />
              <div style={{ minWidth: 0 }}>
                <span style={statusStyle}>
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
                <h2
                  style={{
                    margin: '4px 0 0',
                    fontFamily: FONT,
                    fontWeight: 600,
                    fontSize: 'clamp(24px, 3vw, 31px)',
                    lineHeight: 1.06,
                    letterSpacing: '-0.04em',
                    color: 'white',
                  }}
                >
                  {project.title}
                </h2>
                <p
                  style={{
                    margin: '5px 0 0',
                    maxWidth: 430,
                    fontFamily: FONT,
                    fontWeight: 400,
                    fontSize: 13.5,
                    lineHeight: 1.5,
                    letterSpacing: '-0.015em',
                    color: 'rgba(255,255,255,0.72)',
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
                gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                gap: 8,
              }}
            >
              {project.metrics.map((metric) => (
                <div
                  key={metric.label}
                  style={{
                    padding: '9px 12px',
                    borderRadius: 11,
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
                      fontSize: 13.5,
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

          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {project.stack.map((item) => (
              <span key={item} style={stackChipStyle}>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'stretch',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div
            style={{
              flex: '1.2 1 260px',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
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
              <span style={sectionLabelStyle}>{project.previewLabel}</span>
              {gallery.length > 1 ? (
                <div style={{ display: 'flex', gap: 4 }}>
                  {gallery.map((shot, idx) => (
                    <button
                      key={shot.label}
                      type="button"
                      onClick={() => setGalleryIndex(idx)}
                      style={{
                        padding: '3px 8px',
                        borderRadius: 6,
                        border:
                          idx === galleryIndex
                            ? '1px solid rgb(24,24,27)'
                            : '1px solid rgb(230,230,235)',
                        background:
                          idx === galleryIndex ? INK : 'rgb(248,248,250)',
                        color: idx === galleryIndex ? 'white' : MUTED,
                        fontSize: 10.5,
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      {shot.label}
                    </button>
                  ))}
                </div>
              ) : (
                project.previewBadge && (
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 500,
                      color: SUBTLE,
                    }}
                  >
                    {project.previewBadge}
                  </span>
                )
              )}
            </div>

            <div
              style={{
                padding: 12,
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
                  borderRadius: 10,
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
                    height: 'auto',
                    display: 'block',
                    borderRadius: 10,
                    border: '1px solid rgba(0,0,0,0.08)',
                  }}
                />
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    right: 8,
                    bottom: 8,
                    padding: '4px 8px',
                    borderRadius: 999,
                    background: 'rgba(10,14,22,0.72)',
                    color: 'white',
                    fontSize: 10,
                    fontWeight: 500,
                    backdropFilter: 'blur(6px)',
                  }}
                >
                  Zoom ⤢
                </span>
              </button>

              <span
                style={{
                  fontSize: 11,
                  lineHeight: 1.45,
                  letterSpacing: '-0.01em',
                  color: SUBTLE,
                }}
              >
                {currentShot.caption}
              </span>
            </div>
          </div>

          <div
            style={{
              flex: '1 1 240px',
              minWidth: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              padding: 16,
              borderRadius: 16,
              border: '1px solid rgb(235,235,239)',
              background: 'white',
            }}
          >
            <span style={sectionLabelStyle}>Overview</span>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
                gap: 6,
                marginTop: 'auto',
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

        <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={sectionLabelStyle}>Key Engineering &amp; Features</span>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 7,
            }}
          >
            {project.highlights.map((highlight) => (
              <div key={highlight} style={highlightCardStyle}>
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

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
            padding: '13px 14px',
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
