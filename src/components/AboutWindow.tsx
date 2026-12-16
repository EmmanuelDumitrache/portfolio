import type { CSSProperties, ReactNode } from 'react'
import whitePortrait from '../assets/emmanuel-dumitrache-white.jpg'
import stackcinderLogo from '../assets/logos/stackcinder.svg'
import reeceLogo from '../assets/logos/reece.png'
import inabaLogo from '../assets/logos/inaba.svg'
import federationLogo from '../assets/logos/federation.png'
import lumifyLogo from '../assets/logos/lumify.png'
import qonquerIcon from '../assets/qonquer3-icon.webp'
import agentRankingIcon from '../assets/agentranking-icon.webp'
import kairoIcon from '../assets/kairo-icon.webp'
import nihongoLogo from '../assets/nihongo-logo.webp'
import paydlyIcon from '../assets/paydly-icon.svg'
import {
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

type ExperienceItem = {
  role: string
  company: string
  logo: string
  logoWide?: boolean
  url?: string
  urlLabel?: string
  location: string
  period: string
  bullets: readonly Bullet[]
}

type ProjectItem = {
  name: string
  subtitle: string
  logo: string
  url?: string
  urlLabel?: string
  stack: readonly string[]
  bullets: readonly Bullet[]
}

const skillGroups = [
  {
    label: 'Languages',
    items: [
      'TypeScript',
      'JavaScript (ES6+)',
      'Python',
      'Rust',
      'SQL',
      'HTML5',
      'CSS3',
    ],
  },
  {
    label: 'Frontend',
    items: [
      'React',
      'Next.js (App Router)',
      'Tailwind CSS',
      'HTML5 Canvas',
      'Responsive UI',
      'Cross-Browser Accessibility',
    ],
  },
  {
    label: 'Backend & APIs',
    items: [
      'Node.js',
      'Express',
      'REST APIs',
      'WebSockets',
      'Webhooks',
      'OAuth 2.0',
      'Rate Limiting',
      'Idempotency',
      'Cron & Queue Workers',
      'Prisma',
    ],
  },
  {
    label: 'AI & LLM Systems',
    items: [
      'Claude, OpenAI & Google Gemini APIs (Text & Vision/OCR)',
      'Local LLM Hosting & Fine-Tuning (Open-Weight Models)',
      'Model Context Protocol (MCP)',
      'Structured Outputs',
      'Rolling Context/Memory Management',
      'Prompt Engineering',
      'AI-Assisted Workflows (Claude Code, Cursor)',
    ],
  },
  {
    label: 'Databases & Caching',
    items: [
      'PostgreSQL',
      'SQLite',
      'Supabase (Auth, Row-Level Security)',
      'Redis / Valkey',
    ],
  },
  {
    label: 'Testing & QA Automation',
    items: [
      'Playwright',
      'Vitest',
      'Jest',
      'Automated E2E & Integration Testing',
      'API & Webhook Smoke Testing',
      'Regression Suites',
      'Bug Triage & Defect Tracking (Jira)',
    ],
  },
  {
    label: 'Cloud, DevOps & Observability',
    items: [
      'Docker',
      'Docker Compose',
      'Kubernetes',
      'Linux (VPS Administration)',
      'GitHub Actions (CI/CD)',
      'Vercel',
      'Netlify',
      'Cloudflare (Tunnel, DNS)',
      'AWS',
      'GCP',
      'Structured Logging',
      'Health Checks',
      'Uptime Monitoring',
    ],
  },
  {
    label: 'Integrations & Collaboration',
    items: [
      'LINE Messaging API',
      'Stripe',
      'Xero',
      'X (Twitter) API',
      'Telegram Bot API',
      'Resend',
      'GitHub API',
      'Agile / Scrum',
      'Bilingual EN/JP Cross-Team Coordination',
    ],
  },
] as const

const experience: readonly ExperienceItem[] = [
  {
    role: 'Junior Full-Stack & AI Software Engineer',
    company: 'StackCinder',
    logo: stackcinderLogo,
    url: 'https://stackcinder.com',
    urlLabel: 'stackcinder.com',
    location: 'Melbourne, Australia (Remote / Hybrid)',
    period: '2024 – Present',
    bullets: [
      {
        text: 'Develop and maintain full-stack web features and internal tools using TypeScript, React, Next.js, Node.js, and PostgreSQL within an Agile engineering team.',
      },
      {
        text: 'Build and integrate LLM-powered product features (OpenAI, Claude, and Gemini APIs), implementing structured JSON outputs, prompt pipelines, and automated fallback/retry logic.',
      },
      {
        text: 'Utilize AI-assisted development workflows (Cursor, Claude Code) to accelerate feature prototyping, unit test generation, and codebase refactoring under senior code review.',
      },
      {
        text: 'Implement REST API endpoints, webhook handlers, and database schema updates with Prisma/Supabase, ensuring data validation, rate limiting, and Row-Level Security (RLS).',
      },
      {
        text: 'Write automated unit and integration tests in Vitest and GitHub Actions CI/CD pipelines to catch regressions prior to staging and production releases.',
      },
    ],
  },
  {
    role: 'QA & Test Automation Engineer',
    company: 'Reece Tech (Reece Group)',
    logo: reeceLogo,
    url: 'https://reece.tech',
    urlLabel: 'reece.tech',
    location: 'Melbourne, Australia',
    period: '2023 – 2024',
    bullets: [
      {
        text: 'Executed end-to-end functional, regression, and cross-browser QA testing across customer-facing e-commerce and B2B trade web platforms.',
      },
      {
        text: 'Developed and maintained automated UI and API test suites using Playwright and TypeScript, reducing manual regression testing cycles prior to scheduled releases.',
      },
      {
        text: 'Collaborated closely with frontend, backend, and product squads in Agile sprints to reproduce defects, isolate root causes via network/application logs, and verify bug fixes in Jira.',
      },
      {
        text: 'Validated checkout, account authentication, and third-party API integrations across staging environments to ensure release stability and mobile responsiveness.',
      },
    ],
  },
  {
    role: 'International Web & Digital Operations Coordinator',
    company: 'Inaba Foods Co., Ltd.',
    logo: inabaLogo,
    logoWide: true,
    location: 'Tokyo, Japan',
    period: '2022 – 2023',
    bullets: [
      {
        text: "Coordinated web updates, localized product content, and digital asset rollouts across Inaba Foods' international websites for North American, European, and APAC markets.",
      },
      {
        text: 'Acted as the primary bilingual liaison between Tokyo headquarters and overseas regional teams/vendors, leading regular alignment calls to resolve localization, content, and technical web issues.',
      },
      {
        text: 'Performed structured QA checks on international web pages, product catalogs, and distributor portals to verify multi-language accuracy, broken links, and layout consistency.',
      },
      {
        text: 'Streamlined internal documentation and cross-regional workflows in a fast-paced Japanese corporate environment, bridging communication between Japanese stakeholders and global partners.',
      },
    ],
  },
]

const keyProjects: readonly ProjectItem[] = [
  {
    name: 'Qonquer Online',
    subtitle: 'Real-Time Browser MMORPG Engine',
    logo: qonquerIcon,
    url: 'https://qonquer.online',
    urlLabel: 'qonquer.online',
    stack: [
      'Rust',
      'TypeScript',
      'WebSockets',
      'HTML5 Canvas',
      'Docker',
      'Linux',
    ],
    bullets: [
      {
        text: 'Re-engineered a classic real-time MMORPG server and custom binary network protocol in Rust, enabling zero-install browser gameplay over low-latency WebSockets.',
      },
      {
        text: 'Built deterministic server tick loops, binary packet serialization, spatial entity synchronization, and session state management, containerized with Docker Compose on a Linux VPS.',
      },
    ],
  },
  {
    name: 'AgentRanking',
    subtitle: 'AI Agent Search & Indexing Platform',
    logo: agentRankingIcon,
    url: 'https://agentranking.io',
    urlLabel: 'agentranking.io',
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Valkey', 'MCP'],
    bullets: [
      {
        text: 'Architected a full-stack discovery and ranking platform with automated background indexers aggregating public AI agent registries.',
      },
      {
        text: 'Shipped full-text search, verification flows, GitHub/LLM integrations, and a public Model Context Protocol (MCP) connector for programmatic AI tool queries.',
      },
    ],
  },
  {
    name: 'Kairo',
    subtitle: 'Automated News Aggregation & Deduplication Pipeline',
    logo: kairoIcon,
    urlLabel: 'kaironews',
    stack: ['TypeScript', 'Node.js', 'Python', 'X (Twitter) API', 'Linux'],
    bullets: [
      {
        text: 'Built an automated ingestion and story-deduplication pipeline that collects, clusters, and summarizes real-time news streams for automated distribution via the X API.',
      },
      {
        text: 'Implemented scheduled worker jobs, semantic similarity filtering, rate-limit-safe publishing guards, and structured logging with uptime monitoring on a Linux VPS.',
      },
    ],
  },
  {
    name: 'Nihongo Companion',
    subtitle: 'AI Japanese Learning & Daily-Life LINE Assistant',
    logo: nihongoLogo,
    stack: [
      'TypeScript',
      'Express',
      'Gemini API',
      'LINE Messaging API',
      'SQLite',
      'Docker',
    ],
    bullets: [
      {
        text: 'Built a production LINE Messaging API bot featuring instant webhook acknowledgment, cryptographic signature verification, SQLite event deduplication, push-message fallbacks, and health checks.',
      },
      {
        text: 'Implemented rolling LLM conversation memory, Vision/OCR translation for Japanese signs, menus, and municipal notices, JST natural-language reminders, and an offline automated self-test suite.',
      },
    ],
  },
  {
    name: 'Paydly',
    subtitle: 'Automated Xero Invoice-Reminder SaaS',
    logo: paydlyIcon,
    stack: [
      'Next.js 14',
      'React',
      'TypeScript',
      'Supabase',
      'Stripe',
      'Resend',
    ],
    bullets: [
      {
        text: 'Engineered a multi-tenant SaaS integrating Xero via OAuth 2.0 (with automatic token refresh) to sync overdue invoices and trigger escalating 7/14/21-day email reminders.',
      },
      {
        text: 'Built secured daily Vercel Cron workers, idempotent send logs to eliminate duplicate emails, Supabase Row-Level Security (RLS), and Stripe subscription billing.',
      },
    ],
  },
]

const education = [
  {
    degree:
      'Bachelor of Information Technology (Software Application Development)',
    school: 'Federation University Australia',
    logo: federationLogo,
    period: '2018 – 2021',
    note: null,
  },
  {
    degree: 'Certified Full-Stack Web Development Program',
    school: 'Lumify Learn',
    logo: lumifyLogo,
    period: null,
    note: 'JavaScript, TypeScript, React, Python',
  },
]

const languages = [
  { name: 'English', level: 'Native', detail: null },
  { name: 'Romanian', level: 'Fluent', detail: null },
  {
    name: 'Japanese',
    level: 'Conversational',
    detail:
      'Experienced in Japanese corporate offices and bilingual team coordination',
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
      <div style={{ flex: '0 0 112px', paddingTop: 2 }}>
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
    height: 120,
    flexShrink: 0,
    borderRadius: 16,
    objectFit: 'cover',
    objectPosition: 'center top',
    display: 'block',
    background: '#ffffff',
    border: '1px solid rgba(255,255,255,0.22)',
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
    color: 'rgba(255,255,255,0.72)',
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 10,
    lineHeight: 1.2,
    letterSpacing: '0.02em',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    textDecoration: 'none',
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
          src={whitePortrait}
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
              flexWrap: 'wrap',
            }}
          >
            <span style={eyebrowStyle}>
              Full-Stack &amp; Applied AI Software Engineer
            </span>
            <div
              className="no-print"
              style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}
            >
              <a
                href="/Emmanuel_Dumitrache_Resume.pdf"
                download="Emmanuel_Dumitrache_Resume.pdf"
                style={{
                  ...languageButtonStyle,
                  background: 'rgba(0,102,221,0.34)',
                  borderColor: 'rgba(104,166,255,0.45)',
                  color: 'white',
                }}
                aria-label="Download English Resume PDF"
              >
                Download PDF ↓
              </a>
              <button
                type="button"
                style={languageButtonStyle}
                onClick={() => window.print()}
                aria-label="Print or save resume as PDF"
              >
                Print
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
          <p style={roleLineStyle}>
            TypeScript · React · Next.js · Node.js · Python · Rust
          </p>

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
              Japan Spouse Visa · unrestricted work authorization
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

      <ResumeSection title="Summary">
        <p style={paragraphStyle}>
          Full-Stack &amp; Applied AI Software Engineer with 4+ years of
          industry experience (2022–Present) across web engineering, quality
          assurance automation, and international digital operations in Japan
          and Australia. Experienced in shipping production web applications,
          LLM-powered workflows, and real-time systems using TypeScript, React,
          Next.js, Node.js, Python, and Rust. Proven background bridging
          Japanese headquarters and English-speaking engineering/international
          teams, combining hands-on AI-assisted development, automated testing,
          and reliable cloud deployments. Holds a Japan Spouse Visa with
          unrestricted work authorization.
        </p>
      </ResumeSection>

      <ResumeSection title="Technical Skills">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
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
          {experience.map((job) => (
            <div
              key={`${job.company}-${job.role}`}
              style={{
                display: 'flex',
                gap: 12,
              }}
            >
              <img
                src={job.logo}
                alt={job.company}
                style={{
                  width: job.logoWide ? 36 : 28,
                  height: 28,
                  flexShrink: 0,
                  marginTop: 2,
                  borderRadius: 7,
                  objectFit: 'contain',
                  background: '#ffffff',
                  border: `1px solid ${RULE}`,
                  padding: job.logoWide ? '2px 3px' : 2,
                }}
              />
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
                  {job.url && job.urlLabel && (
                    <>
                      {' '}
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noreferrer noopener"
                        style={{
                          color: SUBTLE,
                          fontWeight: 400,
                          textDecoration: 'none',
                        }}
                      >
                        ({job.urlLabel})
                      </a>
                    </>
                  )}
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

      <ResumeSection title="Key Projects">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {keyProjects.map((project) => (
            <div
              key={project.name}
              style={{
                padding: '12px 13px',
                borderRadius: 12,
                border: `1px solid ${RULE}`,
                background: 'rgb(250,250,251)',
                display: 'flex',
                flexDirection: 'column',
                gap: 7,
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
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <img
                    src={project.logo}
                    alt={project.name}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: 6,
                      objectFit: 'cover',
                      flexShrink: 0,
                      border: `1px solid ${RULE}`,
                      background: '#ffffff',
                    }}
                  />
                  <h4
                    style={{
                      margin: 0,
                      fontFamily: FONT,
                      fontWeight: 600,
                      fontSize: 13.5,
                      lineHeight: 1.35,
                      letterSpacing: '-0.02em',
                      color: INK,
                    }}
                  >
                    {project.name}
                  </h4>
                  <span
                    style={{
                      fontFamily: FONT,
                      fontWeight: 400,
                      fontSize: 12,
                      color: MUTED,
                    }}
                  >
                    — {project.subtitle}
                  </span>
                </div>
                {project.url && project.urlLabel ? (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    style={{
                      fontFamily: FONT,
                      fontWeight: 500,
                      fontSize: 10.5,
                      color: ACCENT,
                      textDecoration: 'none',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {project.urlLabel} ↗
                  </a>
                ) : project.urlLabel ? (
                  <span
                    style={{
                      fontFamily: FONT,
                      fontWeight: 500,
                      fontSize: 10.5,
                      color: SUBTLE,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {project.urlLabel}
                  </span>
                ) : null}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                {project.stack.map((tech) => (
                  <span key={tech} style={skillChipStyle}>
                    {tech}
                  </span>
                ))}
              </div>

              <BulletList items={project.bullets} />
            </div>
          ))}
        </div>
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
                alignItems: 'flex-start',
                gap: 10,
              }}
            >
              <img
                src={item.logo}
                alt={item.school}
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 6,
                  objectFit: 'contain',
                  flexShrink: 0,
                  background: '#ffffff',
                  border: `1px solid ${RULE}`,
                  padding: 2,
                }}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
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
                {item.school}
                {item.period ? ` · ${item.period}` : ''}
              </span>
              {item.note && (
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
              )}
              </div>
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
