import { useId, useState } from 'react'
import type { CSSProperties } from 'react'
import { useMediaQuery } from '../hooks/useMediaQuery'
import {
  ABOUT_ICON,
  EMAIL_ICON,
  GITHUB_ICON,
  GITHUB_URL,
  LINKEDIN_ICON,
  LINKEDIN_URL,
  RESUME_ICON,
} from '../data/projects'

const FONT = 'var(--font-sans)'

type DockIconProps = {
  index: number
  hoveredIndex: number | null
  onHoverChange: (index: number | null) => void
  label: string
  src: string
  href?: string
  onClick?: () => void
  newTab?: boolean
  compact?: boolean
  active?: boolean
}

function DockIcon({
  index,
  hoveredIndex,
  onHoverChange,
  label,
  src,
  href,
  onClick,
  newTab = true,
  compact = false,
  active = false,
}: DockIconProps) {
  const tooltipId = useId()
  const isHovered = hoveredIndex === index
  const distance =
    hoveredIndex === null ? 99 : Math.abs(hoveredIndex - index)

  const scale = compact
    ? isHovered
      ? 1.08
      : 1
    : distance === 0
      ? 1.24
      : distance === 1
        ? 1.1
        : 1

  const translateY = compact
    ? 0
    : distance === 0
      ? -7
      : distance === 1
        ? -2
        : 0

  const size = compact ? 42 : 48

  const iconStyle: CSSProperties = {
    width: size,
    height: size,
    borderRadius: '26%',
    overflow: 'hidden',
    padding: 0,
    border: '1px solid rgba(255,255,255,0.18)',
    background: 'rgba(255,255,255,0.08)',
    display: 'block',
    cursor: 'pointer',
    transform: `translateY(${translateY}px) scale(${scale})`,
    transformOrigin: 'center bottom',
    transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
    flexShrink: 0,
    lineHeight: 0,
    boxShadow: isHovered
      ? '0 10px 22px rgba(0,0,0,0.34)'
      : '0 4px 10px rgba(0,0,0,0.2)',
  }

  const image = (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      draggable={false}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
        pointerEvents: 'none',
      }}
    />
  )

  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
      onMouseEnter={() => onHoverChange(index)}
      onMouseLeave={() => onHoverChange(null)}
      onFocus={() => onHoverChange(index)}
      onBlur={() => onHoverChange(null)}
    >
      <div
        id={tooltipId}
        role="tooltip"
        aria-hidden={!isHovered}
        style={{
          position: 'absolute',
          bottom: 'calc(100% + 16px)',
          left: '50%',
          transform: `translateX(-50%) translateY(${isHovered ? 0 : 4}px)`,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.14s ease, transform 0.16s ease',
          pointerEvents: 'none',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          whiteSpace: 'nowrap',
          zIndex: 10,
        }}
      >
        <span
          style={{
            padding: '5px 11px',
            borderRadius: 999,
            background: 'rgba(20,24,34,0.92)',
            border: '1px solid rgba(255,255,255,0.16)',
            boxShadow: '0 6px 20px rgba(0,0,0,0.34)',
            fontFamily: FONT,
            fontWeight: 500,
            fontSize: 11.5,
            letterSpacing: '-0.02em',
            color: 'white',
            lineHeight: 1.2,
          }}
        >
          {label}
        </span>
      </div>

      {href ? (
        <a
          href={href}
          target={newTab ? '_blank' : undefined}
          rel={newTab ? 'noreferrer noopener' : undefined}
          aria-label={label}
          aria-describedby={tooltipId}
          style={iconStyle}
        >
          {image}
        </a>
      ) : (
        <button
          type="button"
          aria-label={label}
          aria-describedby={tooltipId}
          onClick={onClick}
          style={iconStyle}
        >
          {image}
        </button>
      )}

      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: -7,
          width: 4,
          height: 4,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.9)',
          opacity: active ? 1 : 0,
          transform: `scale(${active ? 1 : 0.4})`,
          transition: 'opacity 0.18s ease, transform 0.18s ease',
        }}
      />
    </div>
  )
}

type DockBarProps = {
  activePanel: 'about' | 'resume' | null
  onOpenAbout: () => void
  onOpenResume: () => void
  onCopyEmail: () => void
  mobile?: boolean
}

export function DockBar({
  activePanel,
  onOpenAbout,
  onOpenResume,
  onCopyEmail,
  mobile = false,
}: DockBarProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const narrow = useMediaQuery('(max-width: 390px)')
  const compact = mobile || narrow

  const dockStyle: CSSProperties = {
    position: mobile ? 'fixed' : 'absolute',
    bottom: mobile ? 'max(14px, env(safe-area-inset-bottom))' : 34,
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 25,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: compact ? 10 : 14,
    padding: compact ? '9px 12px 11px' : '10px 14px 12px',
    borderRadius: compact ? 22 : 26,
    background: 'rgba(14, 19, 30, 0.48)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(20px) saturate(165%)',
    WebkitBackdropFilter: 'blur(20px) saturate(165%)',
    boxShadow:
      '0 18px 46px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.16)',
  }

  const dividerStyle: CSSProperties = {
    width: 1,
    height: compact ? 36 : 42,
    background: 'rgba(255,255,255,0.2)',
    borderRadius: 64,
    flexShrink: 0,
  }

  return (
    <nav style={dockStyle} aria-label="Portfolio links">
      <DockIcon
        index={0}
        hoveredIndex={hoveredIndex}
        onHoverChange={setHoveredIndex}
        label="About Me"
        src={ABOUT_ICON}
        onClick={onOpenAbout}
        compact={compact}
        active={activePanel === 'about'}
      />
      <DockIcon
        index={1}
        hoveredIndex={hoveredIndex}
        onHoverChange={setHoveredIndex}
        label="履歴書 / CV"
        src={RESUME_ICON}
        onClick={onOpenResume}
        compact={compact}
        active={activePanel === 'resume'}
      />
      <span aria-hidden="true" style={dividerStyle} />
      <DockIcon
        index={2}
        hoveredIndex={hoveredIndex}
        onHoverChange={setHoveredIndex}
        label="Copy Email"
        src={EMAIL_ICON}
        onClick={onCopyEmail}
        compact={compact}
      />
      <DockIcon
        index={3}
        hoveredIndex={hoveredIndex}
        onHoverChange={setHoveredIndex}
        label="GitHub"
        src={GITHUB_ICON}
        href={GITHUB_URL}
        compact={compact}
      />
      <DockIcon
        index={4}
        hoveredIndex={hoveredIndex}
        onHoverChange={setHoveredIndex}
        label="LinkedIn"
        src={LINKEDIN_ICON}
        href={LINKEDIN_URL}
        compact={compact}
      />
    </nav>
  )
}
