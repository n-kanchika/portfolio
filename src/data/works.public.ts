import recruitImg from '@/assets/imgs/works/recruit.jpg'
import shopSearchImg from '@/assets/imgs/works/shop_search.jpg'
import shopSearch2Img from '@/assets/imgs/works/shop_search2.jpg'
import type { Work } from '@/types'

export const publicWorks: Work[] = [
  {
    id: 'shop-search-design',
    title: '新規店舗検索サイトの設計',
    genre: 'work',
    thumbnail: { url: shopSearch2Img },
    startedAt: '2026-08',
    endedAt: '2026-10',
    team: 'PM 1名 / 実装者 5名',
    roles: ['設計者'],
    phases: ['詳細設計'],
    duties: [
      '既存サイトのコード値整理',
      'メール配信基盤の選定',
      '仕様書作成（28機能）',
      'テーブル設計（担当分28テーブル）',
      'マイグレーションファイル作成ツールの内製',
    ],
    tags: ['PHP（Laravel）'],
    environment: ['PHP（Laravel）'],
    contents: [
      {
        title: '内容',
        text: `
          <ul>
            <li>既存サイトのコード値整理</li>
            <li><strong>メール配信基盤の選定</strong><br>
              送信量の試算、複数サービスの比較・コスト分析</li>
            <li><strong>仕様書作成（28機能）</strong></li>
            <li>テーブル設計（担当分28テーブル）</li>
            <li><strong>マイグレーションファイル作成ツールの内製</strong></li>
          </ul>`,
      },
      {
        title: '開発環境・品質改善',
        text: `
          <ul>
            <li>Excel の設計書からマイグレーションを自動生成する artisan コマンドを内製（転記ミスの排除と工数削減）</li>
          </ul>`,
      },
    ],
  },
  {
    id: 'job-site',
    title: '求人サイトの開発',
    genre: 'work',
    thumbnail: { url: recruitImg },
    startedAt: '2025-04',
    endedAt: '2026-08',
    team: 'PM 1名 / 実装者 3名',
    roles: ['実装者'],
    phases: ['詳細設計', '製造', 'テスト', '修正'],
    duties: [
      '各種資料の作成',
      'フロントエンド・バックエンドの実装',
      '二次改修リリース時の動作確認項目の整理',
      '二次改修リリース当日の責任者',
    ],
    tags: [
      'HTML / CSS',
      'JavaScript（Vanilla JS, jQuery）',
      'PHP（Laravel, Livewire）',
      'MySQL',
      'Docker',
      'Git',
    ],
    environment: [
      'HTML / CSS',
      'JavaScript（Vanilla JS, jQuery）',
      'PHP（Laravel, Livewire）',
      'MySQL',
      'Docker',
      'Git',
    ],
    contents: [
      {
        title: 'サイト概要',
        text: `
          <ul>
            <li>全国規模の掲載店舗を持つ求人サイト</li>
          </ul>`,
      },
      {
        title: 'スケジュール',
        text: `
          <ul>
            <li>2025年4月〜5月：店舗向け管理画面の静的サイト作成</li>
            <li>2025年6月〜2026年8月：Laravel・JavaScript による機能実装・開発</li>
          </ul>`,
      },
      {
        title: '設計',
        text: `
          <ul>
            <li><strong>マルチガード認証基盤の設計・実装</strong>（4種類のユーザーに対応）</li>
            <li><strong>役割に応じた管理者権限の設計</strong><br>
              画面ごとに閲覧・編集の可否を制御</li>
            <li><strong>テーブル設計</strong>（担当分6テーブル）</li>
            <li><strong>画像保存ディレクトリの設計</strong></li>
            <li><strong>メール未達検知・復旧基盤の設計（バウンスメール対策）</strong></li>
          </ul>
          <p>※いずれも設計から実装まで担当</p>`,
      },
      {
        title: '主な実装',
        text: `
          <ul>
            <li>会員機能一式（登録・認証・情報管理・ソーシャルログイン）</li>
            <li>WEB予約機能、掲載申込機能</li>
            <li>Livewire による管理画面の動的UI（11コンポーネント）</li>
            <li><strong>業務ルールを表現するミドルウェア（13本）</strong><br>
              会員・店舗の状態に応じた画面遷移の制御</li>
            <li><strong>Observer によるデータ整合性の維持（8本）</strong><br>
              契約内容の変更に伴うデータの再計算、集計値のキャッシュ更新、エディタ内画像の差分検出と孤児ファイル削除</li>
            <li><strong>バッチ処理（artisan コマンド14本）</strong><br>
              評価集計・ランキング算出、孤児ファイル検出、未達解除など</li>
            <li><strong>Blade コンポーネントによるUI共通化（フロント／管理画面で100本超）</strong><br>
              編集画面と確認画面を対にする構造で統一</li>
            <li>CKEditor の導入とカスタマイズ（画像挿入・定型文テンプレート挿入・絵文字挿入）</li>
            <li>画像・PDF の添付／サムネイル生成、PDFダウンロード</li>
            <li>各ページへのSEO対策反映</li>
          </ul>`,
      },
      {
        title: '開発環境・品質改善',
        text: `
          <ul>
            <li>Laravel Pint / PHPStan による pre-commit フックを整備し、コミット時に静的解析を自動実行する仕組みを導入</li>
            <li>Excel の設計書からマイグレーションを自動生成する artisan コマンドを内製（転記ミスの排除と工数削減）</li>
            <li>リリース後のスキーマ棚卸し（未使用カラムの削除、カラムコメントの整備）</li>
          </ul>`,
      },
      {
        title: '調査・改善',
        text: `
          <ul>
            <li><strong>本番環境固有の不具合調査</strong><br>
              本番環境でのみ発生する不具合について、フレームワークの内部実装を読み解いて原因を切り分け。
              複数の仮説を実測で検証・排除して原因を特定し、再発防止策を提案。再発時の検出用スクリプトも作成。</li>
          </ul>`,
      },
      {
        title: 'リリース対応',
        text: `
          <ul>
            <li><strong>二次改修のリリース責任者</strong><br>
              本番リリース時の動作確認項目を整理し、リリース当日は責任者として作業の進行と確認結果の判断を担当</li>
          </ul>`,
      },
    ],
  },
  {
    id: 'layout-fix',
    title: '店舗検索ポータルサイト（2サイト）のHTML・CSS修正',
    genre: 'work',
    thumbnail: { url: shopSearchImg },
    startedAt: '2025-02',
    endedAt: '2025-06',
    team: 'PM 1名 / 実装者 1名',
    roles: ['実装者'],
    phases: ['レイアウト修正'],
    duties: ['各種資料の作成', 'レイアウト修正（HTML・CSS）', '一部 PHP の修正'],
    tags: ['HTML / CSS', 'PHP（Laravel）', 'MySQL', 'Docker'],
    environment: ['HTML / CSS', 'PHP（Laravel）', 'MySQL', 'Docker'],
    contents: [
      {
        title: '概要',
        text: `
          <ul>
            <li>ユーザーが店舗を検索・比較できるポータルサイト（2サイト）のレイアウト修正業務を担当しました。</li>
            <li>管理画面が Vue、フロント画面が Laravel で作成されていたため、それぞれのファイルでの修正方法を調べてレイアウト修正を行いました。</li>
            <li>一部プログラム側の修正を依頼されることがあったため、PHP（Laravel）を使った修正も行いました。</li>
          </ul>`,
      },
    ],
  },
]
