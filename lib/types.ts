export type Category = "スキル販売" | "コンテンツ" | "物販" | "その他";

export type Platform = {
  name: string;
  url: string;
};

export type TaskItem = {
  id: string;
  title: string;
  purpose: string;
  steps: string[];
  time: string;
  /** すぐに使える文章テンプレート(任意、提案文・自己紹介文など) */
  template?: string;
  /** よくある失敗・コツ(任意) */
  tip?: string;
};

export type TaskPhase = {
  phase: string;
  items: TaskItem[];
};

export type Genre = {
  id: string;
  name: string;
  category: Category;
  tags: string[];
  cost: number;
  timePerWeek: [number, number];
  monthsToIncome: [number, number];
  incomeRange: [number, number];
  platforms: Platform[];
  requiresOut?: boolean;
  roadmap: {
    week1: string;
    month1: string;
    month3: string;
  };
  tasks?: TaskPhase[];
};

export type Answers = {
  age?: string;
  area?: string;
  job?: string;
  weekdayHours?: string;
  weekendHours?: string;
  skills: string[];
  pcSkill?: string;
  goalIncome?: string;
  speed?: string;
  budget?: string;
  workStyle?: string;
};

export type ScoredGenre = Genre & {
  score: number;
  matchPct: number;
};

export type DiagnosisSummary = {
  weeklyHours: number;
  budget: number;
  goal: number;
};

export type DiagnosisResult = {
  topIds: string[];
  matchPct: Record<string, number>;
  summary: DiagnosisSummary;
  answers: Answers;
  updatedAt: number;
};

