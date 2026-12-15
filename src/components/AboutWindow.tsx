import type { CSSProperties, ReactNode } from 'react'
import {
  ABOUT_ICON,
  EMAIL,
  EMAIL_URL,
  GITHUB_URL,
  LINKEDIN_URL,
} from '../data/projects'
import { WindowShell } from './WindowShell'

const FONT = "'Inter', sans-serif"
const INK = 'rgb(24,24,27)'
const MUTED = 'rgb(92,92,99)'
const SUBTLE = 'rgb(154,154,161)'
const ACCENT = 'rgb(0,102,221)'
const RULE = 'rgb(238,238,240)'
const PHONE = '+81 80-8757-3099'

type AboutWindowProps = {
  onClose: () => void
  onOpenResume: () => void
}

type Bullet = {
  lead?: string
  text: string
}

const skillGroups = [
  {
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'SQL', 'Python'],
  },
  {
    label: 'Frontend',
    items: [
      'React',
      'Next.js (App Router)',
      'Tailwind CSS',
      'Responsive UI',
      'Form validation',
    ],
  },
  {
    label: 'Backend & data',
    items: [
      'Node.js',
      'Express',
      'REST APIs',
      'Prisma',
      'PostgreSQL',
      'SQLite',
      'Supabase (Auth, RLS)',
      'Redis / Valkey',
      'Scheduled jobs',
    ],
  },
  {
    label: 'Integrations & QA',
    items: [
      'LINE Messaging API',
      'Stripe',
      'Xero (OAuth 2.0)',
      'Resend',
      'Telegram Bot API',
      'Google Gemini',
      'Claude / LLM APIs',
      'MCP',
      'Automated tests',
    ],
  },
  {
    label: 'Infra & tooling',
    items: [
      'Git / GitHub',
      'Linux VPS',
      'Vercel',
      'Netlify',
      'Cloudflare Tunnel',
      'Claude Code',
      'Cursor',
    ],
  },
]

const experience = [
  {
    role: 'Full-Stack Software Engineer',
    company: 'Sundeck Studio',
    location: 'Melbourne, VIC, Australia',
    period: 'Mar 2024 – Sep 2026',
    bullets: [
      {
        text: 'Collaborated with a small, distributed team of developers, designers, and international contributors to ship production web applications, APIs, and automated workflows end to end in TypeScript, Next.js, and Node.js.',
      },
      {
        lead: 'Billing & Reminder Platform (Next.js / TypeScript / Supabase / Stripe / Xero)',
        text: 'Implemented Xero OAuth 2.0 integration with automatic token refresh, invoice syncing, scheduled reminder jobs (7, 14, and 21 days overdue), idempotent send logs, Supabase row-level security, and Stripe subscription billing.',
      },
      {
        lead: 'Data Aggregation & Search Platform (Next.js / PostgreSQL / Valkey)',
        text: 'Built large-scale Next.js/TypeScript application modules (130+ pages, 450+ API routes) with background indexers, search, rankings, profiles, verification flows, LLM/GitHub integrations, and an MCP connector.',
      },
      {
        lead: 'Messaging & AI Automation Systems (Node.js / Express / LINE / LLM)',
        text: 'Built a TypeScript/Express service on LINE Messaging API and Google Gemini on a Linux VPS featuring translation, grammar explanations, sentence correction, conversation practice, vision/image reading, async webhook handling, SQLite de-duplication, push fallbacks, rolling conversation memory, and JST reminders.',
      },
    ] satisfies Bullet[],
  },
  {
    role: 'Junior Web & QA Developer',
    company: 'Confetti Design',
    location: 'Melbourne, VIC, Australia',
    period: 'Oct 2023 – Feb 2024',
    bullets: [
      {
        text: 'Started in a hands-on web and QA-focused role within a small studio team, building and verifying responsive web features, forms, integrations, and release checks.',
      },
      {
        text: 'Built scheduled monitoring and notification utilities with overlap guards and idempotent delivery (Node.js/SQLite polling/alert services and internal tooling) alongside offline unit and smoke test suites.',
      },
      {
        text: 'Investigated UI/API defects, edge cases, and regression issues before and after release, tightening validation and error handling across web workflows.',
      },
    ] satisfies Bullet[],
  },
  {
    role: 'General Affairs Staff',
    company: 'Inaba Foods',
    location: 'Tokyo, Japan',
    period: 'May 2022 – Sep 2023',
    bullets: [
      {
        text: 'Handled internal coordination, documentation, and day-to-day office operations in a Japanese-language workplace.',
      },
    ] satisfies Bullet[],
  },
]

