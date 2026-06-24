/**
 * プラットフォーム名 → 公式URLの一覧。
 * タスクの手順テキスト中に出てくるサービス名を自動でリンク化するために使う。
 * lib/genres.ts の platforms に登場する名前と必ず一致させること。
 */
export const PLATFORM_URLS: Record<string, string> = {
  クラウドワークス: "https://crowdworks.jp/",
  ランサーズ: "https://www.lancers.jp/",
  シュフティ: "https://app.shufti.jp/",
  ココナラ: "https://coconala.com/",
  ストアカ: "https://www.street-academy.com/",
  SKIMA: "https://skima.jp/",
  PIXTA: "https://www.pixta.jp/",
  "Adobe Stock": "https://stock.adobe.com/jp/contributor",
  note: "https://note.com/",
  はてなブログ: "https://hatenablog.com/",
  YouTube: "https://www.youtube.com/",
  Kindleダイレクト・パブリッシング: "https://kdp.amazon.co.jp/",
  minne: "https://minne.com/",
  Creema: "https://www.creema.jp/",
  メルカリ: "https://jp.mercari.com/",
  Amazon: "https://sell.amazon.co.jp/",
  ラクマ: "https://fril.jp/",
  マクロミル: "https://www.macromill.com/",
  モッピー: "https://pc.moppy.jp/",
  タイミー: "https://timee.co.jp/",
  Conyac: "https://conyac.cc/ja",
  ファンくる: "https://www.fancrew.jp/",
  ミステリーショッピングリサーチ: "https://www.ms-research.jp/",
  "LINE Creators Market": "https://creator.line.me/",
  BOOTH: "https://booth.pm/",
  "stand.fm": "https://stand.fm/",
  "Spotify for Podcasters": "https://podcasters.spotify.com/",
  マナリンク: "https://manalink.jp/",
  "Rakuten Insight": "https://insight.rakuten.co.jp/",
};

/**
 * テキスト中に含まれるプラットフォーム名を見つけて [テキスト, url|null] のセグメント配列に分割する。
 * 例: "クラウドワークスに登録する" -> [["クラウドワークス", url], ["に登録する", null]]
 */
export function splitTextWithPlatformLinks(text: string): Array<{ text: string; url: string | null }> {
  // 長い名前から先にマッチさせる(「note」のような短い名前が他の名前の一部に誤マッチしないように)
  const names = Object.keys(PLATFORM_URLS).sort((a, b) => b.length - a.length);
  if (names.length === 0) return [{ text, url: null }];

  const pattern = new RegExp(`(${names.map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");

  const segments: Array<{ text: string; url: string | null }> = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: text.slice(lastIndex, match.index), url: null });
    }
    segments.push({ text: match[0], url: PLATFORM_URLS[match[0]] });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    segments.push({ text: text.slice(lastIndex), url: null });
  }

  return segments;
}
