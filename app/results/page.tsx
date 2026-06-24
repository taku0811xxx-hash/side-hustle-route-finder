"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Compass, Clock, Wallet, MapPin, RotateCcw } from "lucide-react";
import { useAuthUser } from "@/lib/useAuthUser";
import { loadDiagnosis } from "@/lib/diagnosisStore";
import { getGenreById } from "@/lib/genres";
import { DiagnosisResult, ScoredGenre } from "@/lib/types";
import RouteCard from "@/components/RouteCard";
import { SummaryChip } from "@/components/Stat";

export default function ResultsPage() {
  const { uid, loading: authLoading } = useAuthUser();
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) return;
    let mounted = true;
    loadDiagnosis(uid).then((d) => {
      if (mounted) {
        setDiagnosis(d);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [uid]);

  if (authLoading || loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-sm text-ui-muted">読み込み中...</div>
      </div>
    );
  }

  if (!diagnosis) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-sm text-ui-muted mb-4">診断結果が見つかりませんでした。まずは診断を受けてみましょう。</div>
        <Link
          href="/diagnosis"
          className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-3 rounded-full bg-route-amber text-white shadow-soft hover:bg-route-amber/90 transition-colors"
        >
          診断をはじめる
        </Link>
      </div>
    );
  }

  const top: ScoredGenre[] = diagnosis.topIds
    .map((id) => {
      const genre = getGenreById(id);
      if (!genre) return null;
      return { ...genre, score: 0, matchPct: diagnosis.matchPct[id] ?? 0 };
    })
    .filter((g): g is ScoredGenre => g !== null);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-route-amber/15 border border-route-amber/30">
          <Compass size={18} className="text-route-amber" />
        </div>
        <div>
          <div className="font-display text-lg font-bold tracking-tight text-ui-primary">副業ルートマップ</div>
          <div className="text-xs text-ui-faint">今のあなたから、はじめの一歩までをルート表示</div>
        </div>
      </div>

      <div className="font-display text-xl font-bold mb-1 text-ui-primary">あなたへのおすすめルート</div>
      <div className="text-sm mb-5 text-ui-muted">
        入力内容から、相性の良い副業を3つピックアップしました。タップすると最初のロードマップが見られます。
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <SummaryChip icon={Clock} text={`週あたり 約${diagnosis.summary.weeklyHours.toFixed(1)}時間`} />
        <SummaryChip icon={Wallet} text={`初期費用 上限 ${diagnosis.summary.budget.toLocaleString()}円`} />
        <SummaryChip icon={MapPin} text={`目標 月${diagnosis.summary.goal.toLocaleString()}円`} />
      </div>

      <div className="flex flex-col gap-3">
        {top.map((r, i) => (
          <RouteCard key={r.id} result={r} index={i} />
        ))}
      </div>

      <Link
        href="/diagnosis"
        className="flex items-center gap-2 text-sm mt-7 px-4 py-2.5 rounded-full border border-paper-border text-ui-muted w-fit hover:bg-paper-200"
      >
        <RotateCcw size={14} />
        もう一度診断する
      </Link>

      <div className="text-xs mt-8 text-ui-dim">
        ※ 診断ロジック・副業データベースは今後拡充予定です。
      </div>
    </div>
  );
}
