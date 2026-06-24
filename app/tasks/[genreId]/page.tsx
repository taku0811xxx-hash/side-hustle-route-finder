"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { useAuthUser } from "@/lib/useAuthUser";
import { getGenreById } from "@/lib/genres";
import { getTasks } from "@/lib/tasks";
import { loadTaskProgress, saveTaskProgress } from "@/lib/diagnosisStore";
import { ROUTE_COLORS } from "@/lib/constants";
import TaskItemCard from "@/components/TaskItemCard";

export default function TaskChecklistPage() {
  const params = useParams<{ genreId: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { uid, loading: authLoading } = useAuthUser();

  const genre = getGenreById(params.genreId);
  const colorIndex = Number(searchParams.get("color") ?? 0) % ROUTE_COLORS.length;
  const color = ROUTE_COLORS[colorIndex];

  const [checked, setChecked] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  const phases = useMemo(() => (genre ? getTasks(genre) : []), [genre]);
  const allItems = useMemo(() => phases.flatMap((p) => p.items), [phases]);

  useEffect(() => {
    if (!uid || !genre) return;
    let mounted = true;
    setReady(false);
    loadTaskProgress(uid, genre.id).then((data) => {
      if (mounted) {
        setChecked(data);
        setReady(true);
      }
    });
    return () => {
      mounted = false;
    };
  }, [uid, genre]);

  if (!genre) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-sm text-ui-muted mb-4">指定されたジャンルが見つかりませんでした。</div>
        <button
          onClick={() => router.push("/results")}
          className="flex items-center gap-1 text-sm text-ui-muted"
          type="button"
        >
          <ChevronLeft size={16} />
          結果に戻る
        </button>
      </div>
    );
  }

  const toggleTask = (taskId: string) => {
    setChecked((prev) => {
      const next = prev.includes(taskId) ? prev.filter((t) => t !== taskId) : [...prev, taskId];
      if (uid) saveTaskProgress(uid, genre.id, next);
      return next;
    });
  };

  const progress = allItems.length ? Math.round((checked.length / allItems.length) * 100) : 0;
  const nextTask = allItems.find((t) => !checked.includes(t.id));

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
      <button
        onClick={() => router.push("/results")}
        className="flex items-center gap-1 text-sm mb-5 text-ui-muted"
        type="button"
      >
        <ChevronLeft size={16} />
        結果に戻る
      </button>

      <div
        className="font-mono text-xs px-2.5 py-1 rounded-full inline-block mb-2 font-bold text-white"
        style={{ backgroundColor: color }}
      >
        {genre.name}
      </div>
      <div className="font-display text-xl font-bold mb-1 text-ui-primary">タスクリスト</div>
      <div className="text-sm mb-4 text-ui-muted">
        チェックを入れると進捗が保存されます。迷ったら「次にやること」から始めてください。
      </div>

      <div className="mb-2 text-xs text-ui-faint">登録サイト</div>
      <div className="flex flex-wrap gap-2 mb-6">
        {genre.platforms.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-full border border-route-amber/40 bg-route-amber/8 text-[#8A3F12] underline underline-offset-2 hover:bg-route-amber/15"
          >
            {p.name}
            <ExternalLink size={11} />
          </a>
        ))}
      </div>

      <div className="flex items-center justify-between text-xs mb-2 font-mono text-ui-muted">
        <span>進捗</span>
        <span>
          {checked.length} / {allItems.length}
        </span>
      </div>
      <div className="h-2 rounded-full mb-6 bg-paper-300">
        <div
          className="h-2 rounded-full transition-all"
          style={{ width: `${progress}%`, backgroundColor: color }}
        />
      </div>

      {authLoading || !ready ? (
        <div className="text-sm text-ui-muted mb-6">読み込み中...</div>
      ) : nextTask ? (
        <div
          className="mb-6 rounded-xl p-4 border"
          style={{ backgroundColor: `${color}14`, borderColor: color }}
        >
          <div className="font-mono text-xs tracking-widest mb-1" style={{ color }}>
            次にやること
          </div>
          <div className="text-sm font-semibold text-ui-primary">{nextTask.title}</div>
        </div>
      ) : (
        allItems.length > 0 && (
          <div className="mb-6 rounded-xl p-4 border" style={{ backgroundColor: "#267A5414", borderColor: "#267A54" }}>
            <div className="text-sm font-semibold text-ui-primary">
              すべてのタスクが完了しました。お疲れさまでした!
            </div>
          </div>
        )
      )}

      <div className="flex flex-col gap-6">
        {phases.map((phase) => (
          <div key={phase.phase}>
            <div className="font-mono text-xs tracking-widest mb-2 text-ui-faint">{phase.phase}</div>
            <div className="flex flex-col gap-2">
              {phase.items.map((item) => (
                <TaskItemCard
                  key={item.id}
                  item={item}
                  done={checked.includes(item.id)}
                  onToggle={() => toggleTask(item.id)}
                  color={color}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="text-xs mt-8 text-ui-dim">
        ※ 進捗はこのブラウザに紐づくIDで保存されます。詳細タスクが無いジャンルは、カテゴリ別の標準テンプレートを表示しています。
      </div>
    </div>
  );
}
