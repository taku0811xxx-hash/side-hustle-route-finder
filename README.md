# 副業ルートマップ(Next.js + Firebase 実装)

副業を始めたい人が、自分に合った副業を診断し、最初の一歩からのタスクリストを取得できるWebサービスのMVPです。

## 主な機能

- 4ステップの診断フォーム→スコアリングによる副業ジャンルの提案(28ジャンル)
- 各ジャンルの登録サイトへのリンク付き
- ジャンル別のタスクチェックリスト(進捗保存)

## 技術構成

- Next.js (App Router) + TypeScript + Tailwind CSS
- Firebase Authentication(匿名認証) + Firestore(診断結果・タスク進捗の保存)

## セットアップ手順

### 1. 依存パッケージのインストール

```bash
npm install
```

### 2. Firebaseプロジェクトの準備

1. [Firebaseコンソール](https://console.firebase.google.com/) で新しいプロジェクトを作成する
2. 「Authentication」→「Sign-in method」で **匿名(Anonymous)** を有効にする
3. 「Firestore Database」を作成する(本番モードでOK。後述のルールを適用します)
4. 「プロジェクトの設定」→「マイアプリ」でWebアプリを追加し、`firebaseConfig` の値を確認する

### 3. 環境変数の設定

`.env.local.example` を `.env.local` にコピーし、Firebaseの設定値を入力します。

```bash
cp .env.local.example .env.local
```

### 4. Firestoreセキュリティルールの適用

`firestore.rules` の内容をFirebaseコンソールの「Firestore Database」→「ルール」に貼り付けて公開してください。
(ユーザーは自分の匿名認証uidに対応するドキュメントのみ読み書きできるようにしています)

### 5. 開発サーバーの起動

```bash
npm run dev
```

`http://localhost:3000` で起動します。

## ディレクトリ構成

```
app/
  page.tsx                 トップページ
  diagnosis/page.tsx        診断フォーム(4ステップ)
  results/page.tsx          診断結果(おすすめルート3つ・登録サイトリンク)
  tasks/[genreId]/page.tsx   ジャンル別タスクチェックリスト
lib/
  genres.ts                  副業ジャンルのデータベース(28ジャンル、登録サイトURL付き)
  steps.ts                   診断フォームの質問項目
  scoring.ts                 診断のスコアリングロジック
  tasks.ts                   タスクリスト生成(詳細データが無いジャンルは汎用テンプレート)
  firebase.ts                Firebase初期化・匿名認証
  diagnosisStore.ts          Firestoreへの読み書き(診断結果・タスク進捗)
  useAuthUser.ts             匿名認証フック
components/
  RouteCard.tsx              診断結果カード(ロードマップ・登録サイトリンク)
  TaskItemCard.tsx           タスク項目(チェック)
  StepProgress.tsx           診断フォームの進行状況表示
  OptionButton.tsx           診断フォームの選択肢ボタン
  Stat.tsx                   小さな情報カード・チップ
```

## データの保存先(Firestore)

```
users/{uid}
  - answers: 診断時の回答
  - topIds: おすすめジャンルのID(上位3件)
  - matchPct: ジャンルIDごとのマッチ度
  - summary: 週あたり時間・予算・目標金額のサマリー
  - updatedAt

users/{uid}/taskProgress/{genreId}
  - checked: 完了したタスクIDの配列
  - updatedAt
```

ジャンルそのものの詳細データ(ロードマップ・タスク内容・登録サイトURL等)は `lib/genres.ts` に静的に保持しており、Firestoreには保存していません。今後ジャンル数を増やす場合は `lib/genres.ts` に追記してください。

## 今後の拡張候補

- アカウント連携(複数デバイスでの進捗共有)
- ジャンルデータをFirestore側に移行し、管理画面から編集可能にする
- リマインダー通知(タスクの停滞検知)