const practices = [
  'Test failure paths alongside happy paths: API errors, timeouts, expired tokens, retries, and malformed input.',
  'Design for idempotency using send logs, de-duplication keys, and execution guards to prevent duplicate notifications or overlapping jobs.',
  'Debug production issues from application logs and database state, isolating root causes and shipping fixes.',
  'Use AI coding tools daily while reviewing, testing, and verifying every shipped change, including non-deterministic LLM features.',
]

const education = [
  {
    degree: 'Bachelor of Business Administration (Human Resource Management)',
    school: 'Federation University Australia',
    period: '2018 – 2021',
    note: 'High Distinctions in Employment Law',
  },
  {
    degree: 'Full-Stack Web Development Program',
    school: 'Lumify Learn',
    period: '2023',
    note: 'JavaScript, TypeScript, React, Python',
  },
]

const languages = [
  { name: 'English', level: 'Native', detail: null },
  { name: 'Romanian', level: 'Native', detail: null },
  {
    name: 'Japanese',
    level: 'Conversational',
    detail: 'Prior employment in a Japanese-language office in Tokyo',
  },
]

function ResumeSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        flexWrap: 'wrap',
        gap: '10px 24px',
        paddingTop: 15,
        borderTop: `1px solid ${RULE}`,
      }}
    >
      <div style={{ flex: '0 0 106px', paddingTop: 2 }}>
        <h3
          style={{
            margin: 0,
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            fontFamily: FONT,
            fontWeight: 600,
            fontSize: 9.5,
            lineHeight: 1.35,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: MUTED,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 4,
              height: 4,
              flexShrink: 0,
              borderRadius: 1,
              background: ACCENT,
            }}
          />
          {title}
        </h3>
      </div>
      <div
        style={{
          flex: '1 1 440px',
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        {children}
      </div>
    </section>
  )
}

