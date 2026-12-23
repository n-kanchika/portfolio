import type { Profile, Skill, Work } from '@/types'

import { personalWorks } from './works.personal'
import { publicWorks } from './works.public'

/** 開始月の新しい順 */
const byNewest = (a: Work, b: Work) => (b.startedAt ?? '').localeCompare(a.startedAt ?? '')

// 開始月の新しい順
export const mockWorks: Work[] = [...personalWorks, ...publicWorks].sort(byNewest)

// category が同じものは同じグループにまとめて表示される（グループの並び順は最初に出てきた順）
export const mockSkills: Skill[] = [
  {
    id: 'html-css',
    category: 'Frontend',
    name: 'HTML / CSS',
    startedAt: '2024-06',
    description: 'セマンティックなマークアップ、レスポンシブ対応',
    level: 5,
  },
  {
    id: 'php-laravel',
    category: 'Backend',
    name: 'PHP / Laravel',
    startedAt: '2024-06',
    description: 'マルチガード認証、ミドルウェア、Observer、バッチ処理、Livewire',
    level: 5,
  },
  {
    id: 'mysql',
    category: 'Backend',
    name: 'MySQL',
    startedAt: '2024-06',
    description: 'テーブル設計、マイグレーション管理',
    level: 4,
  },
  {
    id: 'git',
    category: 'Tools',
    name: 'Git / GitHub',
    startedAt: '2024-06',
    description: '個人開発でのバージョン管理、Azure DevOps でのチーム開発（1年5ヶ月）',
    level: 4,
  },
  {
    id: 'docker',
    category: 'Tools',
    name: 'Docker',
    startedAt: '2024-06',
    description: 'Laravel 開発環境の構築・運用',
    level: 4,
  },
  {
    id: 'javascript',
    category: 'Frontend',
    name: 'JavaScript',
    startedAt: '2025-06',
    description: 'Vanilla JS・jQuery による機能実装、CKEditor のカスタマイズ',
    level: 4,
  },
  {
    id: 'react',
    category: 'Frontend',
    name: 'React',
    startedAt: '2026-10',
    description: 'コンポーネント設計、React Router（loader によるデータ取得）、CSS Modules',
    level: 2,
  },
  {
    id: 'typescript',
    category: 'Frontend',
    name: 'TypeScript',
    startedAt: '2026-10',
    description: 'CMS のフィールド構成と対応させた型定義',
    level: 2,
  },
  {
    id: 'vite',
    category: 'Tools',
    name: 'Vite',
    startedAt: '2026-10',
    description: 'React + TypeScript の開発環境・ビルド',
    level: 2,
  },
  {
    id: 'microcms',
    category: 'Tools',
    name: 'microCMS',
    startedAt: '2026-10',
    description: 'REST API でのコンテンツ取得、API の設計',
    level: 2,
  },
  {
    id: 'netlify',
    category: 'Tools',
    name: 'Netlify',
    startedAt: '2026-10',
    description: 'GitHub 連携による自動デプロイ、SPA のリダイレクト設定',
    level: 2,
  },
]

export const mockProfile: Profile = {
  name: 'NANA KANCHIKA',
  role: 'Web Engineer',
  introduction:
    '5年間教員として勤めた後、\nWeb制作の仕事に転職しました。\nPHP（Laravel）とJavaScript、HTML/CSSを用いたプロジェクトで1年9ヶ月間フロントエンド・バックエンドの実務を経験しました。\n「ユーザーにとって使いやすいサービスを作る」ことを大切にしています。',
  sns: [
    { name: 'GitHub', url: 'https://github.com/n-kanchika/' },
    { name: 'Qiita', url: 'https://qiita.com/n-kanchika' },
  ],
  // email: 'xxx@gmail.com',
  contactMessage: '現在お仕事の受注は停止しております。再開時期は未定です。',
  // contactMessage: 'お仕事のご相談・ご依頼は、メールからお気軽にどうぞ。',
}
