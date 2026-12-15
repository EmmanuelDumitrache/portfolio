import type { CSSProperties } from 'react'

type ToastProps = {
  message: string | null
}

export function Toast({ message }: ToastProps) {
  if (!message) return null

  const style: CSSProperties = {
    position: 'fixed',
    left: '50%',
    top: 48,
    zIndex: 90,
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    padding: '8px 14px',
    borderRadius: 999,
    border: '1px solid rgba(255,255,255,0.18)',
    background: 'rgba(13,18,28,0.82)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    boxShadow: '0 12px 32px rgba(0,0,0,0.34)',
    color: 'rgb(245,247,250)',
    fontSize: 12,
    fontWeight: 500,
    letterSpacing: '-0.01em',
    whiteSpace: 'nowrap',
    pointerEvents: 'none',
  }

  return (
    <div role="status" aria-live="polite" className="toast-in" style={style}>
      <span
        aria-hidden="true"
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: 'rgb(52,199,90)',
          flexShrink: 0,
        }}
      />
      <span>{message}</span>
    </div>
  )
}
