import { GENRES } from "./genres";
import { Answers, DiagnosisResult, Genre, ScoredGenre } from "./types";

const WEEKDAY_HOURS: Record<string, number> = {
  "30分未満": 0.25,
  "30分〜1時間": 0.75,
  "1〜2時間": 1.5,
  "2時間以上": 2.5,
};

const WEEKEND_HOURS: Record<string, number> = {
  "1時間未満": 0.5,
  "1〜3時間": 2,
  "3〜5時間": 4,
  "5時間以上": 6,
};

const BUDGET_VALUES: Record<string, number> = {
  "0円(無料で始めたい)": 0,
  "〜1万円": 10000,
  "〜5万円": 50000,
  "5万円以上": 100000,
};

const GOAL_VALUES: Record<string, number> = {
  "〜5,000円": 5000,
  "〜2万円": 20000,
  "〜5万円": 50000,
  "〜10万円": 100000,
  "10万円以上": 150000,
};

function passesHardFilter(g: Genre, weeklyHours: number, budget: number, workStyle?: string) {
  if (g.cost > budget) return false;
  if (g.requiresOut && workStyle !== "外出してもOK") return false;
  if (weeklyHours < g.timePerWeek[0] * 0.5) return false;
  return true;
}

function calcScore(g: Genre, opts: { skills: string[]; speed?: string; goal: number; weeklyHours: number }) {
  let s = 0;
  const overlap = g.tags.filter((t) => opts.skills.includes(t)).length;
  s += overlap * 3;
  if (g.tags.includes("特になし")) s += 1;

  if (opts.speed === "できるだけ早く(1ヶ月以内)" && g.monthsToIncome[0] <= 1) s += 2;
  else if (opts.speed === "数ヶ月かけてもOK" && g.monthsToIncome[0] <= 3) s += 1;
  else if (opts.speed === "半年〜1年かけて育てたい") s += 1;

  if (g.incomeRange[1] >= opts.goal) s += 2;
  else if (g.incomeRange[1] >= opts.goal * 0.5) s += 1;

  if (opts.weeklyHours >= g.timePerWeek[1]) s += 1;

  return s;
}

export function scoreGenres(answers: Answers): {
  top: ScoredGenre[];
  summary: DiagnosisResult["summary"];
} {
  const weekdayH = WEEKDAY_HOURS[answers.weekdayHours ?? ""] ?? 1;
  const weekendH = WEEKEND_HOURS[answers.weekendHours ?? ""] ?? 1;
  const weeklyHours = weekdayH * 5 + weekendH * 2;
  const budget = BUDGET_VALUES[answers.budget ?? ""] ?? 0;
  const goal = GOAL_VALUES[answers.goalIncome ?? ""] ?? 5000;
  const speed = answers.speed;
  const workStyle = answers.workStyle;
  const skills = answers.skills || [];

  let candidates = GENRES.filter((g) => passesHardFilter(g, weeklyHours, budget, workStyle));
  if (candidates.length < 3) {
    candidates = GENRES.filter((g) => weeklyHours >= g.timePerWeek[0] * 0.3);
  }
  if (candidates.length < 3) candidates = GENRES;

  const scored = candidates.map((g) => ({
    ...g,
    score: calcScore(g, { skills, speed, goal, weeklyHours }),
  }));
  scored.sort((a, b) => b.score - a.score);

  const top: ScoredGenre[] = scored.slice(0, 3).map((g) => ({
    ...g,
    matchPct: Math.min(98, Math.max(35, Math.round((g.score / 12) * 100))),
  }));

  return {
    top,
    summary: { weeklyHours, budget, goal },
  };
}
