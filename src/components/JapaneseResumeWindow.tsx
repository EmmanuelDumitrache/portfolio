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

const FONT =
  "'Inter', 'Hiragino Sans', 'Yu Gothic', 'Hiragino Kaku Gothic ProN', sans-serif"
const INK = 'rgb(17,24,39)'
const MUTED = 'rgb(71,85,105)'
const SUBTLE = 'rgb(100,116,139)'
const ACCENT = 'rgb(0,82,180)'
const BORDER = 'rgb(148,163,184)'
const BORDER_DARK = 'rgb(31,41,55)'
const RULE = 'rgb(226,232,240)'
const PHONE = '+81 80-8757-3099'

type JapaneseResumeWindowProps = {
  onClose: () => void
  onOpenEnglish: () => void
}

type Bullet = {
  text: string
}

type HistoryRow = {
  year: string
  month: string
  label: string
  logo?: string
  logoWide?: boolean
  isCategory?: boolean
  isEnd?: boolean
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

const rirekiHistory: readonly HistoryRow[] = [
  { year: '', month: '', label: '学 歴', isCategory: true },
  {
    year: '2018',
    month: '—',
    logo: federationLogo,
    label:
      'Federation University Australia 情報技術学士（ソフトウェアアプリケーション開発専攻）入学',
  },
  {
    year: '2021',
    month: '—',
    logo: federationLogo,
    label:
      'Federation University Australia 情報技術学士（ソフトウェアアプリケーション開発専攻）卒業',
  },
  {
    year: '—',
    month: '—',
    logo: lumifyLogo,
    label:
      'Lumify Learn フルスタックWeb開発認定プログラム 修了（JavaScript, TypeScript, React, Python）',
  },
  { year: '', month: '', label: '職 歴', isCategory: true },
  {
    year: '2022',
    month: '—',
    logo: inabaLogo,
    logoWide: true,
    label:
      'いなば食品株式会社（Inaba Foods Co., Ltd.）入社（東京・海外Web／デジタルオペレーションコーディネーター）',
  },
  { year: '2023', month: '—', label: '同社 退社' },
  {
    year: '2023',
    month: '—',
    logo: reeceLogo,
    label:
      'Reece Tech (Reece Group) 入社（メルボルン・QA＆テスト自動化エンジニア）',
  },
  { year: '2024', month: '—', label: '同社 退社' },
  {
    year: '2024',
    month: '—',
    logo: stackcinderLogo,
    label:
      'StackCinder 入社（メルボルン・リモート／ハイブリッド・ジュニア・フルスタック＆AIソフトウェアエンジニア）',
  },
  { year: '現在', month: '—', label: '現在に至る（在職中）' },
  { year: '', month: '', label: '以上', isEnd: true },
]

const skillGroups = [
  {
    label: '言語',
    items: 'TypeScript, JavaScript (ES6+), Python, Rust, SQL, HTML5, CSS3',
  },
  {
    label: 'フロントエンド',
    items:
      'React, Next.js (App Router), Tailwind CSS, HTML5 Canvas, レスポンシブUI, クロスブラウザ・アクセシビリティ',
  },
  {
    label: 'バックエンド・API',
    items:
      'Node.js, Express, REST API, WebSockets, Webhooks, OAuth 2.0, レート制限, 冪等性設計, Cron・キューワーカー, Prisma',
  },
  {
    label: 'AI・LLMシステム',
    items:
      'Claude / OpenAI / Google Gemini API（テキスト・Vision/OCR）, ローカルLLMホスティング・ファインチューニング（オープンウェイトモデル）, Model Context Protocol (MCP), 構造化出力, ローリングコンテキスト／メモリ管理, プロンプトエンジニアリング, AI支援開発（Claude Code, Cursor）',
  },
  {
    label: 'DB・キャッシュ',
    items:
      'PostgreSQL, SQLite, Supabase（Auth / 行レベルセキュリティ）, Redis / Valkey',
  },
  {
    label: 'テスト・QA自動化',
    items:
      'Playwright, Vitest, Jest, E2E・結合テスト自動化, API・Webhookスモークテスト, リグレッションテスト, 不具合トリアージ・課題管理（Jira）',
  },
  {
    label: 'クラウド・DevOps',
    items:
      'Docker, Docker Compose, Kubernetes, Linux（VPS運用）, GitHub Actions (CI/CD), Vercel, Netlify, Cloudflare（Tunnel, DNS）, AWS, GCP, 構造化ログ, ヘルスチェック, 稼働監視',
  },
  {
    label: '外部連携・協働',
    items:
      'LINE Messaging API, Stripe, Xero, X (Twitter) API, Telegram Bot API, Resend, GitHub API, Agile / Scrum, 日英バイリンガル部門間連携',
  },
] as const

const experience: readonly ExperienceItem[] = [
  {
    role: 'ジュニア・フルスタック＆AIソフトウェアエンジニア',
    company: 'StackCinder',
    logo: stackcinderLogo,
    url: 'https://stackcinder.com',
    urlLabel: 'stackcinder.com',
    location: 'メルボルン（オーストラリア・リモート／ハイブリッド）',
    period: '2024年 – 現在',
    bullets: [
      {
        text: 'アジャイル開発チームにて、TypeScript、React、Next.js、Node.js、PostgreSQL を用いたフルスタックWeb機能および社内ツールの開発・保守を担当。',
      },
      {
        text: 'OpenAI、Claude、Gemini APIを活用したLLMプロダクト機能を設計・統合。構造化JSON出力、プロンプトパイプライン、自動フォールバック／リトライ処理を実装。',
      },
      {
        text: 'Cursor や Claude Code を活用したAI支援開発ワークフローを実践し、シニアエンジニアのコードレビューのもとで機能プロトタイピング、単体テスト生成、リファクタリングを高速化。',
      },
      {
        text: 'Prisma／Supabaseを用いたREST APIエンドポイント、Webhookハンドラ、DBスキーマ更新を実装し、データバリデーション、レート制限、行レベルセキュリティ（RLS）を担保。',
      },
      {
        text: 'Vitestによる単体・結合テストおよび GitHub Actions の CI/CD パイプラインを整備し、ステージング・本番リリース前のリグレッションを防止。',
      },
    ],
  },
  {
    role: 'QA・テスト自動化エンジニア',
    company: 'Reece Tech (Reece Group)',
    logo: reeceLogo,
    url: 'https://reece.tech',
    urlLabel: 'reece.tech',
    location: 'メルボルン（オーストラリア）',
    period: '2023年 – 2024年',
    bullets: [
      {
        text: '顧客向けECサイトおよびB2B取引Webプラットフォームにおいて、E2E機能テスト、リグレッションテスト、クロスブラウザQAを実施。',
      },
      {
        text: 'Playwright と TypeScript を用いてUIおよびAPIの自動テストスイートを開発・保守し、定期リリース前の手動リグレッション工数を削減。',
      },
      {
        text: 'アジャイルスプリント内でフロントエンド、バックエンド、プロダクト各チームと密に連携し、不具合の再現、ネットワーク／アプリログからの原因特定、Jiraでの修正検証を推進。',
      },
      {
        text: 'ステージング環境での決済フロー、アカウント認証、外部API連携を検証し、リリース品質とモバイルレスポンシブ対応の安定性を担保。',
      },
    ],
  },
  {
    role: '海外Web・デジタルオペレーションコーディネーター',
    company: 'いなば食品株式会社（Inaba Foods Co., Ltd.）',
    logo: inabaLogo,
    logoWide: true,
    location: '東京（日本）',
    period: '2022年 – 2023年',
    bullets: [
      {
        text: '北米・欧州・APAC向けの海外公式Webサイトにおけるページ更新、多言語商品コンテンツ、デジタルアセット公開を一貫して進行管理。',
      },
      {
        text: '東京本社と海外拠点チーム・外部ベンダー間のバイリンガル窓口として定例ミーティングを主導し、ローカライズ、コンテンツ、技術的なWeb課題を解決。',
      },
      {
        text: '海外Webページ、商品カタログ、代理店ポータルに対して構造化されたQAチェックを実施し、多言語表記の正確性、リンク切れ、レイアウト崩れを検証。',
      },
      {
        text: 'スピード感のある日本企業環境において社内ドキュメントと地域横断ワークフローを整備し、日本の関係者と海外パートナー間の円滑な連携を実現。',
      },
    ],
  },
]

const keyProjects: readonly ProjectItem[] = [
  {
    name: 'Qonquer Online',
    subtitle: 'リアルタイムブラウザMMORPGエンジン',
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
        text: 'クラシックなリアルタイムMMORPGサーバーと独自バイナリ通信プロトコルをRustで再設計し、低遅延WebSocketsによるインストール不要のブラウザプレイを実現。',
      },
      {
        text: '決定論的サーバーティックループ、バイナリパケットシリアライズ、空間エンティティ同期、セッション状態管理を実装し、Linux VPS上のDocker Composeでコンテナ運用。',
      },
    ],
  },
  {
    name: 'AgentRanking',
    subtitle: 'AIエージェント検索・インデックスプラットフォーム',
    logo: agentRankingIcon,
    url: 'https://agentranking.io',
    urlLabel: 'agentranking.io',
    stack: ['Next.js', 'React', 'TypeScript', 'PostgreSQL', 'Valkey', 'MCP'],
    bullets: [
      {
        text: '公開AIエージェントレジストリを自動収集するバックグラウンドインデクサーを備えた、フルスタックの検索・ランキングプラットフォームを設計・開発。',
      },
      {
        text: '全文検索、本人確認フロー、GitHub／LLM連携、およびAIツールからプログラム経由で参照できる公開 Model Context Protocol (MCP) コネクタをリリース。',
      },
    ],
  },
  {
    name: 'Kairo',
    subtitle: 'ニュース自動収集・重複排除パイプライン',
    logo: kairoIcon,
    urlLabel: 'kaironews',
    stack: ['TypeScript', 'Node.js', 'Python', 'X (Twitter) API', 'Linux'],
    bullets: [
      {
        text: 'リアルタイムのニュースストリームを収集・クラスタリング・要約し、X API経由で自動配信するインジェスチョンおよび記事重複排除パイプラインを構築。',
      },
      {
        text: '定期実行ワーカー、意味的類似度フィルタリング、レート制限に配慮した配信ガード、構造化ログと稼働監視をLinux VPS上に実装。',
      },
    ],
  },
  {
    name: 'Nihongo Companion',
    subtitle: 'AI日本語学習・日常生活支援LINEアシスタント',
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
        text: '即時Webhook応答、暗号署名検証、SQLiteによるイベント重複排除、プッシュ通知フォールバック、ヘルスチェックを備えた本番LINE Messaging APIボットを構築。',
      },
      {
        text: 'ローリングLLM会話メモリ、日本語の看板・メニュー・自治体通知向けVision/OCR翻訳、JST自然言語リマインダー、オフライン自動セルフテストスイートを実装。',
      },
    ],
  },
  {
    name: 'Paydly',
    subtitle: 'Xero請求書リマインダー自動化SaaS',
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
        text: '自動トークン更新を備えたXero OAuth 2.0連携により、期限超過請求書を同期し、7・14・21日目の段階的メールリマインダーを自動送信するマルチテナントSaaSを開発。',
      },
      {
        text: '保護された日次Vercel Cronワーカー、重複送信を防ぐ冪等な送信ログ、Supabase 行レベルセキュリティ（RLS）、Stripeサブスクリプション課金を構築。',
      },
    ],
  },
]

