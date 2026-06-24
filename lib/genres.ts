import { Genre } from "./types";

export const SKILL_OPTIONS = [
  "文章",
  "話す・教える",
  "デザイン・イラスト",
  "動画・写真",
  "プログラミング・IT",
  "数字・分析",
  "接客・コミュニケーション",
  "手を動かす作業",
  "語学",
  "特になし",
];

export const GENRES: Genre[] = [
  {
    id: "writing",
    name: "Webライティング",
    category: "スキル販売",
    tags: ["文章"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [1, 2],
    incomeRange: [5000, 50000],
    platforms: [{ name: "クラウドワークス", url: "https://crowdworks.jp/" }, { name: "ランサーズ", url: "https://www.lancers.jp/" }],
    roadmap: {
      week1: "クラウドワークスに登録し、得意なジャンルで3件応募する",
      month1: "初案件を完了し、実績とポートフォリオを1つ作る",
      month3: "継続クライアントを1〜2件確保し、単価交渉を始める",
    },
    tasks: [
      {
        phase: "今すぐ",
        items: [
          { id: "writing-1", title: "クラウドワークスに登録する", purpose: "副業の案件を探す土台を作る", steps: ["公式サイトにアクセスする", "メールアドレスで会員登録する", "プロフィール写真と簡単な自己紹介を入力する"], time: "15分", template: "はじめまして。○○の仕事をしており、文章を書くことが得意です。これまで△△についての記事や文章を書いた経験があります。納期を守り、丁寧なコミュニケーションを心がけています。よろしくお願いいたします。", tip: "プロフィール写真は無し・初期設定のままだと信頼度が下がりやすいので、顔写真かシンプルなアイコンを設定しておくと良いです。" },
          { id: "writing-2", title: "書けそうなジャンルを3つ書き出す", purpose: "応募する案件の方向性を決める", steps: ["本業や趣味で詳しい分野をリストアップする", "過去に書いた文章があれば見直す", "書きやすそうなジャンルを3つに絞る"], time: "10分", tip: "「好きなジャンル」より「本業や経験で人より詳しいジャンル」を選ぶ方が、初心者でも案件が取りやすいです。" },
        ],
      },
      {
        phase: "Week1",
        items: [
          { id: "writing-3", title: "ライティング案件に3件応募する", purpose: "提案する経験を積む", steps: ["「初心者歓迎」の案件を探す", "提案文のテンプレートを作る", "書けるジャンルに近い案件に3件応募する"], time: "30分", template: "初めまして。本案件に興味があり応募いたします。○○の経験があり、△△のジャンルであれば読みやすく分かりやすい文章を書くことができます。納期は厳守し、修正にも柔軟に対応いたします。よろしくお願いいたします。", tip: "テンプレートをそのまま送るより、案件名や依頼内容に少し触れる一文を加えると通過率が上がります。" },
          { id: "writing-4", title: "文字単価0.5円以上の案件を1件含めて応募する", purpose: "安すぎる案件だけに偏らないようにする", steps: ["案件の文字単価を確認する", "0.5円以上の案件を最低1件選んで応募する"], time: "10分", tip: "文字単価0.1〜0.3円台の案件ばかりだと時間をかけても収入が伸びにくいので、最初から少し高めの案件にも挑戦しておくのがおすすめです。" },
        ],
      },
      {
        phase: "Week2〜4",
        items: [
          { id: "writing-5", title: "初めての案件を完成させて提出する", purpose: "実績を1件作る", steps: ["納期を確認しスケジュールを決める", "構成案を先にクライアントへ確認する", "執筆後に誤字脱字をチェックして提出する"], time: "2〜4時間", tip: "書き始める前に見出し構成だけ送って確認をもらうと、後からの大幅な修正依頼を防げます。" },
          { id: "writing-6", title: "提出した記事をポートフォリオとして保存する", purpose: "次の応募で実績として使う", steps: ["記事のリンクまたはコピーを保存する", "簡単な実績シートを作る"], time: "15分" },
        ],
      },
      {
        phase: "Month2〜3",
        items: [
          { id: "writing-7", title: "同じクライアントに継続依頼を相談する", purpose: "継続案件・単価交渉につなげる", steps: ["納品時に継続対応できる旨を一言添える", "良い評価をもらえたら単価交渉を検討する"], time: "10分", template: "ご納品いたしました。お気づきの点がございましたらご指摘ください。今後も継続して対応させていただければ幸いです。よろしくお願いいたします。" },
          { id: "writing-8", title: "文字単価1円以上の案件にも応募する", purpose: "単価を段階的に上げる", steps: ["実績を踏まえて単価の高い案件を探す", "1件応募する"], time: "15分", tip: "実績数が増えたら、提案文に「これまで○件納品し評価△△をいただいています」と書くと信頼性が伝わりやすいです。" },
        ],
      },
    ],
  },
  {
    id: "video_edit",
    name: "動画編集",
    category: "スキル販売",
    tags: ["動画・写真"],
    cost: 20000,
    timePerWeek: [5, 15],
    monthsToIncome: [1, 3],
    incomeRange: [10000, 100000],
    platforms: [{ name: "ココナラ", url: "https://coconala.com/" }, { name: "クラウドワークス", url: "https://crowdworks.jp/" }],
    roadmap: {
      week1: "無料編集ソフト(CapCut等)で簡単な編集を1本仕上げる",
      month1: "ココナラに出品し、初案件を受注する",
      month3: "得意ジャンル(Vlog・広告等)を決めて単価を上げる",
    },
    tasks: [
      {
        phase: "今すぐ",
        items: [
          { id: "video-1", title: "無料編集ソフトをインストールする", purpose: "無料で編集を始められる環境を整える", steps: ["CapCut等の公式サイトからダウンロードする", "基本操作(カット・テロップ・BGM)を試す"], time: "20分", tip: "最初から有料ソフトを買う必要はありません。CapCutやDaVinci Resolveの無料版で十分な案件がほとんどです。" },
          { id: "video-2", title: "練習用の動画を1本編集する", purpose: "操作に慣れる", steps: ["手元のスマホ動画を1本選ぶ", "カット・テロップ・BGMを入れて1分程度に編集する"], time: "1時間" },
        ],
      },
      {
        phase: "Week1",
        items: [
          { id: "video-3", title: "ココナラに出品ページを作る", purpose: "受注の入口を作る", steps: ["ココナラに登録する", "練習動画をサンプルとして掲載する", "価格を低めに設定する"], time: "30分", template: "動画編集を承ります。カット編集・テロップ挿入・BGM挿入に対応しています。納期○日、修正○回まで対応可能です。まずはお気軽にご相談ください。", tip: "サムネイル画像が暗い・分かりにくいと閲覧されにくいので、明るくシンプルな画像を用意すると良いです。" },
          { id: "video-4", title: "クラウドワークスで初心者向け編集案件を探す", purpose: "応募先の選択肢を増やす", steps: ["「動画編集 初心者」で案件を検索する", "気になる案件を3件ブックマークする"], time: "20分" },
        ],
      },
      {
        phase: "Week2〜4",
        items: [
          { id: "video-5", title: "初めての案件を受注し編集を完成させる", purpose: "実績を1件作る", steps: ["依頼内容(尺・テイスト・テロップ有無)を確認する", "編集して納品する", "修正依頼に対応する"], time: "3〜5時間", tip: "「修正○回まで無料」と先に伝えておくと、無限に修正を求められるトラブルを防げます。" },
          { id: "video-6", title: "納品物をポートフォリオに追加する", purpose: "次の案件獲得につなげる", steps: ["納品した動画(許可が取れる範囲で)を保存する", "ココナラのサンプルに追加する"], time: "15分" },
        ],
      },
      {
        phase: "Month2〜3",
        items: [
          { id: "video-7", title: "得意ジャンルを1つ決める", purpose: "専門性を出して単価を上げる", steps: ["Vlog・広告・会議録画など得意な分野を振り返る", "1つに絞ってプロフィールに明記する"], time: "10分" },
          { id: "video-8", title: "価格を見直す", purpose: "適正な単価で受注する", steps: ["これまでの作業時間と報酬を比較する", "価格を調整する"], time: "10分" },
        ],
      },
    ],
  },
  {
    id: "data_entry",
    name: "データ入力・事務系",
    category: "スキル販売",
    tags: ["特になし"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [0, 1],
    incomeRange: [3000, 30000],
    platforms: [{ name: "クラウドワークス", url: "https://crowdworks.jp/" }, { name: "シュフティ", url: "https://app.shufti.jp/" }],
    roadmap: {
      week1: "シュフティ・クラウドワークスに登録しプロフィールを整える",
      month1: "簡単な単発タスクを5件以上完了する",
      month3: "継続案件に応募し、安定した受注を作る",
    },
    tasks: [
      {
        phase: "今すぐ",
        items: [
          { id: "data-1", title: "シュフティ・クラウドワークスに登録する", purpose: "案件を探す土台を作る", steps: ["公式サイトで会員登録する", "プロフィールに「正確に作業できる」点を記載する"], time: "15分", tip: "「未経験ですが丁寧に確認しながら作業します」のような一文があると、初心者でも採用されやすくなります。" },
          { id: "data-2", title: "タイピング練習を行う", purpose: "作業スピード・正確性を確認する", steps: ["無料のタイピング練習サイトで5分測定する", "結果をプロフィールの参考にする"], time: "10分" },
        ],
      },
      {
        phase: "Week1",
        items: [
          { id: "data-3", title: "単発タスクに5件応募・実施する", purpose: "評価・実績を積む", steps: ["データ入力・アンケート系のタスクを探す", "5件に取り組み完了させる"], time: "1〜2時間" },
        ],
      },
      {
        phase: "Week2〜4",
        items: [
          { id: "data-4", title: "継続依頼が出ている案件に応募する", purpose: "安定した受注につなげる", steps: ["「継続」「長期」と書かれた案件を探す", "1〜2件応募する"], time: "20分", tip: "単発タスクだけだと収入が安定しにくいので、早めに継続案件への切り替えを意識すると良いです。" },
          { id: "data-5", title: "作業効率化メモを作る", purpose: "作業スピードを上げる", steps: ["よく使う入力パターンをまとめる", "ショートカットキーを覚える"], time: "15分" },
        ],
      },
      {
        phase: "Month2〜3",
        items: [
          { id: "data-6", title: "評価の高いクライアントの案件を優先する", purpose: "安心して継続できる関係を作る", steps: ["過去のクライアント評価を確認する", "条件の良い案件を優先的に選ぶ"], time: "10分" },
          { id: "data-7", title: "対応できる作業の幅を広げる", purpose: "受注できる案件の種類を増やす", steps: ["文字起こし・リスト作成など近い分野を調べる", "1つ新しいスキルを試してみる"], time: "30分" },
        ],
      },
    ],
  },
  {
    id: "online_assistant",
    name: "オンライン秘書・アシスタント",
    category: "スキル販売",
    tags: ["特になし", "接客・コミュニケーション"],
    cost: 0,
    timePerWeek: [5, 15],
    monthsToIncome: [1, 2],
    incomeRange: [10000, 100000],
    platforms: [{ name: "クラウドワークス", url: "https://crowdworks.jp/" }],
    roadmap: {
      week1: "対応できる業務(メール対応・スケジュール管理等)を整理する",
      month1: "小規模な案件を1件受託する",
      month3: "複数クライアントと契約し稼働時間を安定させる",
    },
  },
  {
    id: "programming_light",
    name: "プログラミング(軽作業・修正)",
    category: "スキル販売",
    tags: ["プログラミング・IT"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [1, 3],
    incomeRange: [10000, 150000],
    platforms: [{ name: "クラウドワークス", url: "https://crowdworks.jp/" }, { name: "ランサーズ", url: "https://www.lancers.jp/" }],
    roadmap: {
      week1: "得意な言語・技術をプロフィールに明記する",
      month1: "小規模な修正・実装案件を1件受注する",
      month3: "得意分野を絞り、リピート案件を増やす",
    },
  },
  {
    id: "web_design",
    name: "Webデザイン・LP制作",
    category: "スキル販売",
    tags: ["デザイン・イラスト", "プログラミング・IT"],
    cost: 10000,
    timePerWeek: [5, 15],
    monthsToIncome: [2, 3],
    incomeRange: [10000, 150000],
    platforms: [{ name: "ココナラ", url: "https://coconala.com/" }, { name: "クラウドワークス", url: "https://crowdworks.jp/" }],
    roadmap: {
      week1: "ポートフォリオ用に1〜2点デザインを作成する",
      month1: "ココナラに出品し、初依頼を受ける",
      month3: "得意なテイストを定め、単価アップを図る",
    },
  },
  {
    id: "illustration",
    name: "イラスト・デザイン制作",
    category: "スキル販売",
    tags: ["デザイン・イラスト"],
    cost: 10000,
    timePerWeek: [3, 10],
    monthsToIncome: [1, 3],
    incomeRange: [3000, 50000],
    platforms: [{ name: "ココナラ", url: "https://coconala.com/" }, { name: "SKIMA", url: "https://skima.jp/" }],
    roadmap: {
      week1: "これまでの作品を5点ほどまとめる",
      month1: "ココナラ・SKIMAに出品し価格を設定する",
      month3: "リピーター向けの割引や定額プランを用意する",
    },
    tasks: [
      {
        phase: "今すぐ",
        items: [
          { id: "illust-1", title: "これまでの作品を5点集める", purpose: "ポートフォリオの土台を作る", steps: ["過去に描いた作品を集める", "デジタル化(撮影・スキャン)する"], time: "30分" },
        ],
      },
      {
        phase: "Week1",
        items: [
          { id: "illust-2", title: "ココナラ・SKIMAに登録し作品を掲載する", purpose: "受注の入口を作る", steps: ["登録する", "作品をアップロードする", "価格を低めに設定する"], time: "30分", template: "イラストを承ります。アイコン・SNS用イラスト・挿絵などに対応しています。修正○回まで対応可能です。お気軽にご相談ください。", tip: "最初は低価格に設定し、レビューを集めることを優先すると、その後の受注が安定しやすくなります。" },
        ],
      },
      {
        phase: "Week2〜4",
        items: [
          { id: "illust-3", title: "SNSで作品を発信する", purpose: "ココナラへの流入を増やす", steps: ["SNSに作品を投稿する", "ココナラのリンクをプロフィールに貼る"], time: "20分" },
          { id: "illust-4", title: "初めての依頼を受けて完成・納品する", purpose: "実績を1件作る", steps: ["依頼内容(用途・テイスト等)を確認する", "制作し納品する"], time: "2〜4時間" },
        ],
      },
      {
        phase: "Month2〜3",
        items: [
          { id: "illust-5", title: "リピーター向けの割引・定額プランを作る", purpose: "継続受注を増やす", steps: ["まとめ依頼用の割引価格を設定する"], time: "10分" },
          { id: "illust-6", title: "得意なテイスト・ジャンルを絞り単価を見直す", purpose: "専門性を出して単価を上げる", steps: ["反応の良かった作品を振り返る", "価格を調整する"], time: "15分" },
        ],
      },
    ],
  },
  {
    id: "online_teaching",
    name: "オンライン講師・コーチング",
    category: "スキル販売",
    tags: ["話す・教える"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [1, 3],
    incomeRange: [5000, 100000],
    platforms: [{ name: "ストアカ", url: "https://www.street-academy.com/" }, { name: "ココナラ", url: "https://coconala.com/" }],
    roadmap: {
      week1: "教えられるテーマを1つに絞り講座案を作る",
      month1: "ストアカで初回講座を開催する",
      month3: "参加者の声を反映し講座内容を改善・展開する",
    },
  },
  {
    id: "photo_sales",
    name: "写真販売",
    category: "コンテンツ",
    tags: ["動画・写真"],
    cost: 0,
    timePerWeek: [2, 5],
    monthsToIncome: [3, 6],
    incomeRange: [1000, 20000],
    platforms: [{ name: "PIXTA", url: "https://www.pixta.jp/" }, { name: "Adobe Stock", url: "https://stock.adobe.com/jp/contributor" }],
    roadmap: {
      week1: "スマホ・カメラで撮影テーマを決めて10枚撮る",
      month1: "PIXTA等に登録し撮影した写真を投稿する",
      month3: "売れやすいテーマを分析し、継続的に投稿する",
    },
  },
  {
    id: "blog_note",
    name: "note・ブログ執筆",
    category: "コンテンツ",
    tags: ["文章"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [3, 6],
    incomeRange: [1000, 50000],
    platforms: [{ name: "note", url: "https://note.com/" }, { name: "はてなブログ", url: "https://hatenablog.com/" }],
    roadmap: {
      week1: "発信したいテーマを決め、記事を1本書く",
      month1: "週1〜2本のペースで継続投稿する",
      month3: "有料記事やマガジンなど収益化の仕組みを試す",
    },
  },
  {
    id: "youtube",
    name: "YouTube・動画配信",
    category: "コンテンツ",
    tags: ["動画・写真", "話す・教える"],
    cost: 30000,
    timePerWeek: [5, 15],
    monthsToIncome: [6, 12],
    incomeRange: [0, 100000],
    platforms: [{ name: "YouTube", url: "https://www.youtube.com/" }],
    roadmap: {
      week1: "チャンネルのテーマとターゲットを決める",
      month1: "動画を3〜5本投稿する",
      month3: "視聴データを分析し、伸びる企画を見つける",
    },
  },
  {
    id: "kindle",
    name: "電子書籍出版(Kindle)",
    category: "コンテンツ",
    tags: ["文章"],
    cost: 0,
    timePerWeek: [5, 15],
    monthsToIncome: [2, 4],
    incomeRange: [1000, 50000],
    platforms: [{ name: "Kindleダイレクト・パブリッシング", url: "https://kdp.amazon.co.jp/" }],
    roadmap: {
      week1: "本のテーマと構成案を決める",
      month1: "原稿を書き上げ表紙を準備する",
      month3: "出版後レビューを集めながら次作を企画する",
    },
  },
  {
    id: "handmade",
    name: "オンラインショップ(ハンドメイド)",
    category: "物販",
    tags: ["手を動かす作業"],
    cost: 50000,
    timePerWeek: [5, 15],
    monthsToIncome: [1, 3],
    incomeRange: [5000, 50000],
    platforms: [{ name: "minne", url: "https://minne.com/" }, { name: "Creema", url: "https://www.creema.jp/" }],
    roadmap: {
      week1: "作りたい商品のサンプルを1〜2点作る",
      month1: "minne・Creemaに出品し販売を開始する",
      month3: "人気商品を分析し品揃えを増やす",
    },
    tasks: [
      {
        phase: "今すぐ",
        items: [
          { id: "handmade-1", title: "作りたい商品を1〜2点決める", purpose: "制作の方向性を決める", steps: ["作れるもの・好きなものをリストアップする", "1〜2点に絞る"], time: "15分" },
          { id: "handmade-2", title: "材料を揃える", purpose: "制作の準備をする", steps: ["必要な材料をリストアップする", "予算内で購入する"], time: "30分" },
        ],
      },
      {
        phase: "Week1",
        items: [
          { id: "handmade-3", title: "サンプル商品を1〜2点作る", purpose: "出品用の写真・説明文を準備する", steps: ["実際に商品を作る", "完成品を撮影する"], time: "2〜4時間" },
        ],
      },
      {
        phase: "Week2〜4",
        items: [
          { id: "handmade-4", title: "minne・Creemaに登録し出品する", purpose: "販売を開始する", steps: ["登録する", "商品写真と説明文を準備する", "材料費+作業時間を考慮して価格を設定する", "出品する"], time: "1時間", tip: "材料費だけで価格を決めると作業時間分が無料になってしまうので、時給換算した分も価格に含めるようにしましょう。" },
        ],
      },
      {
        phase: "Month2〜3",
        items: [
          { id: "handmade-5", title: "売れた商品の傾向を見て品揃えを増やす", purpose: "売上を伸ばす", steps: ["閲覧数・購入数を確認する", "人気の傾向に近い商品を追加で作る"], time: "30分" },
          { id: "handmade-6", title: "写真・説明文を改善する", purpose: "見られやすいページにする", steps: ["他の人気ショップの写真・説明を参考にする", "自分のページを見直す"], time: "30分" },
        ],
      },
    ],
  },
  {
    id: "resale",
    name: "せどり・物販(中古品)",
    category: "物販",
    tags: ["数字・分析"],
    cost: 50000,
    timePerWeek: [5, 15],
    monthsToIncome: [1, 2],
    incomeRange: [10000, 100000],
    platforms: [{ name: "メルカリ", url: "https://jp.mercari.com/" }, { name: "Amazon", url: "https://sell.amazon.co.jp/" }],
    roadmap: {
      week1: "近隣の店舗やフリマで仕入れ候補を調査する",
      month1: "5〜10点を仕入れて販売してみる",
      month3: "利益の出やすい商品ジャンルに絞って回転率を上げる",
    },
    tasks: [
      {
        phase: "今すぐ",
        items: [
          { id: "resale-1", title: "メルカリ・Amazonのアカウントを作る", purpose: "出品・販売の環境を整える", steps: ["メルカリに登録する", "出品・購入の基本操作を確認する"], time: "15分" },
          { id: "resale-2", title: "仕入れ予算を決める", purpose: "無理のない範囲で始める", steps: ["最初の仕入れ予算(1〜2万円程度)を決める"], time: "5分" },
        ],
      },
      {
        phase: "Week1",
        items: [
          { id: "resale-3", title: "仕入れ候補を5点リサーチする", purpose: "利益が出そうな商品を見つける", steps: ["メルカリで売れている価格帯を確認する", "仕入れ価格との差額(利益)を計算する", "候補を5点メモする"], time: "1時間" },
        ],
      },
      {
        phase: "Week2〜4",
        items: [
          { id: "resale-4", title: "候補から3〜5点を仕入れて出品する", purpose: "実際に売ってみる", steps: ["商品の状態を確認・撮影する", "相場を見て価格を設定する", "出品する"], time: "1〜2時間", template: "【商品名】\n【状態】中古・目立った傷や汚れなし\n【商品説明】○○のため出品します。動作確認済みです。喫煙者・ペットはおりません。", tip: "商品説明に状態を具体的に書いておくと、購入後のトラブル(クレーム・返品)を減らせます。" },
          { id: "resale-5", title: "売れた商品を発送する", purpose: "取引を完了させる", steps: ["梱包する", "発送し、発送通知を送る"], time: "30分" },
        ],
      },
      {
        phase: "Month2〜3",
        items: [
          { id: "resale-6", title: "利益が出やすかったジャンルに絞る", purpose: "回転率を上げる", steps: ["売れた商品の利益率を振り返る", "次回の仕入れジャンルを絞る"], time: "15分" },
          { id: "resale-7", title: "仕入れ・販売・利益を記録する", purpose: "確定申告に向けた記録づけ", steps: ["簡単な表に仕入れ値・売値・利益を記録する"], time: "10分", tip: "せどりは利益が出た場合、確定申告が必要になることがあります。早い段階から記録をつけておくと後で困りません。" },
        ],
      },
    ],
  },
  {
    id: "used_items",
    name: "不要品販売",
    category: "物販",
    tags: ["特になし"],
    cost: 0,
    timePerWeek: [1, 3],
    monthsToIncome: [0, 1],
    incomeRange: [1000, 10000],
    platforms: [{ name: "メルカリ", url: "https://jp.mercari.com/" }, { name: "ラクマ", url: "https://fril.jp/" }],
    roadmap: {
      week1: "家にある不要品を5点出品する",
      month1: "季節品など売れやすいタイミングを見て出品を続ける",
      month3: "写真・説明文の型を整えて売却スピードを上げる",
    },
    tasks: [
      {
        phase: "今すぐ",
        items: [
          { id: "used-1", title: "メルカリ・ラクマに登録する", purpose: "出品の準備をする", steps: ["公式アプリをインストールし登録する"], time: "10分" },
        ],
      },
      {
        phase: "Week1",
        items: [
          { id: "used-2", title: "家にある不要品を5点出品する", purpose: "まず出品の経験を積む", steps: ["商品を撮影する", "サイズ・状態を記載する", "相場を見て価格を決めて出品する"], time: "1時間", tip: "写真は明るい場所で、複数アングルから撮ると売れるスピードが上がります。" },
        ],
      },
      {
        phase: "Week2〜4",
        items: [
          { id: "used-3", title: "売れた商品を発送する", purpose: "取引を完了させる", steps: ["梱包する", "発送し発送通知を送る"], time: "20分" },
          { id: "used-4", title: "季節品など売れやすいものを追加で出品する", purpose: "出品数を増やす", steps: ["シーズンに合うものを探す", "出品する"], time: "30分" },
        ],
      },
      {
        phase: "Month2〜3",
        items: [
          { id: "used-5", title: "出品の型(写真・説明文)を作る", purpose: "出品作業を効率化する", steps: ["よく使う説明文のテンプレートを作る"], time: "15分" },
          { id: "used-6", title: "不要品を見直す習慣を作る", purpose: "継続的に出品できるようにする", steps: ["月1回、家の中の不要品をチェックする日を決める"], time: "5分" },
        ],
      },
    ],
  },
  {
    id: "survey_points",
    name: "アンケート・ポイントサイト",
    category: "その他",
    tags: ["特になし"],
    cost: 0,
    timePerWeek: [1, 5],
    monthsToIncome: [0, 0],
    incomeRange: [500, 5000],
    platforms: [{ name: "マクロミル", url: "https://www.macromill.com/" }, { name: "モッピー", url: "https://pc.moppy.jp/" }],
    roadmap: {
      week1: "主要ポイントサイトに登録する",
      month1: "スキマ時間にアンケートへ継続回答する",
      month3: "ポイントの使い道・交換レートを最適化する",
    },
  },
  {
    id: "spot_work",
    name: "単発・スポットワーク",
    category: "その他",
    tags: ["接客・コミュニケーション"],
    cost: 0,
    timePerWeek: [3, 15],
    monthsToIncome: [0, 0],
    incomeRange: [5000, 50000],
    platforms: [{ name: "タイミー", url: "https://timee.co.jp/" }],
    requiresOut: true,
    roadmap: {
      week1: "タイミー等に登録し近隣の求人を確認する",
      month1: "週1〜2回のペースで実際に勤務してみる",
      month3: "評価の高い職場を優先的に選び、継続的に働く",
    },
  },
  {
    id: "sns_management",
    name: "SNS運用代行",
    category: "スキル販売",
    tags: ["文章", "デザイン・イラスト"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [1, 3],
    incomeRange: [5000, 50000],
    platforms: [{ name: "クラウドワークス", url: "https://crowdworks.jp/" }, { name: "ココナラ", url: "https://coconala.com/" }],
    roadmap: {
      week1: "自分のSNSで運用ノウハウを試し実績を作る",
      month1: "クラウドワークスで運用代行案件に応募する",
      month3: "成果(フォロワー増加等)を提示し契約を継続・拡大する",
    },
    tasks: [
      {
        phase: "今すぐ",
        items: [
          { id: "sns-1", title: "自分のSNSアカウントで投稿を始める", purpose: "運用ノウハウを実践で身につける", steps: ["練習用または既存のアカウントを用意する", "投稿テーマを1つ決める"], time: "15分" },
          { id: "sns-2", title: "投稿頻度を決める", purpose: "継続できる運用ペースを作る", steps: ["週に何回投稿するかを決める", "投稿する曜日・時間を決める"], time: "5分", tip: "最初から毎日投稿を目指すと挫折しやすいので、週2〜3回など続けられるペースから始めるのがおすすめです。" },
        ],
      },
      {
        phase: "Week1",
        items: [
          { id: "sns-3", title: "2週間分の投稿を作成・予約する", purpose: "継続投稿の型を作る", steps: ["投稿内容を2週間分書き出す", "画像・テキストを準備する", "予約投稿を設定する"], time: "1〜2時間" },
          { id: "sns-4", title: "反応の記録を始める", purpose: "成果を後で示せるようにする", steps: ["フォロワー数・いいね数を記録するシートを作る"], time: "10分" },
        ],
      },
      {
        phase: "Week2〜4",
        items: [
          { id: "sns-5", title: "SNS運用代行案件に3件応募する", purpose: "案件を受注する", steps: ["クラウドワークスでSNS運用代行案件を探す", "自分の運用実績(フォロワー増加率等)を提案文に書く", "3件応募する"], time: "30分", template: "初めまして。SNS運用代行に興味があり応募いたします。自身のアカウントで○週間運用し、フォロワーを△△人増やした実績があります。投稿企画から分析まで対応可能です。よろしくお願いいたします。" },
        ],
      },
      {
        phase: "Month2〜3",
        items: [
          { id: "sns-6", title: "受注した案件で成果を報告する", purpose: "信頼関係と継続契約につなげる", steps: ["フォロワー増加・エンゲージメントの変化をまとめる", "クライアントに報告する"], time: "15分" },
          { id: "sns-7", title: "契約継続・単価交渉を行う", purpose: "収入を安定・拡大させる", steps: ["成果をもとに継続を提案する", "単価について相談する"], time: "10分" },
        ],
      },
    ],
  },
  {
    id: "site_maintenance",
    name: "Webサイトの軽微な運用保守",
    category: "スキル販売",
    tags: ["プログラミング・IT"],
    cost: 0,
    timePerWeek: [2, 8],
    monthsToIncome: [1, 2],
    incomeRange: [5000, 50000],
    platforms: [{ name: "クラウドワークス", url: "https://crowdworks.jp/" }],
    roadmap: {
      week1: "対応できる作業範囲(更新・修正等)を明確にする",
      month1: "小規模な保守案件を1件受注する",
      month3: "複数サイトの月額保守契約を獲得する",
    },
  },
  {
    id: "translation",
    name: "翻訳・通訳(オンライン)",
    category: "スキル販売",
    tags: ["語学"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [1, 2],
    incomeRange: [5000, 50000],
    platforms: [{ name: "クラウドワークス", url: "https://crowdworks.jp/" }, { name: "Conyac", url: "https://conyac.cc/ja" }],
    roadmap: {
      week1: "得意な言語ペアと分野を明確にしてプロフィールを作る",
      month1: "短文・小規模案件で実績を積む",
      month3: "専門分野(技術・医療等)に特化し単価を上げる",
    },
  },
  {
    id: "mystery_shopper",
    name: "覆面調査・ミステリーショッパー",
    category: "その他",
    tags: ["接客・コミュニケーション"],
    cost: 0,
    timePerWeek: [1, 5],
    monthsToIncome: [0, 1],
    incomeRange: [1000, 15000],
    platforms: [
      { name: "ファンくる", url: "https://www.fancrew.jp/" },
      { name: "ミステリーショッピングリサーチ", url: "https://www.ms-research.jp/" },
    ],
    roadmap: {
      week1: "ファンくる等に登録し近隣の調査案件を確認する",
      month1: "1〜2件の調査(飲食店等)に参加してレポートを提出する",
      month3: "評価の高い調査員になり優先的に案件に応募できるようにする",
    },
  },
  {
    id: "line_stickers",
    name: "LINEスタンプ・デジタル素材販売",
    category: "コンテンツ",
    tags: ["デザイン・イラスト"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [2, 4],
    incomeRange: [1000, 30000],
    platforms: [
      { name: "LINE Creators Market", url: "https://creator.line.me/" },
      { name: "BOOTH", url: "https://booth.pm/" },
    ],
    roadmap: {
      week1: "LINEスタンプのテーマとキャラクターを決める",
      month1: "スタンプ40種類を作成し申請する",
      month3: "売れ行きを見て新しいスタンプセットを企画する",
    },
    tasks: [
      {
        phase: "今すぐ",
        items: [
          { id: "ls-1", title: "LINEスタンプのテーマ・キャラクターを考える", purpose: "差別化できるアイデアを固める", steps: ["人気スタンプのトレンドを調べる", "自分が表現しやすいキャラクター・ネタを書き出す", "1つのテーマに絞る"], time: "30分" },
          { id: "ls-2", title: "LINE Creators Marketに登録する", purpose: "販売の準備をする", steps: ["LINE Creators Marketに登録する", "ガイドラインを確認する"], time: "15分" },
        ],
      },
      {
        phase: "Week1",
        items: [
          { id: "ls-3", title: "スタンプ画像を8種類作成する", purpose: "申請に必要な最低数を確保する", steps: ["イラストソフトでスタンプを作成する", "規定サイズに書き出す"], time: "3〜5時間" },
        ],
      },
      {
        phase: "Week2〜4",
        items: [
          { id: "ls-4", title: "残りのスタンプを作成し40種類揃えて申請する", purpose: "1セット分を完成させ販売を開始する", steps: ["残りのスタンプを作成する", "メイン画像・トークルームタブ画像を作る", "申請して審査を待つ"], time: "5〜10時間" },
        ],
      },
      {
        phase: "Month2〜3",
        items: [
          { id: "ls-5", title: "売れ行きを確認し次のセットを企画する", purpose: "継続的な収益化につなげる", steps: ["販売数・売上を確認する", "人気のあったキャラクター・ネタを活かして次のセットを企画する"], time: "30分" },
        ],
      },
    ],
  },
  {
    id: "voice_podcast",
    name: "音声配信・ポッドキャスト",
    category: "コンテンツ",
    tags: ["話す・教える"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [4, 8],
    incomeRange: [0, 30000],
    platforms: [
      { name: "stand.fm", url: "https://stand.fm/" },
      { name: "Spotify for Podcasters", url: "https://podcasters.spotify.com/" },
    ],
    roadmap: {
      week1: "配信テーマとターゲットリスナーを決める",
      month1: "週1回のペースで配信を始める",
      month3: "リスナーの反応を見てテーマや形式を調整する",
    },
  },
  {
    id: "home_tutor",
    name: "オンライン家庭教師",
    category: "スキル販売",
    tags: ["話す・教える"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [1, 2],
    incomeRange: [10000, 80000],
    platforms: [
      { name: "マナリンク", url: "https://manalink.jp/" },
      { name: "クラウドワークス", url: "https://crowdworks.jp/" },
    ],
    roadmap: {
      week1: "教えられる科目・対象学年を整理する",
      month1: "プラットフォームに登録し体験授業を実施する",
      month3: "継続生徒を確保し時間割を安定させる",
    },
    tasks: [
      {
        phase: "今すぐ",
        items: [
          { id: "ht-1", title: "教えられる科目・対象学年を整理する", purpose: "提案の方向性を決める", steps: ["これまでの学習経験・得意科目を書き出す", "対象とする学年・レベルを決める"], time: "15分" },
        ],
      },
      {
        phase: "Week1",
        items: [
          { id: "ht-2", title: "オンライン家庭教師プラットフォームに登録する", purpose: "生徒とのマッチングの場を作る", steps: ["マナリンク等に登録する", "プロフィール・指導方針を入力する"], time: "30分" },
        ],
      },
      {
        phase: "Week2〜4",
        items: [
          { id: "ht-3", title: "体験授業を実施する", purpose: "初めての指導実績を作る", steps: ["オンライン通話の準備(カメラ・マイク等)をする", "体験授業を行いフィードバックをもらう"], time: "1時間" },
        ],
      },
      {
        phase: "Month2〜3",
        items: [
          { id: "ht-4", title: "継続生徒を確保し時間割を組む", purpose: "安定した収入につなげる", steps: ["体験授業から継続を提案する", "曜日・時間を固定して時間割を作る"], time: "15分" },
        ],
      },
    ],
  },
  {
    id: "research_survey",
    name: "リサーチ・市場調査モニター",
    category: "その他",
    tags: ["数字・分析"],
    cost: 0,
    timePerWeek: [1, 5],
    monthsToIncome: [0, 0],
    incomeRange: [500, 8000],
    platforms: [
      { name: "Rakuten Insight", url: "https://insight.rakuten.co.jp/" },
      { name: "マクロミル", url: "https://www.macromill.com/" },
    ],
    roadmap: {
      week1: "リサーチモニターサイトに登録する",
      month1: "アンケート・座談会等に継続して参加する",
      month3: "高単価の座談会・グループインタビューにも応募する",
    },
  },
  {
    id: "resale_agent",
    name: "フリマ出品代行",
    category: "物販",
    tags: ["特になし", "接客・コミュニケーション"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [1, 2],
    incomeRange: [5000, 40000],
    platforms: [
      { name: "メルカリ", url: "https://jp.mercari.com/" },
      { name: "ココナラ", url: "https://coconala.com/" },
    ],
    roadmap: {
      week1: "出品代行サービスの内容・料金プランを決める",
      month1: "ココナラに出品代行サービスを掲載し初依頼を受ける",
      month3: "リピーターを増やし対応件数を増やす",
    },
  },
  {
    id: "voice_actor",
    name: "音声・ナレーション収録",
    category: "スキル販売",
    tags: ["話す・教える"],
    cost: 0,
    timePerWeek: [2, 8],
    monthsToIncome: [1, 3],
    incomeRange: [3000, 50000],
    platforms: [
      { name: "ココナラ", url: "https://coconala.com/" },
      { name: "クラウドワークス", url: "https://crowdworks.jp/" },
    ],
    roadmap: {
      week1: "サンプル音声を2〜3本録音する",
      month1: "ココナラに出品し初依頼を受ける",
      month3: "得意なジャンル(企業VP・読み聞かせ等)を絞る",
    },
  },
  {
    id: "proofreading",
    name: "校正・文字起こし",
    category: "スキル販売",
    tags: ["文章"],
    cost: 0,
    timePerWeek: [3, 10],
    monthsToIncome: [1, 2],
    incomeRange: [3000, 40000],
    platforms: [
      { name: "クラウドワークス", url: "https://crowdworks.jp/" },
      { name: "ランサーズ", url: "https://www.lancers.jp/" },
    ],
    roadmap: {
      week1: "校正・文字起こしのルール(表記ガイド等)を確認する",
      month1: "クラウドワークスで案件に3件応募する",
      month3: "得意分野(医療・法律等)を絞り単価を上げる",
    },
  },
];

export function getGenreById(id: string): Genre | undefined {
  return GENRES.find((g) => g.id === id);
}
