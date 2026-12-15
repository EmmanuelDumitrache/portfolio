import { useState } from 'react'
import type { CSSProperties } from 'react'
import { EMAIL_URL } from '../data/projects'

export function ContactNote() {
  const [hovered, setHovered] = useState(false)

  const linkStyle: CSSProperties = {
    position: 'absolute',
    left: '50%',
    bottom: 122,
    zIndex: 4,
    display: 'inline-flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 0,
    transform: `translateX(-50%) rotate(-2.5deg) translateY(${
      hovered ? -2 : 0
    }px)`,
    color: hovered ? 'rgb(126,182,255)' : 'rgba(255,255,255,0.82)',
    textDecoration: 'none',
    fontFamily: "'Caveat', cursive",
    lineHeight: 1,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    transition: 'color 0.2s ease, transform 0.25s ease',
    filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.32))',
  }

  const textStyle: CSSProperties = {
    fontSize: 27,
    fontWeight: 500,
    letterSpacing: '0.01em',
    textShadow: '0 2px 16px rgba(0,0,0,0.42)',
  }

  const arrowStyle: CSSProperties = {
    width: 54,
    height: 38,
    marginTop: 2,
    overflow: 'visible',
    transform: `translateX(${hovered ? 2 : 0}px) rotate(${
      hovered ? -4 : 0
    }deg)`,
    transition: 'transform 0.25s ease',
  }

  return (
    <a
      href={EMAIL_URL}
      style={linkStyle}
      aria-label="Get in touch by email"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <span style={textStyle}>get in touch</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 60 42"
        fill="none"
        style={arrowStyle}
      >
        <path
          d="M7 3c13 2 26 8 31 19 3 6 1 11-4 15"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25 29l9 8 7-7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  )
}
