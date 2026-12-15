import type { CSSProperties } from 'react'
import type { Wallpaper } from '../data/projects'
import { useTokyoTime } from '../hooks/useTokyoTime'

type MenuBarProps = {
  activeLabel: string
  wallpaper: Wallpaper
  hasMovedIcons: boolean
  onToggleWallpaper: () => void
  onResetLayout: () => void
  onOpenSpotlight: () => void
  onOpenAI: () => void
  onOpenAbout: () => void
  onOpenResume: () => void
  onCopyEmail: () => void
}

export function MenuBar({
  activeLabel,
  wallpaper,
  hasMovedIcons,
  onToggleWallpaper,
  onResetLayout,
  onOpenSpotlight,
  onOpenAI,
  onOpenAbout,
  onOpenResume,
  onCopyEmail,
}: MenuBarProps) {
  const tokyoTime = useTokyoTime()

  const barStyle: CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: 32,
    zIndex: 30,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 14px',
    background: 'rgba(8, 12, 20, 0.38)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(18px) saturate(150%)',
    WebkitBackdropFilter: 'blur(18px) saturate(150%)',
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 12,
    letterSpacing: '-0.01em',
    userSelect: 'none',
    WebkitUserSelect: 'none',
  }

  const groupStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    minWidth: 0,
  }

  const itemButtonStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    height: 22,
    padding: '0 8px',
    borderRadius: 6,
    border: '1px solid transparent',
    background: 'transparent',
    color: 'rgba(255, 255, 255, 0.82)',
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: '-0.015em',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  }

  const kbdStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '1px 5px',
    borderRadius: 4,
    background: 'rgba(255,255,255,0.12)',
    border: '1px solid rgba(255,255,255,0.14)',
    fontSize: 10,
    fontFamily: 'var(--font-mono)',
    color: 'rgba(255,255,255,0.78)',
    lineHeight: 1.3,
  }

  return (
    <header style={barStyle} aria-label="Portfolio menu bar">
      <div style={groupStyle}>
        <button
          type="button"
          className="glass-pill"
          style={{
            ...itemButtonStyle,
            fontWeight: 600,
            color: 'white',
            padding: '0 8px 0 6px',
          }}
          onClick={onOpenAbout}
          aria-label="About Emmanuel Dumitrache"
        >
          <span
            aria-hidden="true"
            style={{
              width: 15,
              height: 15,
              borderRadius: 4,
              background:
                'linear-gradient(135deg, rgb(104,166,255), rgb(0,102,221))',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 9.5,
              fontWeight: 700,
              color: 'white',
              boxShadow: '0 1px 4px rgba(0,0,0,0.28)',
            }}
          >
            E
          </span>
          <span>Emmanuel</span>
        </button>

        <span
          aria-hidden="true"
          style={{ color: 'rgba(255,255,255,0.28)', padding: '0 2px' }}
        >
          /
        </span>
        <span
          style={{
            fontSize: 12,
            fontWeight: 500,
            color: 'rgba(255,255,255,0.94)',
            padding: '0 6px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: 180,
          }}
        >
          {activeLabel}
        </span>

        <button
          type="button"
          className="glass-pill"
          style={{
            ...itemButtonStyle,
            color: 'rgb(186,230,253)',
          }}
          onClick={onOpenAI}
        >
          ✦ AI Engineering
        </button>
        <button
          type="button"
          className="glass-pill"
          style={itemButtonStyle}
          onClick={onOpenAbout}
        >
          About
        </button>
        <button
          type="button"
          className="glass-pill"
          style={itemButtonStyle}
          onClick={onOpenResume}
        >
          履歴書 / CV
        </button>
        <button
          type="button"
          className="glass-pill"
          style={itemButtonStyle}
          onClick={onCopyEmail}
        >
          Email
        </button>
        {hasMovedIcons && (
          <button
            type="button"
            className="glass-pill"
            style={{
              ...itemButtonStyle,
              color: 'rgb(147,197,253)',
              borderColor: 'rgba(147,197,253,0.24)',
              background: 'rgba(59,130,246,0.14)',
            }}
            onClick={onResetLayout}
          >
            Reset layout
          </button>
        )}
      </div>

      <div style={groupStyle}>
        <button
          type="button"
          className="glass-pill"
          style={itemButtonStyle}
          onClick={onToggleWallpaper}
          aria-label={`Switch wallpaper. Current: ${wallpaper.name}`}
          title={`Wallpaper: ${wallpaper.name} (${wallpaper.location})`}
        >
          <svg
            aria-hidden="true"
            width="13"
            height="13"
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
          <span>{wallpaper.name}</span>
        </button>

        <button
          type="button"
          className="glass-pill"
          style={{
            ...itemButtonStyle,
            borderColor: 'rgba(255,255,255,0.14)',
            background: 'rgba(255,255,255,0.08)',
            padding: '0 6px 0 8px',
          }}
          onClick={onOpenSpotlight}
          aria-label="Open Spotlight search"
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
          <span>Search</span>
          <kbd style={kbdStyle}>⌘K</kbd>
        </button>

        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '0 8px',
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            fontVariantNumeric: 'tabular-nums',
            color: 'rgba(255,255,255,0.88)',
            whiteSpace: 'nowrap',
          }}
          aria-label={`Tokyo local time ${tokyoTime} JST`}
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
          Tokyo {tokyoTime} JST
        </span>
      </div>
    </header>
  )
}
