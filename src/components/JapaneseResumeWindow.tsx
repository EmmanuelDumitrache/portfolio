import type { CSSProperties, ReactNode } from 'react'
import {
  ABOUT_ICON,
  EMAIL,
  EMAIL_URL,
  GITHUB_URL,
  LINKEDIN_URL,
} from '../data/projects'
import { WindowShell } from './WindowShell'

const FONT =
  "'Inter', 'Hiragino Sans', 'Yu Gothic', 'Hiragino Kaku Gothic ProN', sans-serif"
const INK = 'rgb(24,24,27)'
const MUTED = 'rgb(92,92,99)'
const SUBTLE = 'rgb(154,154,161)'
const ACCENT = 'rgb(0,102,221)'
const RULE = 'rgb(238,238,240)'
const PHONE = '+81 80-8757-3099'

type JapaneseResumeWindowProps = {
  onClose: () => void
  onOpenEnglish: () => void
}

type Bullet = {
  lead?: string
  text: string
}

const skillGroups = [
  {
    label: '言語',
    items: ['TypeScript', 'JavaScript', 'SQL', 'Python'],
  },
  {
    label: 'フロントエンド',
    items: [
      'React',
      'Next.js (App Router)',
      'Tailwind CSS',
      'レスポンシブUI',
      'フォームバリデーション',
    ],
  },
  {
    label: 'バックエンド・データ',
    items: [
      'Node.js',
      'Express',
      'REST API',
      'Prisma',
      'PostgreSQL',
      'SQLite',
      'Supabase（Auth / RLS）',
      'Redis / Valkey',
      '定期実行ジョブ',
    ],
  },
  {
    label: '外部連携・QA',
    items: [
      'LINE Messaging API',
      'Stripe',
      'Xero（OAuth 2.0）',
      'Resend',
      'Telegram Bot API',
      'Google Gemini',
      'Claude / LLM API',
      'MCP',
      '自動テスト',
    ],
  },
  {
    label: 'インフラ・ツール',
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
    role: 'フルスタックソフトウェアエンジニア',
    company: 'Sundeck Studio',
    location: 'メルボルン（オーストラリア）',
    period: '2024年3月 – 2026年9月',
    bullets: [
      {
        text: 'デベロッパー、デザイナー、海外メンバーからなる小規模な分散チームで協働。TypeScript、Next.js、Node.js を用いて、本番Webアプリケーション、API、自動化ワークフローを設計からリリースまで担当。',
      },
      {
        lead: '請求・リマインダープラットフォーム（Next.js / TypeScript / Supabase / Stripe / Xero）',
        text: 'Xero OAuth 2.0 連携（アクセストークンの自動更新、請求書同期）、期限超過7・14・21日でのリマインダー送信、冪等な送信ログ、Supabase の行レベルセキュリティ（RLS）、Stripe サブスクリプション課金を実装。',
      },
      {
        lead: 'データ集約・検索プラットフォーム（Next.js / PostgreSQL / Valkey）',
        text: '130以上のページ、450以上のAPIルートを備えた大規模な Next.js/TypeScript アプリケーションを構築。バックグラウンドインデクサー、検索、ランキング、プロフィール、本人確認フロー、LLM/GitHub連携、MCPコネクタを担当。',
      },
      {
        lead: 'メッセージング・AI自動化（Node.js / Express / LINE / LLM）',
        text: 'LINE Messaging API と Google Gemini を用いた TypeScript/Express サービスを Linux VPS 上に構築。翻訳、文法解説、文章添削、会話練習、画像読み取り、非同期Webhook処理、SQLiteによる重複排除、プッシュ通知フォールバック、会話メモリ、JSTリマインダーを実装。',
      },
    ] satisfies Bullet[],
  },
  {
    role: 'ジュニアWeb・QAデベロッパー',
    company: 'Confetti Design',
    location: 'メルボルン（オーストラリア）',
    period: '2023年10月 – 2024年2月',
    bullets: [
      {
        text: '小規模スタジオでWeb制作とQAを担当。レスポンシブWeb機能、フォーム、外部連携、リリースチェックを実装・検証。',
      },
      {
        text: 'Node.js/SQLite によるポーリング・アラートサービスを含む、重複実行防止と冪等な配信を備えた定期監視・通知ツールを構築。オフラインの単体テストとスモークテストを整備。',
      },
      {
        text: 'リリース前後にUI/APIの不具合、エッジケース、リグレッションを調査し、Webワークフローのバリデーションとエラーハンドリングを改善。',
      },
    ] satisfies Bullet[],
  },
  {
    role: '総務スタッフ',
    company: 'Inaba Foods',
    location: '東京（日本）',
    period: '2022年5月 – 2023年9月',
    bullets: [
      {
        text: '日本語環境で社内調整、文書作成、日々のオフィス運営を担当。',
      },
    ] satisfies Bullet[],
  },
]

