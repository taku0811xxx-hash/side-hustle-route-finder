"use client";

type Props = {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
};

export default function OptionButton({ active, onClick, children }: Props) {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`text-left px-4 py-3 rounded-xl border text-sm transition-colors ${
        active
          ? "border-route-amber bg-route-amber/12 text-[#8A3F12] font-medium"
          : "border-paper-border bg-paper-100 text-ui-secondary hover:border-paper-muted hover:bg-paper-200"
      }`}
    >
      {children}
    </button>
  );
}
