import { useState } from 'react'
import type { CSSProperties } from 'react'
import { useTokyoTime } from '../hooks/useTokyoTime'

const FONT = 'var(--font-sans)'

type HeroIntroProps = {
  onOpenAbout: () => void
  onOpenAI: () => void
  onOpenSpotlight: () => void
}

export function HeroIntro({
  onOpenAbout,
  onOpenAI,
  onOpenSpotlight,
}: HeroIntroProps) {
  const [textHovered, setTextHovered] = useState(false)
  const [pillHovered, setPillHovered] = useState(false)
  const tokyoTime = useTokyoTime()

  const wrapperStyle: CSSProperties = {
    position: 'absolute',
    left: '50%',
    top: '47%',
    transform: `translate(-50%, -50%) translateY(${textHovered ? -2 : 0}px)`,
    zIndex: 3,
    width: 'min(540px, 42vw)',
    minWidth: 340,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    color: 'white',
    fontFamily: FONT,
    transition: 'transform 0.35s ease',
  }

  const scrimStyle: CSSProperties = {
    position: 'absolute',
    inset: -80,
    zIndex: -1,
    background:
      'radial-gradient(ellipse at center, rgba(4,9,17,0.56) 0%, rgba(4,9,17,0.26) 48%, rgba(4,9,17,0) 74%)',
    pointerEvents: 'none',
  }

  const pillStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '7px 12px',
    border: `1px solid ${
      pillHovered ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.24)'
    }`,
    borderRadius: 999,
    background: pillHovered
      ? 'rgba(255,255,255,0.95)'
      : 'rgba(6,12,22,0.46)',
    color: pillHovered ? 'rgb(17,17,19)' : 'rgba(255,255,255,0.88)',
    cursor: 'pointer',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    transition:
      'background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease',
    fontFamily: FONT,
    lineHeight: 1.2,
  }

  const pinStyle: CSSProperties = {
    width: 12,
    height: 14,
    flexShrink: 0,
    transform: pillHovered ? 'translateY(-1px) scale(1.08)' : 'none',
    transition: 'transform 0.25s cubic-bezier(0.34,1.56,0.64,1)',
  }

  const pillTextStyle: CSSProperties = {
    fontWeight: 500,
    fontSize: 11.5,
    letterSpacing: '-0.015em',
    whiteSpace: 'nowrap',
  }

  const pillDividerStyle: CSSProperties = {
    width: 1,
    height: 11,
    background: pillHovered ? 'rgba(17,17,19,0.18)' : 'rgba(255,255,255,0.22)',
  }

  const timeStyle: CSSProperties = {
    fontFamily: 'var(--font-mono)',
    fontWeight: 500,
    fontSize: 10.5,
    letterSpacing: '0.02em',
    fontVariantNumeric: 'tabular-nums',
    color: pillHovered ? 'rgba(17,17,19,0.62)' : 'rgba(255,255,255,0.6)',
    whiteSpace: 'nowrap',
  }

  const headlineStyle: CSSProperties = {
    margin: '20px 0 0',
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 'clamp(34px, 3.6vw, 52px)',
    lineHeight: 1.02,
    letterSpacing: '-0.05em',
    color: 'rgb(249,250,252)',
    textShadow: '0 4px 32px rgba(0,0,0,0.44)',
    textWrap: 'balance',
  }

  const cityStyle: CSSProperties = {
    position: 'relative',
    display: 'inline-block',
    color: textHovered ? 'rgb(126,184,255)' : 'rgb(249,250,252)',
    transition: 'color 0.25s ease',
  }

  const cityUnderlineStyle: CSSProperties = {
    position: 'absolute',
    left: 0,
    bottom: '0.02em',
    width: textHovered ? '100%' : '0%',
    height: '0.048em',
    borderRadius: 2,
    background: 'rgb(86,157,255)',
    transition: 'width 0.35s cubic-bezier(0.22,1,0.36,1)',
  }

  const sublineStyle: CSSProperties = {
    margin: '14px 0 0',
    maxWidth: 370,
    fontFamily: FONT,
    fontWeight: 400,
    fontSize: 14,
    lineHeight: 1.6,
    letterSpacing: '-0.015em',
    color: textHovered
      ? 'rgba(255,255,255,0.88)'
      : 'rgba(255,255,255,0.68)',
    textShadow: '0 2px 18px rgba(0,0,0,0.42)',
    transition: 'color 0.25s ease',
    textWrap: 'pretty',
  }

  const actionsRowStyle: CSSProperties = {
    marginTop: 22,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
  }

  const quickButtonStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
    padding: '7px 12px',
    borderRadius: 999,
    border: '1px solid rgba(255,255,255,0.18)',
    background: 'rgba(8,14,24,0.46)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    color: 'rgba(255,255,255,0.86)',
    fontFamily: FONT,
    fontSize: 11.5,
    fontWeight: 500,
    letterSpacing: '-0.01em',
    cursor: 'pointer',
  }

  return (
    <div style={wrapperStyle}>
      <div style={scrimStyle} aria-hidden="true" />

      <button
        type="button"
        style={pillStyle}
        onClick={onOpenAbout}
        onMouseEnter={() => setPillHovered(true)}
        onMouseLeave={() => setPillHovered(false)}
        onFocus={() => setPillHovered(true)}
        onBlur={() => setPillHovered(false)}
        aria-label={`Tokyo, Japan. Local time ${tokyoTime} JST. Open about Emmanuel.`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 16 20"
          fill="none"
          style={pinStyle}
        >
          <path
            d="M8 1.5c-3.4 0-6.1 2.7-6.1 6.1 0 4.5 6.1 10.9 6.1 10.9s6.1-6.4 6.1-10.9c0-3.4-2.7-6.1-6.1-6.1z"
            fill={pillHovered ? 'rgb(0,102,221)' : 'rgb(104,166,255)'}
          />
          <circle cx="8" cy="7.6" r="2.2" fill="white" />
        </svg>
        <span style={pillTextStyle}>Emmanuel Dumitrache · Tokyo</span>
        <span aria-hidden="true" style={pillDividerStyle} />
        <span style={timeStyle}>{tokyoTime} JST</span>
      </button>

      <div
        onMouseEnter={() => setTextHovered(true)}
        onMouseLeave={() => setTextHovered(false)}
      >
        <h1 style={headlineStyle}>
          Full-stack &amp; AI engineer
          <br />
          based in{' '}
          <span style={cityStyle}>
            Tokyo.
            <span aria-hidden="true" style={cityUnderlineStyle} />
          </span>
        </h1>
        <p style={sublineStyle}>
          Shipping production web apps, LLM-powered workflows, and real-time
          Rust systems — end to end.
        </p>
      </div>

      <div style={actionsRowStyle}>
        <button
          type="button"
          className="glass-pill"
          style={quickButtonStyle}
          onClick={onOpenSpotlight}
        >
          <svg
            aria-hidden="true"
            width="12"
            height="12"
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
          <span>Quick jump</span>
          <kbd
            style={{
              padding: '1px 5px',
              borderRadius: 4,
              background: 'rgba(255,255,255,0.12)',
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              color: 'rgba(255,255,255,0.78)',
            }}
          >
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          className="glass-pill"
          style={{
            ...quickButtonStyle,
            borderColor: 'rgba(125,211,252,0.34)',
            background: 'rgba(14, 116, 144, 0.34)',
            color: 'rgb(224,242,254)',
          }}
          onClick={onOpenAI}
        >
          <span aria-hidden="true">✦</span>
          <span>AI Engineering</span>
        </button>

        <button
          type="button"
          className="glass-pill"
          style={quickButtonStyle}
          onClick={onOpenAbout}
        >
          <span>About &amp; CV</span>
          <span aria-hidden="true" style={{ opacity: 0.6 }}>
            →
          </span>
        </button>
      </div>
    </div>
  )
}