const practices = [
  '正常系だけでなく、APIエラー、タイムアウト、トークン期限切れ、リトライ、不正な入力などの異常系もテスト。',
  '送信ログ、重複排除キー、実行ガードを用いて冪等性を設計し、通知の重複やジョブの多重実行を防止。',
  'アプリケーションログとデータベースの状態から本番障害を調査し、根本原因を特定して修正。',
  'AIコーディングツールを日常的に活用し、非決定的なLLM機能を含むすべての変更をレビュー、テスト、検証。',
]

const education = [
  {
    degree: '経営学学士（人事管理専攻）',
    school: 'Federation University Australia',
    period: '2018年 – 2021年',
    note: '雇用法で High Distinction',
  },
  {
    degree: 'フルスタックWeb開発プログラム',
    school: 'Lumify Learn',
    period: '2023年',
    note: 'JavaScript、TypeScript、React、Python',
  },
]

const languages = [
  { name: '英語', level: 'ネイティブ', detail: null },
  { name: 'ルーマニア語', level: 'ネイティブ', detail: null },
  {
    name: '日本語',
    level: '会話レベル',
    detail: '東京の日本語オフィスでの勤務経験あり',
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
            fontSize: 11,
            lineHeight: 1.5,
            letterSpacing: '0.025em',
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
        gap: 7,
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
            lineHeight: 1.85,
            letterSpacing: '0.005em',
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
              marginTop: 8,
              flexShrink: 0,
              opacity: 0.8,
            }}
          />
          <span style={{ minWidth: 0 }}>
            {item.lead && (
              <strong style={{ fontWeight: 600, color: 'rgb(39,39,42)' }}>
                {item.lead}：
              </strong>
            )}
            {item.text}
          </span>
        </li>
      ))}
    </ul>
  )
}