function BulletList({ items }: { items: readonly Bullet[] }) {
  return (
    <ul
      style={{
        margin: 0,
        padding: 0,
        listStyle: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}
    >
      {items.map((item) => (
        <li
          key={`${item.lead ?? ''}-${item.text}`}
          style={{
            display: 'flex',
            gap: 8,
            fontFamily: FONT,
            fontWeight: 400,
            fontSize: 12.5,
            lineHeight: 1.65,
            letterSpacing: '-0.012em',
            color: MUTED,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 4,
              height: 4,
              borderRadius: '50%',
              background: ACCENT,
              marginTop: 7,
              flexShrink: 0,
              opacity: 0.8,
            }}
          />
          <span style={{ minWidth: 0 }}>
            {item.lead && (
              <strong style={{ fontWeight: 600, color: 'rgb(39,39,42)' }}>
                {item.lead}:{' '}
              </strong>
            )}
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function AboutWindow({ onClose, onOpenResume }: AboutWindowProps) {
  const headerStyle: CSSProperties = {
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'flex-start',
    gap: 18,
    flexWrap: 'wrap',
    padding: 16,
    borderRadius: 20,
    background:
      'radial-gradient(circle at 100% 0%, rgba(0,102,221,0.34), transparent 50%), rgb(17,17,19)',
    color: 'white',
  }

  const portraitStyle: CSSProperties = {
    width: 96,
    height: 96,
    flexShrink: 0,
    borderRadius: 18,
    objectFit: 'cover',
    display: 'block',
    border: '1px solid rgba(255,255,255,0.18)',
    boxShadow: '0 12px 32px rgba(0,0,0,0.3)',
  }

  const headerContentStyle: CSSProperties = {
    flex: '1 1 340px',
    minWidth: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  }

  const eyebrowStyle: CSSProperties = {
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 9.5,
    lineHeight: 1.2,
    letterSpacing: '0.11em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.5)',
  }

  const languageButtonStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minHeight: 28,
    padding: '5px 9px',
    borderRadius: 64,
    border: '1px solid rgba(255,255,255,0.16)',
    background: 'rgba(255,255,255,0.06)',
    color: 'rgba(255,255,255,0.65)',
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 10,
    lineHeight: 1.2,
    letterSpacing: '0.02em',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
  }

  const nameStyle: CSSProperties = {
    margin: '1px 0 0',
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 32,
    lineHeight: 1.04,
    letterSpacing: '-0.045em',
    color: 'white',
  }

  const roleLineStyle: CSSProperties = {
    margin: '1px 0 0',
    fontFamily: FONT,
    fontWeight: 400,
    fontSize: 13,
    lineHeight: 1.5,
    letterSpacing: '-0.02em',
    color: 'rgba(255,255,255,0.6)',
  }

  const headerChipStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    padding: '4px 8px',
    borderRadius: 6,
    border: '1px solid rgba(255,255,255,0.12)',
    background: 'rgba(255,255,255,0.065)',
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 10,
    lineHeight: 1.35,
    letterSpacing: '-0.01em',
    color: 'rgba(255,255,255,0.74)',
  }

  const contactGridStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
    gap: 6,
    marginTop: 2,
  }

  const contactTileStyle: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    minWidth: 0,
    padding: '6px 9px',
    borderRadius: 7,
    border: '1px solid rgba(255,255,255,0.1)',
    background: 'rgba(255,255,255,0.05)',
    textDecoration: 'none',
  }

  const contactLabelStyle: CSSProperties = {
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 8.5,
    lineHeight: 1.2,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.35)',
  }

  const contactValueStyle: CSSProperties = {
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 10.5,
    lineHeight: 1.4,
    letterSpacing: '-0.01em',
    color: 'rgba(255,255,255,0.8)',
    wordBreak: 'break-word',
  }

  const paragraphStyle: CSSProperties = {
    margin: 0,
    fontFamily: FONT,
    fontWeight: 400,
    fontSize: 13,
    lineHeight: 1.7,
    letterSpacing: '-0.012em',
    color: MUTED,
  }

  const skillGroupLabelStyle: CSSProperties = {
    marginBottom: 5,
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 9.5,
    lineHeight: 1.2,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: SUBTLE,
  }

  const skillChipStyle: CSSProperties = {
    padding: '3px 6px',
    borderRadius: 5,
    border: '1px solid rgb(237,237,240)',
    background: 'white',
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 10.5,
    lineHeight: 1.3,
    letterSpacing: '-0.01em',
    color: 'rgb(63,63,70)',
  }

  const periodStyle: CSSProperties = {
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 10,
    lineHeight: 1.3,
    letterSpacing: '0.02em',
    color: SUBTLE,
    whiteSpace: 'nowrap',
  }

  return (
    <WindowShell title="About Me" onClose={onClose} wide>
      <header style={headerStyle}>
        <img
          src={ABOUT_ICON}
          alt="Emmanuel Dumitrache"
          style={portraitStyle}
        />
        <div style={headerContentStyle}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <span style={eyebrowStyle}>Full-stack software engineer</span>
            <div className="no-print" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                type="button"
                style={languageButtonStyle}
                onClick={() => window.print()}
                aria-label="Print or save resume as PDF"
              >
                Print / PDF
              </button>
              <button
                type="button"
                style={languageButtonStyle}
                onClick={onOpenResume}
                aria-label="Open Japanese CV"
              >
                日本語版
              </button>
            </div>
          </div>
          <h2 style={nameStyle}>Emmanuel Dumitrache</h2>
          <p style={roleLineStyle}>TypeScript · Next.js · Node.js</p>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <span style={headerChipStyle}>Greater Tokyo Area, Japan</span>
            <span style={headerChipStyle}>
              <span
                aria-hidden="true"
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: '50%',
                  background: 'rgb(52,199,90)',
                  flexShrink: 0,
                }}
              />
              Spouse visa · unrestricted work rights, no sponsorship required
            </span>
          </div>

          <div style={contactGridStyle}>
            <a
              href={EMAIL_URL}
              style={contactTileStyle}
              aria-label={`Email ${EMAIL}`}
            >
              <span style={contactLabelStyle}>Email</span>
              <span style={contactValueStyle}>{EMAIL}</span>
            </a>
            <a
              href="tel:+818087573099"
              style={contactTileStyle}
              aria-label={`Call ${PHONE}`}
            >
              <span style={contactLabelStyle}>Phone</span>
              <span style={contactValueStyle}>{PHONE}</span>
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer noopener"
              style={contactTileStyle}
              aria-label="GitHub profile"
            >
              <span style={contactLabelStyle}>GitHub</span>
              <span style={contactValueStyle}>EmmanuelDumitrache ↗</span>
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer noopener"
              style={contactTileStyle}
              aria-label="LinkedIn profile"
            >
              <span style={contactLabelStyle}>LinkedIn</span>
              <span style={contactValueStyle}>emmanueldumitrache ↗</span>
            </a>
          </div>
        </div>
      </header>

      <ResumeSection title="Profile">
        <p style={paragraphStyle}>
          Full-stack software engineer with experience building, testing, and
          operating web applications end to end in TypeScript, Next.js, and
          Node.js across data modelling, REST APIs, authentication, payments,
          background jobs, deployment, and production debugging.
        </p>
        <p style={paragraphStyle}>
          Transitioned into full-stack engineering through web development,
          QA/test automation, and integration work in small,
          distributed/international teams. Experienced integrating LINE
          Messaging API, Stripe, Xero (OAuth 2.0), and LLM APIs. Native English
          and Romanian speaker with conversational Japanese and prior full-time
          office employment in Tokyo.
        </p>
      </ResumeSection>

      <ResumeSection title="Skills">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(205px, 1fr))',
            gap: 12,
          }}
        >
          {skillGroups.map((group) => (
            <div key={group.label}>
              <div style={skillGroupLabelStyle}>{group.label}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {group.items.map((skill) => (
                  <span key={skill} style={skillChipStyle}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ResumeSection>

      <ResumeSection title="Experience">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {experience.map((job, index) => (
            <div
              key={`${job.company}-${job.role}`}
              style={{
                display: 'flex',
                gap: 12,
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  flex: '0 0 22px',
                  paddingTop: 2,
                  fontFamily: FONT,
                  fontWeight: 500,
                  fontSize: 9.5,
                  lineHeight: 1.4,
                  letterSpacing: '0.04em',
                  color: 'rgb(190,190,196)',
                }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 5,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: FONT,
                      fontWeight: 600,
                      fontSize: 14,
                      lineHeight: 1.35,
                      letterSpacing: '-0.025em',
                      color: INK,
                    }}
                  >
                    {job.role}
                  </h4>
                  <span style={periodStyle}>{job.period}</span>
                </div>
                <span
                  style={{
                    fontFamily: FONT,
                    fontWeight: 500,
                    fontSize: 11.5,
                    lineHeight: 1.4,
                    letterSpacing: '-0.01em',
                    color: ACCENT,
                  }}
                >
                  {job.company}
                  <span style={{ color: SUBTLE, fontWeight: 400 }}>
                    {' '}
                    · {job.location}
                  </span>
                </span>
                <div style={{ marginTop: 3 }}>
                  <BulletList items={job.bullets} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </ResumeSection>

      <ResumeSection title="Engineering">
        <BulletList items={practices.map((text) => ({ text }))} />
      </ResumeSection>

      <ResumeSection title="Education">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 8,
          }}
        >
          {education.map((item) => (
            <div
              key={item.degree}
              style={{
                padding: '12px 13px',
                borderRadius: 10,
                border: `1px solid ${RULE}`,
                background: 'rgb(250,250,251)',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <span
                style={{
                  fontFamily: FONT,
                  fontWeight: 600,
                  fontSize: 12,
                  lineHeight: 1.4,
                  letterSpacing: '-0.02em',
                  color: INK,
                }}
              >
                {item.degree}
              </span>
              <span
                style={{
                  fontFamily: FONT,
                  fontWeight: 400,
                  fontSize: 10.5,
                  lineHeight: 1.45,
                  letterSpacing: '-0.01em',
                  color: MUTED,
                }}
              >
                {item.school} · {item.period}
              </span>
              <span
                style={{
                  fontFamily: FONT,
                  fontWeight: 400,
                  fontSize: 10,
                  lineHeight: 1.45,
                  letterSpacing: '-0.01em',
                  color: SUBTLE,
                }}
              >
                {item.note}
              </span>
            </div>
          ))}
        </div>
      </ResumeSection>

      <ResumeSection title="Languages">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
            gap: 8,
          }}
        >
          {languages.map((language) => (
            <div
              key={language.name}
              style={{
                padding: '11px 12px',
                borderRadius: 10,
                border: `1px solid ${RULE}`,
                background: 'rgb(250,250,251)',
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: FONT,
                    fontWeight: 500,
                    fontSize: 12,
                    lineHeight: 1.4,
                    letterSpacing: '-0.015em',
                    color: INK,
                  }}
                >
                  {language.name}
                </span>
                <span
                  style={{
                    fontFamily: FONT,
                    fontWeight: 500,
                    fontSize: 9,
                    lineHeight: 1.3,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    color: SUBTLE,
                  }}
                >
                  {language.level}
                </span>
              </div>
              {language.detail && (
                <span
                  style={{
                    fontFamily: FONT,
                    fontWeight: 400,
                    fontSize: 9.5,
                    lineHeight: 1.45,
                    letterSpacing: '-0.01em',
                    color: SUBTLE,
                  }}
                >
                  {language.detail}
                </span>
              )}
            </div>
          ))}
        </div>
      </ResumeSection>
    </WindowShell>
  )
}
