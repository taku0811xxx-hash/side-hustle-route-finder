import { Genre, TaskPhase } from "./types";

function genericSkillSales(genre: Genre): TaskPhase[] {
  const platform = genre.platforms[0].name;
  return [
    {
      phase: "今すぐ",
      items: [
        {
          id: `${genre.id}-1`,
          title: `${platform}に登録する`,
          purpose: "案件を探す土台を作る",
          steps: ["公式サイトで会員登録する", "プロフィールに得意分野や経験を記載する"],
          time: "15分",
          tip: "プロフィール写真が無いと信頼度が下がりやすいので、顔写真かシンプルなアイコンを設定しておくと良いです。",
        },
        {
          id: `${genre.id}-2`,
          title: "提供できるサービス内容を整理する",
          purpose: "提案文を作りやすくする",
          steps: ["対応できる作業内容をリストアップする", "強みを1〜2行でまとめる"],
          time: "15分",
        },
      ],
    },
    {
      phase: "Week1",
      items: [
        {
          id: `${genre.id}-3`,
          title: "関連する案件に3件応募する",
          purpose: "提案する経験を積む",
          steps: ["「初心者歓迎」の案件を探す", "提案文を作り3件応募する"],
          time: "30分",
          template: "初めまして。本案件に興味があり応募いたします。○○の経験があり、丁寧に対応いたします。納期は厳守し、修正にも柔軟に対応いたします。よろしくお願いいたします。",
          tip: "テンプレートをそのまま送るより、案件名や依頼内容に一言触れると通過率が上がります。",
        },
      ],
    },
    {
      phase: "Week2〜4",
      items: [
        {
          id: `${genre.id}-4`,
          title: "初めての案件を受注し完成・納品する",
          purpose: "実績を1件作る",
          steps: ["依頼内容を確認しスケジュールを決める", "作業を進めて納品する"],
          time: "2〜4時間",
        },
        {
          id: `${genre.id}-5`,
          title: "実績をプロフィールに追加する",
          purpose: "次の案件獲得につなげる",
          steps: ["納品物・成果を記録する", "プロフィールに追記する"],
          time: "10分",
        },
      ],
    },
    {
      phase: "Month2〜3",
      items: [
        {
          id: `${genre.id}-6`,
          title: "継続案件や単価交渉を検討する",
          purpose: "収入を安定・拡大させる",
          steps: ["評価の良かったクライアントに継続を相談する"],
          time: "10分",
          template: "ご納品いたしました。お気づきの点がございましたらご指摘ください。今後も継続して対応させていただければ幸いです。",
        },
        {
          id: `${genre.id}-7`,
          title: "得意分野を絞り専門性を高める",
          purpose: "単価アップにつなげる",
          steps: ["反応の良かった案件を振り返る", "得意分野を1つに絞る"],
          time: "15分",
        },
      ],
    },
  ];
}

function genericContent(genre: Genre): TaskPhase[] {
  const platform = genre.platforms[0].name;
  return [
    {
      phase: "今すぐ",
      items: [
        {
          id: `${genre.id}-1`,
          title: "テーマ・ターゲットを決める",
          purpose: "発信の方向性を決める",
          steps: ["興味があり継続できるテーマを1つ決める", "想定する読者・視聴者を考える"],
          time: "20分",
          tip: "「広く浅く」より「狭く深く」のテーマの方が、初期は反応を得やすい傾向があります。",
        },
        {
          id: `${genre.id}-2`,
          title: `${platform}のアカウント・環境を準備する`,
          purpose: "投稿できる状態にする",
          steps: ["アカウントを作成する", "必要な機材・ツールを確認する"],
          time: "20分",
        },
      ],
    },
    {
      phase: "Week1",
      items: [
        {
          id: `${genre.id}-3`,
          title: "最初のコンテンツを1つ作成・投稿する",
          purpose: "発信を始める",
          steps: ["構成・内容を決める", "作成して投稿する"],
          time: "1〜3時間",
          tip: "最初の数本は反応が薄くて当然です。継続すること自体を最初の目標にすると挫折しにくくなります。",
        },
      ],
    },
    {
      phase: "Week2〜4",
      items: [
        {
          id: `${genre.id}-4`,
          title: "週1〜2回のペースで継続投稿する",
          purpose: "発信の習慣を作る",
          steps: ["投稿スケジュールを決める", "継続して投稿する"],
          time: "週1〜3時間",
        },
        {
          id: `${genre.id}-5`,
          title: "反応(閲覧数・売上等)を記録する",
          purpose: "改善の材料にする",
          steps: ["記録用のシートを作る", "投稿ごとに数値を記録する"],
          time: "10分",
        },
      ],
    },
    {
      phase: "Month2〜3",
      items: [
        {
          id: `${genre.id}-6`,
          title: "反応の良かったテーマを分析する",
          purpose: "伸びるコンテンツの傾向をつかむ",
          steps: ["記録したデータを振り返る", "次に作るテーマを決める"],
          time: "30分",
        },
        {
          id: `${genre.id}-7`,
          title: "収益化の仕組みを整える",
          purpose: "収入につなげる",
          steps: ["広告・販売・アフィリエイト等の設定を確認する"],
          time: "30分",
        },
      ],
    },
  ];
}

function genericOther(genre: Genre): TaskPhase[] {
  const platform = genre.platforms[0].name;
  return [
    {
      phase: "今すぐ",
      items: [
        {
          id: `${genre.id}-1`,
          title: `${platform}に登録する`,
          purpose: "始めるための準備をする",
          steps: ["公式サイト・アプリで会員登録する"],
          time: "10分",
        },
      ],
    },
    {
      phase: "Week1",
      items: [
        {
          id: `${genre.id}-2`,
          title: "初回の作業に取り組む",
          purpose: "実際の流れを体験する",
          steps: ["案件・タスクを1つ選んで実施する"],
          time: "30分〜1時間",
          tip: "最初は単価の低いものでも構いません。まず一連の流れを体験することを優先しましょう。",
        },
      ],
    },
    {
      phase: "Week2〜4",
      items: [
        {
          id: `${genre.id}-3`,
          title: "継続的に取り組む",
          purpose: "収入を積み重ねる",
          steps: ["週に1〜2回のペースで取り組む"],
          time: "週1〜2時間",
        },
      ],
    },
    {
      phase: "Month2〜3",
      items: [
        {
          id: `${genre.id}-4`,
          title: "効率の良い進め方に絞る",
          purpose: "時間対効果を上げる",
          steps: ["条件の良い案件・タスクを優先する"],
          time: "10分",
        },
      ],
    },
  ];
}

export function getTasks(genre: Genre): TaskPhase[] {
  if (genre.tasks) return genre.tasks;
  if (genre.category === "スキル販売") return genericSkillSales(genre);
  if (genre.category === "コンテンツ") return genericContent(genre);
  return genericOther(genre);
}
