import { LucideIcon } from "lucide-react";

export function Stat({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <div className="rounded-lg p-3 bg-paper-200">
      <div className="flex items-center gap-1.5 mb-1 text-ui-faint">
        <Icon size={12} />
        <span className="text-xs">{label}</span>
      </div>
      <div className="font-mono text-sm font-semibold text-ui-primary">{value}</div>
    </div>
  );
}

export function SummaryChip({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-paper-border text-ui-muted bg-paper-100">
      <Icon size={12} />
      {text}
    </div>
  );
}