export function JapaneseResumeWindow({
  onClose,
  onOpenEnglish,
}: JapaneseResumeWindowProps) {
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
    gap: 7,
  }

  const eyebrowStyle: CSSProperties = {
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 10.5,
    lineHeight: 1.3,
    letterSpacing: '0.04em',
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

  const readingStyle: CSSProperties = {
    margin: '1px 0 0',
    fontFamily: FONT,
    fontWeight: 400,
    fontSize: 10.5,
    lineHeight: 1.3,
    letterSpacing: '0.04em',
    color: 'rgba(255,255,255,0.38)',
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
    fontWeight: 400,
    fontSize: 10,
    lineHeight: 1.5,
    letterSpacing: '0.01em',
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
    lineHeight: 1.3,
    letterSpacing: '0.06em',
    color: 'rgba(255,255,255,0.35)',
  }

  const contactValueStyle: CSSProperties = {
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 10.5,
    lineHeight: 1.45,
    letterSpacing: '-0.01em',
    color: 'rgba(255,255,255,0.8)',
    wordBreak: 'break-word',
  }

  const paragraphStyle: CSSProperties = {
    margin: 0,
    fontFamily: FONT,
    fontWeight: 400,
    fontSize: 13,
    lineHeight: 1.85,
    letterSpacing: '0.005em',
    color: MUTED,
  }

  const skillGroupLabelStyle: CSSProperties = {
    marginBottom: 5,
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 10.5,
    lineHeight: 1.4,
    letterSpacing: '0.025em',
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
    fontWeight: 400,
    fontSize: 10,
    lineHeight: 1.4,
    letterSpacing: '0.01em',
    color: SUBTLE,
    whiteSpace: 'nowrap',
  }

  return (
    <WindowShell title="職務経歴書" onClose={onClose} wide>
      <div lang="ja" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <header style={headerStyle}>
          <img src={ABOUT_ICON} alt="エマニュエル・ドゥミトラケ" style={portraitStyle} />
          <div style={headerContentStyle}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <span style={eyebrowStyle}>フルスタックソフトウェアエンジニア</span>
              <div className="no-print" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button
                  type="button"
                  style={languageButtonStyle}
                  onClick={() => window.print()}
                  aria-label="職務経歴書を印刷またはPDF保存"
                >
                  印刷 / PDF
                </button>
                <button
                  type="button"
                  style={languageButtonStyle}
                  onClick={onOpenEnglish}
                  aria-label="Open English CV"
                >
                  English
                </button>
              </div>
            </div>
            <h2 style={nameStyle}>Emmanuel Dumitrache</h2>
            <p style={readingStyle}>エマニュエル・ドゥミトラケ</p>
            <p style={roleLineStyle}>TypeScript · Next.js · Node.js</p>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span style={headerChipStyle}>東京近郊、日本</span>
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
                日本人の配偶者等 · 就労制限なし／スポンサー不要
              </span>
            </div>

            <div style={contactGridStyle}>
              <a
                href={EMAIL_URL}
                style={contactTileStyle}
                aria-label={`メール：${EMAIL}`}
              >
                <span style={contactLabelStyle}>メール</span>
                <span style={contactValueStyle}>{EMAIL}</span>
              </a>
              <a
                href="tel:+818087573099"
                style={contactTileStyle}
                aria-label={`電話：${PHONE}`}
              >
                <span style={contactLabelStyle}>電話</span>
                <span style={contactValueStyle}>{PHONE}</span>
              </a>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer noopener"
                style={contactTileStyle}
                aria-label="GitHubプロフィール"
              >
                <span style={contactLabelStyle}>GitHub</span>
                <span style={contactValueStyle}>EmmanuelDumitrache ↗</span>
              </a>
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer noopener"
                style={contactTileStyle}
                aria-label="LinkedInプロフィール"
              >
                <span style={contactLabelStyle}>LinkedIn</span>
                <span style={contactValueStyle}>emmanueldumitrache ↗</span>
              </a>
            </div>
          </div>
        </header>

        <ResumeSection title="職務概要">
          <p style={paragraphStyle}>
            TypeScript、Next.js、Node.js
            を中心に、Webアプリケーションの設計・実装・テスト・運用を一貫して担当しています。データモデリング、REST
            API、認証、決済、バックグラウンドジョブ、デプロイ、本番環境のデバッグまで幅広く経験。
          </p>
          <p style={paragraphStyle}>
            Web開発、QA・テスト自動化、外部サービス連携を経てフルスタックエンジニアへ転向しました。小規模な分散チームで国際的な開発に従事。LINE
            Messaging API、Stripe、Xero（OAuth 2.0）、LLM API
            の導入経験があります。英語・ルーマニア語はネイティブ、日本語は会話レベルで、東京の日本語オフィスでの勤務経験があります。
          </p>
        </ResumeSection>

        <ResumeSection title="技術スキル">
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

        <ResumeSection title="職務経歴">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {experience.map((job, index) => (
              <div
                key={`${job.company}-${job.role}`}
                style={{ display: 'flex', gap: 12 }}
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
                        lineHeight: 1.45,
                        letterSpacing: '0.01em',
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
                      lineHeight: 1.5,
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

        <ResumeSection title="開発・品質">
          <BulletList items={practices.map((text) => ({ text }))} />
        </ResumeSection>

        <ResumeSection title="学歴">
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
                    lineHeight: 1.55,
                    letterSpacing: '0.01em',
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
                    lineHeight: 1.6,
                    letterSpacing: '0.01em',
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
                    lineHeight: 1.6,
                    letterSpacing: '0.01em',
                    color: SUBTLE,
                  }}
                >
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </ResumeSection>

        <ResumeSection title="言語">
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
                      lineHeight: 1.5,
                      color: INK,
                    }}
                  >
                    {language.name}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT,
                      fontWeight: 400,
                      fontSize: 10,
                      lineHeight: 1.4,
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
                      lineHeight: 1.6,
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

        <div
          style={{
            paddingTop: 15,
            borderTop: `1px solid ${RULE}`,
            textAlign: 'center',
            fontFamily: FONT,
            fontWeight: 400,
            fontSize: 10,
            lineHeight: 1.4,
            letterSpacing: '0.18em',
            color: SUBTLE,
          }}
        >
          以上
        </div>
      </div>
    </WindowShell>
  )
}