function SectionBox({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section
      style={{
        border: `1.5px solid ${BORDER_DARK}`,
        borderRadius: 4,
        overflow: 'hidden',
        background: 'white',
      }}
    >
      <div
        style={{
          padding: '6px 12px',
          background: 'rgb(241,245,249)',
          borderBottom: `1px solid ${BORDER}`,
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 11.5,
          letterSpacing: '0.08em',
          color: INK,
        }}
      >
        {title}
      </div>
      <div style={{ padding: '10px 12px' }}>{children}</div>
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
        gap: 5,
      }}
    >
      {items.map((item) => (
        <li
          key={item.text}
          style={{
            display: 'flex',
            gap: 8,
            fontFamily: FONT,
            fontWeight: 400,
            fontSize: 12,
            lineHeight: 1.75,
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
            }}
          />
          <span style={{ minWidth: 0 }}>{item.text}</span>
        </li>
      ))}
    </ul>
  )
}

export function JapaneseResumeWindow({
  onClose,
  onOpenEnglish,
}: JapaneseResumeWindowProps) {
  const actionButtonStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    minHeight: 28,
    padding: '5px 10px',
    borderRadius: 999,
    border: `1px solid ${RULE}`,
    background: 'white',
    color: INK,
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 11,
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    textDecoration: 'none',
  }

  const thStyle: CSSProperties = {
    background: 'rgb(248,250,252)',
    border: `1px solid ${BORDER}`,
    padding: '6px 9px',
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 11,
    color: INK,
    textAlign: 'left',
    whiteSpace: 'nowrap',
    verticalAlign: 'middle',
  }

  const tdStyle: CSSProperties = {
    border: `1px solid ${BORDER}`,
    padding: '6px 10px',
    fontFamily: FONT,
    fontSize: 12,
    color: INK,
    verticalAlign: 'middle',
  }

  const skillChipStyle: CSSProperties = {
    padding: '2.5px 6px',
    borderRadius: 4,
    border: `1px solid ${RULE}`,
    background: 'white',
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 10.5,
    color: 'rgb(51,65,85)',
  }

  return (
    <WindowShell title="履歴書・職務経歴書" onClose={onClose} wide>
      <div
        lang="ja"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          fontFamily: FONT,
          color: INK,
        }}
      >
        {/* Top Rirekisho Title & Action Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            flexWrap: 'wrap',
            borderBottom: `2px solid ${BORDER_DARK}`,
            paddingBottom: 10,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, flexWrap: 'wrap' }}>
            <h2
              style={{
                margin: 0,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: '0.4em',
                color: INK,
              }}
            >
              履歴書
            </h2>
            <span style={{ fontSize: 11.5, color: SUBTLE }}>
              2026年 12月 16日 現在
            </span>
          </div>

          <div
            className="no-print"
            style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}
          >
            <a
              href="/Emmanuel_Dumitrache_Resume_JA.pdf"
              download="Emmanuel_Dumitrache_Resume_JA.pdf"
              style={{
                ...actionButtonStyle,
                background: ACCENT,
                borderColor: ACCENT,
                color: 'white',
              }}
              aria-label="履歴書PDFをダウンロード"
            >
              PDF保存 ↓
            </a>
            <button
              type="button"
              style={actionButtonStyle}
              onClick={() => window.print()}
              aria-label="履歴書を印刷"
            >
              印刷
            </button>
            <button
              type="button"
              style={actionButtonStyle}
              onClick={onOpenEnglish}
              aria-label="Open English CV"
            >
              English
            </button>
          </div>
        </div>

        {/* Profile Grid + Official White-Background 3:4 ID Photo */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            alignItems: 'stretch',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: '1 1 380px', minWidth: 0 }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                border: `1.5px solid ${BORDER_DARK}`,
              }}
            >
              <tbody>
                <tr>
                  <th
                    style={{
                      ...thStyle,
                      width: 86,
                      fontSize: 10.5,
                      color: SUBTLE,
                      borderBottomStyle: 'dashed',
                    }}
                  >
                    ふりがな
                  </th>
                  <td
                    style={{
                      ...tdStyle,
                      fontSize: 11,
                      color: MUTED,
                      borderBottomStyle: 'dashed',
                    }}
                  >
                    ドゥミトラケ エマニュエル
                  </td>
                </tr>
                <tr>
                  <th style={thStyle}>氏 名</th>
                  <td style={{ ...tdStyle, padding: '9px 10px' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        flexWrap: 'wrap',
                      }}
                    >
                      <span
                        style={{
                          fontSize: 20,
                          fontWeight: 700,
                          letterSpacing: '-0.02em',
                          lineHeight: 1.15,
                        }}
                      >
                        Emmanuel Dumitrache
                      </span>
                      <span
                        style={{
                          padding: '2px 7px',
                          borderRadius: 4,
                          background: 'rgb(239,246,255)',
                          border: '1px solid rgb(191,219,254)',
                          color: ACCENT,
                          fontSize: 10.5,
                          fontWeight: 600,
                        }}
                      >
                        フルスタック・応用AIエンジニア
                      </span>
                    </div>
                    <div style={{ fontSize: 11, color: SUBTLE, marginTop: 2 }}>
                      エマニュエル・ドゥミトラケ
                    </div>
                  </td>
                </tr>
                <tr>
                  <th style={thStyle}>在留資格</th>
                  <td style={tdStyle}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        color: 'rgb(22,101,52)',
                        fontWeight: 600,
                        fontSize: 11.5,
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          background: 'rgb(22,163,74)',
                          flexShrink: 0,
                        }}
                      />
                      日本人の配偶者等（就労制限なし・ビザスポンサー不要）
                    </span>
                  </td>
                </tr>
                <tr>
                  <th style={thStyle}>現住所</th>
                  <td style={{ ...tdStyle, fontSize: 11.5 }}>
                    東京近郊、日本（Greater Tokyo Area, Japan）
                  </td>
                </tr>
                <tr>
                  <th style={thStyle}>連絡先</th>
                  <td style={tdStyle}>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '6px 14px',
                        fontSize: 11.5,
                      }}
                    >
                      <a
                        href="tel:+818087573099"
                        style={{ color: ACCENT, textDecoration: 'none' }}
                      >
                        TEL: {PHONE}
                      </a>
                      <a
                        href={EMAIL_URL}
                        style={{ color: ACCENT, textDecoration: 'none' }}
                      >
                        Email: {EMAIL}
                      </a>
                      <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noreferrer noopener"
                        style={{ color: ACCENT, textDecoration: 'none' }}
                      >
                        GitHub: EmmanuelDumitrache ↗
                      </a>
                      <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noreferrer noopener"
                        style={{ color: ACCENT, textDecoration: 'none' }}
                      >
                        LinkedIn: emmanueldumitrache ↗
                      </a>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 30mm x 40mm Style White-Background ID Photo */}
          <div
            style={{
              width: 114,
              height: 152,
              flexShrink: 0,
              border: `1.5px solid ${BORDER_DARK}`,
              background: '#ffffff',
              padding: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              alignSelf: 'flex-start',
            }}
          >
            <img
              src={whitePortrait}
              alt="証明写真：エマニュエル・ドゥミトラケ"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                display: 'block',
              }}
            />
          </div>
        </div>

        {/* Classic JIS 学歴・職歴 Table */}
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              border: `1.5px solid ${BORDER_DARK}`,
            }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    ...thStyle,
                    width: 56,
                    textAlign: 'center',
                    background: 'rgb(241,245,249)',
                  }}
                >
                  年
                </th>
                <th
                  style={{
                    ...thStyle,
                    width: 44,
                    textAlign: 'center',
                    background: 'rgb(241,245,249)',
                  }}
                >
                  月
                </th>
                <th
                  style={{
                    ...thStyle,
                    textAlign: 'center',
                    background: 'rgb(241,245,249)',
                    letterSpacing: '0.2em',
                  }}
                >
                  学歴・職歴
                </th>
              </tr>
            </thead>
            <tbody>
              {rirekiHistory.map((row, idx) =>
                row.isCategory ? (
                  <tr key={`cat-${row.label}`}>
                    <td
                      colSpan={3}
                      style={{
                        ...tdStyle,
                        textAlign: 'center',
                        fontWeight: 700,
                        letterSpacing: '0.45em',
                        background: 'rgb(248,250,252)',
                        fontSize: 11.5,
                      }}
                    >
                      {row.label}
                    </td>
                  </tr>
                ) : (
                  <tr key={`${row.year}-${row.label}-${idx}`}>
                    <td
                      style={{
                        ...tdStyle,
                        textAlign: 'center',
                        fontSize: 11.5,
                        color: MUTED,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row.year}
                    </td>
                    <td
                      style={{
                        ...tdStyle,
                        textAlign: 'center',
                        fontSize: 11,
                        color: SUBTLE,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row.month}
                    </td>
                    <td
                      style={{
                        ...tdStyle,
                        textAlign: row.isEnd ? 'right' : 'left',
                        fontWeight: row.isEnd ? 600 : 400,
                        letterSpacing: row.isEnd ? '0.25em' : 'normal',
                        fontSize: 12,
                      }}
                    >
                      {row.logo ? (
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          <img
                            src={row.logo}
                            alt=""
                            style={{
                              width: row.logoWide ? 30 : 18,
                              height: 18,
                              objectFit: 'contain',
                              borderRadius: 3,
                              border: `1px solid ${RULE}`,
                              background: '#ffffff',
                              padding: 1,
                              flexShrink: 0,
                            }}
                          />
                          <span>{row.label}</span>
                        </div>
                      ) : (
                        row.label
                      )}
                    </td>
                  </tr>
                ),
              )}
            </tbody>
          </table>
        </div>

        {/* 語学スキル */}
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            border: `1.5px solid ${BORDER_DARK}`,
          }}
        >
          <tbody>
            <tr>
              <th style={{ ...thStyle, width: 110 }}>語学スキル</th>
              <td style={{ ...tdStyle, fontSize: 12, lineHeight: 1.7 }}>
                <strong>英語</strong>（ネイティブ） ／ <strong>ルーマニア語</strong>
                （流暢） ／ <strong>日本語</strong>
                （会話レベル — 日本企業でのオフィス勤務およびバイリンガルチーム連携の経験あり）
              </td>
            </tr>
          </tbody>
        </table>

        {/* 職務要約・自己PR */}
        <SectionBox title="職務要約・自己PR">
          <p
            style={{
              margin: 0,
              fontSize: 12.5,
              lineHeight: 1.85,
              color: MUTED,
            }}
          >
            日本およびオーストラリアでのWebエンジニアリング、QAテスト自動化、海外デジタルオペレーションにわたり4年以上の実務経験（2022年〜現在）を持つフルスタック・応用AIソフトウェアエンジニアです。TypeScript、React、Next.js、Node.js、Python、Rust
            を用いて、本番Webアプリケーション、LLMを活用したワークフロー、リアルタイムシステムを設計・実装してきた実績があります。日本本社と英語圏のエンジニアリング／海外チームの橋渡し役としての経験を活かし、AI支援開発、自動テスト、信頼性の高いクラウド運用を組み合わせて価値を提供します。日本人の配偶者等ビザを保有しており、就労制限はありません。
          </p>
        </SectionBox>

        {/* 技術スキル一覧 */}
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            border: `1.5px solid ${BORDER_DARK}`,
          }}
        >
          <thead>
            <tr>
              <th
                colSpan={2}
                style={{
                  ...thStyle,
                  background: 'rgb(241,245,249)',
                  letterSpacing: '0.08em',
                }}
              >
                技術スキル一覧
              </th>
            </tr>
          </thead>
          <tbody>
            {skillGroups.map((group) => (
              <tr key={group.label}>
                <th style={{ ...thStyle, width: 126 }}>{group.label}</th>
                <td style={{ ...tdStyle, fontSize: 11.5, lineHeight: 1.65, color: MUTED }}>
                  {group.items}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 職務経歴詳細 */}
        <SectionBox title="職務経歴詳細">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {experience.map((job) => (
              <div
                key={`${job.company}-${job.role}`}
                style={{ display: 'flex', flexDirection: 'column', gap: 6 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <img
                      src={job.logo}
                      alt={job.company}
                      style={{
                        width: job.logoWide ? 40 : 28,
                        height: 28,
                        objectFit: 'contain',
                        borderRadius: 6,
                        border: `1px solid ${RULE}`,
                        background: '#ffffff',
                        padding: job.logoWide ? '2px 4px' : 2,
                        flexShrink: 0,
                      }}
                    />
                    <div>
                      <h4
                        style={{
                          margin: 0,
                          fontSize: 13.5,
                          fontWeight: 700,
                          color: INK,
                        }}
                      >
                        {job.role}
                      </h4>
                      <div style={{ fontSize: 11.5, color: ACCENT, fontWeight: 600 }}>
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
                      </div>
                    </div>
                  </div>
                  <span style={{ fontSize: 11, color: SUBTLE, fontWeight: 600 }}>
                    {job.period}
                  </span>
                </div>
                <div style={{ paddingLeft: 6 }}>
                  <BulletList items={job.bullets} />
                </div>
              </div>
            ))}
          </div>
        </SectionBox>

        {/* 主な開発プロジェクト */}
        <SectionBox title="主な開発プロジェクト">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {keyProjects.map((project) => (
              <div
                key={project.name}
                style={{
                  padding: '10px 12px',
                  borderRadius: 6,
                  border: `1px solid ${RULE}`,
                  background: 'rgb(250,251,252)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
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
                        borderRadius: 5,
                        objectFit: 'cover',
                        border: `1px solid ${RULE}`,
                        background: '#ffffff',
                        flexShrink: 0,
                      }}
                    />
                    <h4 style={{ margin: 0, fontSize: 13, fontWeight: 700, color: INK }}>
                      {project.name}
                    </h4>
                    <span style={{ fontSize: 11.5, color: MUTED }}>
                      — {project.subtitle}
                    </span>
                  </div>
                  {project.url && project.urlLabel ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: ACCENT,
                        textDecoration: 'none',
                      }}
                    >
                      {project.urlLabel} ↗
                    </a>
                  ) : project.urlLabel ? (
                    <span style={{ fontSize: 11, color: SUBTLE, fontWeight: 500 }}>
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
        </SectionBox>

        <div
          style={{
            textAlign: 'right',
            fontSize: 11.5,
            fontWeight: 600,
            letterSpacing: '0.25em',
            color: SUBTLE,
          }}
        >
          以上
        </div>
      </div>
    </WindowShell>
  )
}
