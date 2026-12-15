import { useEffect, useRef, useState } from 'react'
import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  ReactNode,
} from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'

const FONT = 'var(--font-sans)'

type WindowShellProps = {
  title: string
  children: ReactNode
  onClose: () => void
  wide?: boolean
  headerRight?: ReactNode
}

export function WindowShell({
  title,
  children,
  onClose,
  wide = false,
  headerRight,
}: WindowShellProps) {
  const isMobile = useMediaQuery('(max-width: 767px)')
  const [maximized, setMaximized] = useState(false)
  const [lightsHovered, setLightsHovered] = useState(false)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const dragCleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  useEffect(() => () => dragCleanupRef.current?.(), [])

  const handleTitlePointerDown = (
    event: ReactPointerEvent<HTMLDivElement>,
  ) => {
    if (isMobile || maximized) return
    if (event.button !== 0 || event.pointerType === 'touch') return
    if ((event.target as HTMLElement).closest('button, a')) return

    event.preventDefault()
    dragCleanupRef.current?.()
    setIsDragging(true)

    const startX = event.clientX
    const startY = event.clientY
    const origin = offset

    const onPointerMove = (moveEvent: PointerEvent) => {
      setOffset({
        x: origin.x + moveEvent.clientX - startX,
        y: origin.y + moveEvent.clientY - startY,
      })
    }

    const detach = () => {
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
      dragCleanupRef.current = null
    }

    const onPointerUp = () => {
      detach()
      setIsDragging(false)
    }

    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    dragCleanupRef.current = detach
  }

  const toggleMaximize = () => {
    setMaximized((prev) => {
      if (!prev) setOffset({ x: 0, y: 0 })
      return !prev
    })
  }

  const overlayStyle: CSSProperties = {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    alignItems: isMobile ? 'flex-end' : 'center',
    justifyContent: 'center',
    padding: isMobile ? 0 : '40px 16px 24px',
    background: 'rgba(5, 9, 18, 0.42)',
    backdropFilter: 'blur(6px)',
    WebkitBackdropFilter: 'blur(6px)',
    zIndex: 50,
  }

  const dragWrapperStyle: CSSProperties = {
    width: isMobile ? '100%' : undefined,
    maxWidth: '100%',
    transform:
      isMobile || maximized
        ? 'none'
        : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: isDragging
      ? 'none'
      : 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
  }

  const panelStyle: CSSProperties = isMobile
    ? {
        width: '100%',
        height: '92dvh',
        borderRadius: '22px 22px 0 0',
        background: 'white',
        boxShadow: '0 -18px 60px rgba(0,0,0,0.35)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        fontFamily: FONT,
        color: 'rgb(24,24,27)',
      }
    : {
        width: maximized
          ? 'min(1180px, 94vw)'
          : wide
            ? 'min(880px, 92vw)'
            : 'min(740px, 92vw)',
        maxHeight: maximized ? '86dvh' : '78dvh',
        borderRadius: 22,
        background: 'white',
        border: '1px solid rgba(255,255,255,0.55)',
        boxShadow:
          '0 36px 96px rgba(0,0,0,0.38), 0 0 0 1px rgba(0,0,0,0.08)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        fontFamily: FONT,
        color: 'rgb(24,24,27)',
        transition:
          'width 0.28s cubic-bezier(0.22, 1, 0.36, 1), max-height 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
      }

  const titleBarStyle: CSSProperties = {
    height: isMobile ? 54 : 44,
    flexShrink: 0,
    padding: isMobile ? '6px 14px 0' : '0 14px',
    borderBottom: '1px solid rgb(232,232,237)',
    background: 'rgba(252,252,253,0.92)',
    cursor: isMobile || maximized ? 'default' : isDragging ? 'grabbing' : 'grab',
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    userSelect: 'none',
    WebkitUserSelect: 'none',
    position: 'relative',
  }

  const titleStyle: CSSProperties = {
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: isMobile ? 15 : 13.5,
    lineHeight: 1.2,
    color: isMobile ? 'rgb(24,24,27)' : 'rgb(112,112,118)',
    letterSpacing: '-0.02em',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    minWidth: 0,
    flex: 1,
  }

  const bodyStyle: CSSProperties = {
    flex: 1,
    overflowY: 'auto',
    padding: isMobile
      ? '14px 14px max(24px, env(safe-area-inset-bottom))'
      : 18,
    minHeight: 0,
    overscrollBehavior: 'contain',
  }

  const bodyContentStyle: CSSProperties = {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    flexShrink: 0,
  }

  const lights = [
    {
      color: 'rgb(255,95,87)',
      symbol: '×',
      label: 'Close window',
      onClick: onClose,
    },
    {
      color: 'rgb(254,188,46)',
      symbol: '−',
      label: 'Minimize window',
      onClick: onClose,
    },
    {
      color: 'rgb(40,200,64)',
      symbol: maximized ? '↙' : '+',
      label: maximized ? 'Restore window size' : 'Expand window',
      onClick: toggleMaximize,
    },
  ]

  return (
    <div
      className="fade-in window-overlay"
      style={overlayStyle}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="window-drag-wrapper" style={dragWrapperStyle}>
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className={`${isMobile ? 'sheet-up' : 'spring-in'} window-panel`}
          style={panelStyle}
        >
          <div
            className="window-titlebar"
            style={titleBarStyle}
            onPointerDown={handleTitlePointerDown}
            onDoubleClick={!isMobile ? toggleMaximize : undefined}
          >
            {isMobile && (
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: 6,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: 36,
                  height: 4,
                  borderRadius: 999,
                  background: 'rgb(212,212,218)',
                }}
              />
            )}

            {!isMobile && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                  flexShrink: 0,
                }}
                onMouseEnter={() => setLightsHovered(true)}
                onMouseLeave={() => setLightsHovered(false)}
              >
                {lights.map((light) => (
                  <button
                    key={light.label}
                    type="button"
                    aria-label={light.label}
                    title={light.label}
                    onClick={light.onClick}
                    style={{
                      width: 20,
                      height: 20,
                      padding: 0,
                      border: 0,
                      borderRadius: '50%',
                      background: 'transparent',
                      cursor: 'pointer',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span
                      aria-hidden="true"
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: '50%',
                        background: light.color,
                        boxShadow: 'inset 0 0 0 0.5px rgba(0,0,0,0.12)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 9,
                        fontWeight: 700,
                        lineHeight: 1,
                        color: lightsHovered
                          ? 'rgba(0,0,0,0.62)'
                          : 'transparent',
                        transition: 'color 0.12s ease',
                      }}
                    >
                      {light.symbol}
                    </span>
                  </button>
                ))}
              </div>
            )}

            <span style={titleStyle}>{title}</span>

            {headerRight}

            {isMobile && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: '1px solid rgb(228,228,233)',
                  background: 'rgb(245,245,247)',
                  color: 'rgb(24,24,27)',
                  fontFamily: FONT,
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              >
                Done
              </button>
            )}
          </div>

          <div className="portfolio-scroll window-body" style={bodyStyle}>
            <div style={bodyContentStyle}>{children}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
