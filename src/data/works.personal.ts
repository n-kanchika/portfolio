import atteImg from '@/assets/imgs/works/attendance.png'
import reseImg from '@/assets/imgs/works/rese.jpg'
import type { Work } from '@/types'

export const personalWorks: Work[] = [
  {
    id: 'restaurant-reservation',
    title: '飲食店予約アプリ開発',
    genre: 'personal',
    thumbnail: { url: reseImg, width: 1600, height: 957 },
    startedAt: '2024-08',
    endedAt: '2024-10',
    duration: '2ヶ月',
    team: '1名',
    phases: ['詳細設計', '製造', 'テスト', '修正'],
    tags: ['HTML / CSS', 'PHP（Laravel）', 'MySQL', 'Docker', 'Git'],
    environment: ['HTML / CSS', 'PHP 8.3（Laravel 8.83）', 'MySQL', 'Docker', 'Git'],
    repositoryUrl: 'https://github.com/n-kanchika/rese',
    contents: [
      {
        title: '概要',
        text: `
          <ul>
            <li>ユーザーは飲食店の予約やお気に入り登録、レビューなどをすることができ、お店側は店舗の作成、店舗情報の更新や QR コードによる予約確認などができるアプリを作成させて頂きました。</li>
            <li>Laravel を用いてフロントエンド、バックエンドを全て担当しました。</li>
          </ul>`,
      },
      {
        title: '機能一覧',
        text: `
          <ul>
            <li>会員登録・ログイン・ログアウト機能</li>
            <li>ユーザー情報取得機能</li>
            <li>お気に入り一覧取得機能</li>
            <li>ユーザー別予約情報取得機能</li>
            <li>飲食店一覧取得・詳細取得機能</li>
            <li>飲食店お気に入り追加・削除機能</li>
            <li>飲食店予約追加・変更・削除機能</li>
            <li>エリア・ジャンル・店名検索機能</li>
            <li>店舗一覧ソート機能</li>
            <li>飲食店評価機能</li>
            <li>口コミ機能・口コミの編集・削除機能</li>
            <li>店舗追加・編集機能（店舗代表者権限）</li>
            <li>店舗ごとの予約情報取得機能（店舗代表者権限）</li>
            <li>QR コードによる予約状況表示機能（店舗代表者権限）</li>
            <li>店舗代表者作成機能（管理者権限）</li>
            <li>利用者への一斉メール送信機能（管理者権限）</li>
            <li>全口コミ削除機能（管理者権限）</li>
            <li>CSV インポート機能（管理者権限）</li>
            <li>スケジューラーを用いたユーザー自動削除機能</li>
            <li>スケジューラーを用いたリマインダーメール自動送信機能</li>
          </ul>`,
      },
    ],
  },
  {
    id: 'attendance-app',
    title: '業務用勤怠管理の Web アプリ開発',
    genre: 'personal',
    thumbnail: { url: atteImg, width: 1706, height: 998 },
    startedAt: '2024-06',
    endedAt: '2024-08',
    duration: '2ヶ月',
    team: '1名',
    phases: ['詳細設計', '製造', 'テスト', '修正'],
    tags: ['HTML / CSS', 'PHP（Laravel）', 'MySQL', 'Docker', 'Git'],
    environment: ['HTML / CSS', 'PHP 7.4（Laravel 8.83）', 'MySQL', 'Docker', 'Git'],
    repositoryUrl: 'https://github.com/n-kanchika/attendance',
    contents: [
      {
        title: '概要',
        text: `
          <ul>
            <li>出退勤ができるアプリを開発させて頂きました。</li>
            <li>Laravel を用いてフロントエンド、バックエンドを全て担当しました。</li>
          </ul>`,
      },
      {
        title: '機能一覧',
        text: `
          <ul>
            <li>会員登録・ログイン・ログアウト機能</li>
            <li>メール認証機能</li>
            <li>勤務開始・勤務終了機能</li>
            <li>休憩開始・休憩終了機能</li>
            <li>日付別勤怠情報取得機能</li>
            <li>ユーザー別勤怠情報取得機能</li>
            <li>ページネーション機能</li>
            <li>スケジューラーを用いた自動打刻機能</li>
            <li>スケジューラーを用いたユーザー自動削除機能</li>
          </ul>`,
      },
    ],
  },
]
