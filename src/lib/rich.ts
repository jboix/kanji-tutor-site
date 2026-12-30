/**
 * The small markup the site's messages use, turned into HTML. A message stays plain text a
 * translator can read, and the page still marks Japanese, furigana, emphasis and links.
 *
 * - `[[日本語]]` is Japanese text: it gets `lang="ja"` and the Japanese font.
 * - `{漢|かん}` is a kanji with its furigana, a `<ruby>` element.
 * - `**words**` is strong emphasis.
 * - `[words](https://…)` is a link.
 */

/** The characters HTML reads as markup. */
const entities: Readonly<Record<string, string>> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
};

/**
 * Escapes text for an HTML page.
 *
 * @param text - The text.
 * @returns The text with `&`, `<`, `>` and `"` as entities.
 */
export function escapeHtml(text: string): string {
  return text.replace(/[&<>"]/g, (character) => entities[character] ?? character);
}

/**
 * Turns a message into HTML.
 *
 * @param message - The message, in the markup this module describes.
 * @returns The HTML. Everything else in the message is escaped.
 */
export function rich(message: string): string {
  return escapeHtml(message)
    .replace(/\{([^|{}]+)\|([^|{}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>')
    .replace(/\[\[(.+?)\]\]/g, '<span lang="ja" class="ja">$1</span>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" rel="noopener">$1</a>');
}

/**
 * Fills the `{name}` placeholders of a message.
 *
 * @param message - The message.
 * @param values - The value of each placeholder.
 * @returns The message with every known placeholder replaced.
 */
export function fill(message: string, values: Readonly<Record<string, string | number>>): string {
  return message.replace(/\{(\w+)\}/g, (whole, name: string) =>
    name in values ? String(values[name]) : whole,
  );
}
