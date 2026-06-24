"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, Clock, Wallet, Target, Flag, ExternalLink } from "lucide-react";
import { ScoredGenre } from "@/lib/types";
import { Stat } from "./Stat";
import LinkedText from "./LinkedText";
import { ROUTE_COLORS } from "@/lib/constants";

type Props = {
  result: ScoredGenre;
  index: number;
};

export default function RouteCard({ result, index }: Props) {
  const [isOpen, setIsOpen] = useState(index === 0);
  const color = ROUTE_COLORS[index % ROUTE_COLORS.length];

  const stops = [
    { label: "今すぐ", text: result.roadmap.week1 },
    { label: "1ヶ月後", text: result.roadmap.month1 },
    { label: "3ヶ月後", text: result.roadmap.month3 },
  ];

  return (
    <div className="rounded-2xl overflow-hidden border border-paper-border bg-paper-100 shadow-soft">
      <button
        onClick={() => setIsOpen((v) => !v)}
        className="w-full flex items-center justify-between px-5 py-4 text-left"
        type="button"
      >
        <div className="flex items-center gap-4">
          <div
            className="font-mono text-xs px-2.5 py-1 rounded-full font-bold text-white"
            style={{ backgroundColor: color }}
          >
            ROUTE {index + 1}
          </div>
          <div>
            <div className="text-base font-semibold text-ui-primary">{result.name}</div>
            <div className="text-xs mt-0.5 text-ui-muted">{result.category}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <div className="font-mono text-lg font-bold" style={{ color }}>
              {result.matchPct}%
            </div>
            <div className="text-xs text-ui-faint">マッチ度</div>
          </div>
          <ChevronDown
            size={18}
            className={`text-ui-faint transition-transform ${isOpen ? "rotate-180" : ""}`}
          />
        </div>
      </button>

      {isOpen && (
        <div className="px-5 pb-5 pt-1">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            <Stat icon={Clock} label="週あたり" value={`${result.timePerWeek[0]}〜${result.timePerWeek[1]}時間`} />
            <Stat icon={Wallet} label="初期費用" value={result.cost === 0 ? "0円" : `〜${result.cost.toLocaleString()}円`} />
            <Stat
              icon={Target}
              label="収益化まで"
              value={
                result.monthsToIncome[0] === 0
                  ? `〜${result.monthsToIncome[1]}ヶ月`
                  : `${result.monthsToIncome[0]}〜${result.monthsToIncome[1]}ヶ月`
              }
            />
            <Stat
              icon={Flag}
              label="月収益レンジ"
              value={`${result.incomeRange[0].toLocaleString()}〜${result.incomeRange[1].toLocaleString()}円`}
            />
          </div>

          <div className="mb-5">
            {stops.map((stop, i) => (
              <div key={stop.label} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0 mt-1" style={{ backgroundColor: color }} />
                  {i < stops.length - 1 && <div className="w-px flex-1 min-h-[28px] bg-paper-border" />}
                </div>
                <div className="pb-4">
                  <div className="font-mono text-xs tracking-widest mb-1" style={{ color }}>
                    {stop.label}
                  </div>
                  <div className="text-sm text-ui-secondary">
                    <LinkedText text={stop.text} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mb-2 text-xs text-ui-faint">登録サイト</div>
          <div className="flex flex-wrap gap-2 mb-5">
            {result.platforms.map((p) => (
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

          <Link
            href={`/tasks/${result.id}?color=${index}`}
            className="flex items-center justify-center gap-2 w-full text-sm font-semibold px-4 py-2.5 rounded-full text-white shadow-soft hover:opacity-90 transition-opacity"
            style={{ backgroundColor: color }}
          >
            このルートのタスクリストを見る
            <ChevronRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
