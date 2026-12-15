import { useState } from 'react'
import type { CSSProperties, KeyboardEvent } from 'react'
import type { Project } from '../data/projects'
import { useDraggable } from '../hooks/useDraggable'

const FONT = 'var(--font-sans)'

type ProjectCardProps = {
  project: Project
  onOpen: (project: Project) => void
  resetVersion: number
  onIconMoved: () => void
  short?: boolean
}

const shortSlots: Record<number, number> = {
  1: 11,
  2: 26.5,
  3: 42,
  4: 58,
  5: 73.5,
  6: 89,
}

export function ProjectCard({
  project,
  onOpen,
  resetVersion,
  onIconMoved,
  short = false,
}: ProjectCardProps) {
  const [hovered, setHovered] = useState(false)
  const { pos, isDragging, onPointerDown, dragDistanceRef } = useDraggable({
    resetVersion,
    onDragEnd: (moved) => {
      if (moved) onIconMoved()
    },
  })

  const shortX = shortSlots[project.id] ?? 50
  const cardWidth = short ? 80 : 110
  const cardOffset = cardWidth / 2
  const iconSize = short ? 58 : 78

  const openProject = () => {
    if (dragDistanceRef.current < 5) onOpen(project)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onOpen(project)
    }
  }

  const cardStyle: CSSProperties = {
    position: 'absolute',
    left: short
      ? `calc(${shortX}% - ${cardOffset}px)`
      : `calc(${project.anchorX}% - ${cardOffset}px)`,
    top: short ? '18%' : `calc(${project.anchorY}% - 58px)`,
    transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${
      isDragging ? 1.06 : 1
    })`,
    zIndex: isDragging ? 20 : hovered ? 6 : 2,
    width: cardWidth,
    padding: 0,
    border: 0,
    background: 'transparent',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: short ? 5 : 8,
    cursor: isDragging ? 'grabbing' : 'pointer',
    userSelect: 'none',
    WebkitUserSelect: 'none',
    touchAction: 'none',
    willChange: 'transform',
    transition: isDragging
      ? 'none'
      : 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
  }

  const imageWrapStyle: CSSProperties = {
    position: 'relative',
    padding: short ? 6 : 9,
    borderRadius: 20,
    border: `1.5px solid ${
      hovered || isDragging ? 'rgba(255,255,255,0.34)' : 'rgba(255,255,255,0.08)'
    }`,
    background:
      hovered || isDragging ? 'rgba(10,16,28,0.38)' : 'rgba(10,16,28,0.14)',
    backdropFilter: 'blur(8px)',
    WebkitBackdropFilter: 'blur(8px)',
    boxShadow: isDragging
      ? '0 22px 44px rgba(0,0,0,0.45)'
      : hovered
        ? '0 14px 28px rgba(0,0,0,0.32)'
        : '0 6px 18px rgba(0,0,0,0.18)',
    transform: hovered && !isDragging ? 'translateY(-3px)' : 'none',
    transition:
      'background-color 0.2s ease, border-color 0.2s ease, transform 0.24s cubic-bezier(0.22,1,0.36,1), box-shadow 0.24s ease',
    lineHeight: 0,
  }

  const thumbnailStyle: CSSProperties = {
    width: iconSize,
    height: iconSize,
    borderRadius: 15,
    border: '1px solid rgba(255,255,255,0.2)',
    objectFit: 'cover',
    display: 'block',
    pointerEvents: 'none',
    background: '#111622',
  }

  const labelStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 5,
    background: hovered ? 'rgb(0,102,221)' : 'rgba(5,11,18,0.56)',
    border: `1px solid ${
      hovered ? 'rgba(147,197,253,0.45)' : 'rgba(255,255,255,0.12)'
    }`,
    padding: short ? '3px 7px' : '4px 9px',
    borderRadius: 7,
    backdropFilter: hovered ? 'none' : 'blur(10px)',
    WebkitBackdropFilter: hovered ? 'none' : 'blur(10px)',
    transition: 'background-color 0.18s ease, border-color 0.18s ease',
    boxShadow: '0 4px 12px rgba(0,0,0,0.22)',
  }

  const labelTextStyle: CSSProperties = {
    display: 'block',
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: short ? 11.5 : 13.5,
    lineHeight: '1.3em',
    letterSpacing: '-0.025em',
    color: 'rgb(248,249,252)',
    whiteSpace: 'nowrap',
  }

  return (
    <button
      type="button"
      style={cardStyle}
      aria-label={`Open project: ${project.title}${project.isLive ? ' (Live)' : ''}`}
      onClick={openProject}
      onKeyDown={handleKeyDown}
      onPointerDown={onPointerDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <span style={imageWrapStyle}>
        <img
          src={project.thumbnail}
          alt={project.title}
          width={iconSize}
          height={iconSize}
          style={thumbnailStyle}
          draggable={false}
          onDragStart={(event) => event.preventDefault()}
        />
        {project.isLive && (
          <span
            aria-hidden="true"
            title="Live production site"
            className="live-pulse"
            style={{
              position: 'absolute',
              top: 4,
              right: 4,
              width: 9,
              height: 9,
              borderRadius: '50%',
              background: 'rgb(52,199,90)',
              border: '1.5px solid rgba(12,18,28,0.9)',
            }}
          />
        )}
      </span>
      <span style={labelStyle}>
        <span style={labelTextStyle}>
          {project.cardTitle ?? project.title}
        </span>
      </span>
      {!short && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 'calc(100% + 5px)',
            left: '50%',
            transform: `translate(-50%, ${hovered && !isDragging ? 0 : -4}px)`,
            opacity: hovered && !isDragging ? 1 : 0,
            pointerEvents: 'none',
            padding: '4px 9px',
            borderRadius: 999,
            background: 'rgba(10,15,26,0.84)',
            border: '1px solid rgba(255,255,255,0.16)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            boxShadow: '0 8px 22px rgba(0,0,0,0.32)',
            fontFamily: FONT,
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: '-0.01em',
            color: 'rgba(255,255,255,0.88)',
            whiteSpace: 'nowrap',
            transition: 'opacity 0.16s ease, transform 0.18s ease',
          }}
        >
          {project.shortPitch}
        </span>
      )}
    </button>
  )
}
