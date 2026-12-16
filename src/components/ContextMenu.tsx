import { useEffect } from 'react'
import type { CSSProperties } from 'react'
import type { Wallpaper } from '../data/projects'

type ContextMenuProps = {
  x: number
  y: number
  wallpaper: Wallpaper
  hasMovedIcons: boolean
  onClose: () => void
  onOpenSpotlight: () => void
  onToggleWallpaper: () => void
  onResetLayout: () => void
  onOpenAI: () => void
  onOpenAbout: () => void
  onOpenResume: () => void
  onCopyEmail: () => void
}

type MenuItem =
  | { kind: 'divider'; id: string }
  | {
      kind: 'action'
      id: string
      label: string
      shortcut?: string
      disabled?: boolean
      run: () => void
    }

export function ContextMenu({
  x,
  y,
  wallpaper,
  hasMovedIcons,
  onClose,
  onOpenSpotlight,
  onToggleWallpaper,
  onResetLayout,
  onOpenAI,
  onOpenAbout,
  onOpenResume,
  onCopyEmail,
}: ContextMenuProps) {
  useEffect(() => {
    const closeOnKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const closeOnDown = () => onClose()
    window.addEventListener('keydown', closeOnKey)
    window.addEventListener('pointerdown', closeOnDown)
    window.addEventListener('resize', closeOnDown)
    return () => {
      window.removeEventListener('keydown', closeOnKey)
      window.removeEventListener('pointerdown', closeOnDown)
      window.removeEventListener('resize', closeOnDown)
    }
  }, [onClose])

  const menuWidth = 236
  const menuHeight = 264
  const clampedX =
    typeof window !== 'undefined'
      ? Math.min(x, window.innerWidth - menuWidth - 12)
      : x
  const clampedY =
    typeof window !== 'undefined'
      ? Math.min(y, window.innerHeight - menuHeight - 12)
      : y

  const items: MenuItem[] = [
    {
      kind: 'action',
      id: 'spotlight',
      label: 'Open Spotlight',
      shortcut: '⌘K',
      run: onOpenSpotlight,
    },
    {
      kind: 'action',
      id: 'wallpaper',
      label: `Switch to ${wallpaper.id === 'fuji' ? 'Victoria Night' : 'Mt. Fuji Dawn'}`,
      shortcut: 'W',
      run: onToggleWallpaper,
    },
    {
      kind: 'action',
      id: 'reset',
      label: 'Reset Desktop Icons',
      disabled: !hasMovedIcons,
      run: onResetLayout,
    },
    { kind: 'divider', id: 'div-1' },
    {
      kind: 'action',
      id: 'ai',
      label: '✦ AI Engineering & Systems',
      shortcut: 'I',
      run: onOpenAI,
    },
    {
      kind: 'action',
      id: 'about',
      label: 'About Me / Resume',
      shortcut: 'A',
      run: onOpenAbout,
    },
    {
      kind: 'action',
      id: 'resume',
      label: '履歴書・職務経歴書 / Japanese CV',
      shortcut: 'J',
      run: onOpenResume,
    },
    { kind: 'divider', id: 'div-2' },
    {
      kind: 'action',
      id: 'email',
      label: 'Copy Email Address',
      run: onCopyEmail,
    },
  ]

  const menuStyle: CSSProperties = {
    position: 'fixed',
    left: Math.max(12, clampedX),
    top: Math.max(40, clampedY),
    width: menuWidth,
    zIndex: 85,
    padding: 6,
    borderRadius: 14,
    border: '1px solid rgba(255,255,255,0.18)',
    background: 'rgba(18, 22, 32, 0.88)',
    backdropFilter: 'blur(22px) saturate(170%)',
    WebkitBackdropFilter: 'blur(22px) saturate(170%)',
    boxShadow: '0 20px 54px rgba(0,0,0,0.52)',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  }

  return (
    <div
      role="menu"
      aria-label="Desktop actions"
      className="fade-in"
      style={menuStyle}
      onPointerDown={(event) => event.stopPropagation()}
      onContextMenu={(event) => event.preventDefault()}
    >
      {items.map((item) => {
        if (item.kind === 'divider') {
          return (
            <div
              key={item.id}
              role="separator"
              style={{
                height: 1,
                margin: '4px 6px',
                background: 'rgba(255,255,255,0.1)',
              }}
            />
          )
        }

        return (
          <button
            key={item.id}
            type="button"
            role="menuitem"
            disabled={item.disabled}
            className="context-menu-item"
            onClick={() => {
              onClose()
              item.run()
            }}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              padding: '7px 10px',
              borderRadius: 8,
              border: 0,
              background: 'transparent',
              color: item.disabled
                ? 'rgba(255,255,255,0.32)'
                : 'rgba(255,255,255,0.9)',
              fontSize: 12.5,
              fontWeight: 500,
              letterSpacing: '-0.01em',
              textAlign: 'left',
              cursor: item.disabled ? 'default' : 'pointer',
            }}
          >
            <span>{item.label}</span>
            {item.shortcut && (
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10.5,
                  color: 'rgba(255,255,255,0.46)',
                }}
              >
                {item.shortcut}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
