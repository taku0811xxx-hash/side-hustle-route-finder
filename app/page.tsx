import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-route-amber/15 border border-route-amber/30">
          <Compass size={18} className="text-route-amber" />
        </div>
        <div>
          <div className="font-display text-lg font-bold tracking-tight text-ui-primary">副業ルートマップ</div>
          <div className="text-xs text-ui-faint">今のあなたから、はじめの一歩までをルート表示</div>
        </div>
      </div>

      <h1 className="font-display text-2xl sm:text-3xl font-bold text-ui-primary leading-snug mb-4">
        「副業を始めたいけど、何から手をつければいいかわからない」
        <br />
        その悩みに、具体的な一歩を提案します。
      </h1>

      <p className="text-sm text-ui-secondary leading-relaxed mb-8">
        年齢・本業・使える時間・得意なことなどを入力するだけで、あなたに合った副業を3つ提案します。それぞれの副業について、今すぐ始められる具体的なタスクと、1ヶ月・3ヶ月先までのロードマップ付きです。所要時間は約2分です。
      </p>

      <Link
        href="/diagnosis"
        className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-3 rounded-full bg-route-amber text-white shadow-card hover:bg-route-amber/90 transition-colors"
      >
        診断をはじめる
        <ArrowRight size={16} />
      </Link>

      <div className="text-xs mt-8 text-ui-dim">
        ※ 診断結果・タスクの進捗はブラウザに紐づく形で自動保存されます。アカウント登録は不要です。
      </div>
    </div>
  );
}
