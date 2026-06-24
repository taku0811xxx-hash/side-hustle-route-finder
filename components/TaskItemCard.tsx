"use client";

import { useState } from "react";
import { Check, Copy, CheckCheck, Lightbulb } from "lucide-react";
import { TaskItem } from "@/lib/types";
import LinkedText from "./LinkedText";

type Props = {
  item: TaskItem;
  done: boolean;
  onToggle: () => void;
  color: string;
};

export default function TaskItemCard({ item, done, onToggle, color }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!item.template) return;
    try {
      await navigator.clipboard.writeText(item.template);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // クリップボードAPIが使えない環境では何もしない
    }
  };

  return (
    <div
      className="rounded-xl border border-paper-border bg-paper-100 p-3 shadow-soft"
      style={{ opacity: done ? 0.55 : 1 }}
    >
      <button onClick={onToggle} className="flex items-start gap-3 w-full text-left" type="button">
        <div
          className="w-5 h-5 rounded-md flex-shrink-0 mt-0.5 flex items-center justify-center border"
          style={{
            backgroundColor: done ? color : "transparent",
            borderColor: done ? color : "#AD9569",
          }}
        >
          {done && <Check size={12} className="text-white" />}
        </div>
        <div className="flex-1">
          <div className={`text-sm font-semibold text-ui-primary ${done ? "line-through" : ""}`}>
            <LinkedText text={item.title} />
          </div>
          <div className="text-xs mt-0.5 text-ui-muted">{item.purpose}</div>
          <ul className="mt-2 flex flex-col gap-1">
            {item.steps.map((s, i) => (
              <li key={i} className="text-xs flex gap-1.5 text-ui-muted">
                <span className="font-mono text-ui-faint">{i + 1}.</span>
                <LinkedText text={s} />
              </li>
            ))}
          </ul>
          <div className="font-mono text-xs mt-2 text-ui-faint">所要時間: {item.time}</div>
        </div>
      </button>

      {item.template && !done && (
        <div className="mt-3 ml-8 rounded-lg border border-paper-border bg-paper-200 p-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-ui-secondary">そのまま使える文章テンプレート</span>
            <button
              onClick={handleCopy}
              type="button"
              className="flex items-center gap-1 text-xs px-2 py-1 rounded-full border border-paper-border text-ui-muted hover:bg-paper-300"
            >
              {copied ? <CheckCheck size={11} /> : <Copy size={11} />}
              {copied ? "コピーしました" : "コピー"}
            </button>
          </div>
          <p className="text-xs text-ui-secondary leading-relaxed whitespace-pre-wrap">{item.template}</p>
        </div>
      )}

      {item.tip && !done && (
        <div className="mt-3 ml-8 flex gap-2 text-xs text-ui-muted">
          <Lightbulb size={13} className="flex-shrink-0 mt-0.5" style={{ color }} />
          <span>{item.tip}</span>
        </div>
      )}
    </div>
  );
}
