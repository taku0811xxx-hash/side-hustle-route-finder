import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";
import { Answers, DiagnosisResult, ScoredGenre } from "./types";
import { scoreGenres } from "./scoring";

/**
 * 診断結果をFirestoreに保存する。
 * users/{uid} ドキュメントに、回答内容と上位ジャンルのID・マッチ度・サマリーを保存する。
 * (ジャンルの詳細データはlib/genres.tsから取得するため、ここではIDのみ保存)
 */
export async function saveDiagnosis(uid: string, answers: Answers, top: ScoredGenre[], summary: DiagnosisResult["summary"]) {
  const matchPct: Record<string, number> = {};
  top.forEach((g) => {
    matchPct[g.id] = g.matchPct;
  });

  await setDoc(doc(db, "users", uid), {
    answers,
    topIds: top.map((g) => g.id),
    matchPct,
    summary,
    updatedAt: serverTimestamp(),
  });
}

/**
 * 保存済みの診断結果を取得する。無ければnullを返す。
 */
export async function loadDiagnosis(uid: string): Promise<DiagnosisResult | null> {
  const snap = await getDoc(doc(db, "users", uid));
  if (!snap.exists()) return null;
  const data = snap.data();
  if (!data.topIds) return null;

  return {
    topIds: data.topIds as string[],
    matchPct: (data.matchPct as Record<string, number>) ?? {},
    summary: data.summary as DiagnosisResult["summary"],
    answers: data.answers as Answers,
    updatedAt: data.updatedAt?.toMillis?.() ?? Date.now(),
  };
}

/**
 * 指定ジャンルのタスク進捗(完了済みタスクID一覧)を取得する。
 */
export async function loadTaskProgress(uid: string, genreId: string): Promise<string[]> {
  const snap = await getDoc(doc(db, "users", uid, "taskProgress", genreId));
  if (!snap.exists()) return [];
  const data = snap.data();
  return (data.checked as string[]) ?? [];
}

/**
 * 指定ジャンルのタスク進捗を保存する。
 */
export async function saveTaskProgress(uid: string, genreId: string, checked: string[]) {
  await setDoc(doc(db, "users", uid, "taskProgress", genreId), {
    checked,
    updatedAt: serverTimestamp(),
  });
}

// scoreGenresはdiagnosisページから直接呼び出すため再エクスポートしておく
export { scoreGenres };
