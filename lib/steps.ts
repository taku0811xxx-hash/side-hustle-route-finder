import { SKILL_OPTIONS } from "./genres";

export type QuestionType = "single" | "multi";

export type Question = {
  field: string;
  label: string;
  type: QuestionType;
  options: string[];
};

export type Step = {
  id: string;
  label: string;
  questions: Question[];
};

export const STEPS: Step[] = [
  {
    id: "basic",
    label: "基本情報",
    questions: [
      {
        field: "age",
        label: "年齢層",
        type: "single",
        options: ["20代前半", "20代後半", "30代", "40代", "50代以上"],
      },
      {
        field: "area",
        label: "居住地域",
        type: "single",
        options: ["都市部", "地方都市", "郊外・地方"],
      },
    ],
  },
  {
    id: "work",
    label: "本業・時間",
    questions: [
      {
        field: "job",
        label: "職種",
        type: "single",
        options: [
          "事務職",
          "エンジニア・IT",
          "営業",
          "接客・サービス",
          "製造・現場系",
          "専門職(士業等)",
          "学生",
          "主婦・主夫",
          "その他",
        ],
      },
      {
        field: "weekdayHours",
        label: "平日に使える時間(1日平均)",
        type: "single",
        options: ["30分未満", "30分〜1時間", "1〜2時間", "2時間以上"],
      },
      {
        field: "weekendHours",
        label: "休日に使える時間(1日平均)",
        type: "single",
        options: ["1時間未満", "1〜3時間", "3〜5時間", "5時間以上"],
      },
    ],
  },
  {
    id: "skill",
    label: "スキル・経験",
    questions: [
      {
        field: "skills",
        label: "得意・興味のあるジャンル(複数選択可)",
        type: "multi",
        options: SKILL_OPTIONS,
      },
      {
        field: "pcSkill",
        label: "PCスキル",
        type: "single",
        options: [
          "ほぼ使わない",
          "基本操作のみ",
          "業務で日常的に使う",
          "プログラミング等高度に使う",
        ],
      },
    ],
  },
  {
    id: "goal",
    label: "志向性・制約",
    questions: [
      {
        field: "goalIncome",
        label: "月の目標金額",
        type: "single",
        options: ["〜5,000円", "〜2万円", "〜5万円", "〜10万円", "10万円以上"],
      },
      {
        field: "speed",
        label: "いつから収入が欲しいか",
        type: "single",
        options: [
          "できるだけ早く(1ヶ月以内)",
          "数ヶ月かけてもOK",
          "半年〜1年かけて育てたい",
        ],
      },
      {
        field: "budget",
        label: "初期費用としてかけられる額",
        type: "single",
        options: ["0円(無料で始めたい)", "〜1万円", "〜5万円", "5万円以上"],
      },
      {
        field: "workStyle",
        label: "作業形態の希望",
        type: "single",
        options: [
          "完全在宅・PC作業のみ",
          "在宅だが人と話すのもOK",
          "外出してもOK",
        ],
      },
    ],
  },
];
