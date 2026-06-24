import { splitTextWithPlatformLinks } from "@/lib/platformLinks";

type Props = {
  text: string;
  className?: string;
};

/**
 * テキストを表示しつつ、プラットフォーム名(クラウドワークス等)を自動でリンク化する。
 */
export default function LinkedText({ text, className }: Props) {
  const segments = splitTextWithPlatformLinks(text);

  return (
    <span className={className}>
      {segments.map((seg, i) =>
        seg.url ? (
          <a
            key={i}
            href={seg.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-route-amber underline underline-offset-2 hover:text-route-amber/80"
            onClick={(e) => e.stopPropagation()}
          >
            {seg.text}
          </a>
        ) : (
          <span key={i}>{seg.text}</span>
        )
      )}
    </span>
  );
}
