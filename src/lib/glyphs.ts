/**
 * Which characters the Japanese font must draw. The site ships Klee One cut down to the
 * characters its pages use, so a page is a few dozen kilobytes of font instead of megabytes.
 * `bun run fonts` cuts the font, and the build checks that no page needs a character it lacks.
 */

/** The ranges of Unicode the Japanese font draws on the site: first and last code point. */
const ranges: ReadonlyArray<readonly [number, number]> = [
  [0x3000, 0x30ff], // CJK punctuation, hiragana, katakana
  [0x3400, 0x4dbf], // rare kanji
  [0x4e00, 0x9fff], // kanji
  [0xff00, 0xffef], // full-width forms
];

/**
 * The characters every cut of the font holds, whatever the pages say: the two kana sets, the
 * common Japanese punctuation, and the ASCII a Japanese phrase may carry.
 */
export const alwaysIncluded: string = [
  ...codePoints(0x20, 0x7e),
  ...codePoints(0x3041, 0x3096),
  ...codePoints(0x30a1, 0x30fc),
  ...'　、。々「」『』〜！？',
].join('');

/**
 * The characters between two code points.
 *
 * @param first - The first code point.
 * @param last - The last code point, included.
 * @returns The characters, in order.
 */
function codePoints(first: number, last: number): string[] {
  return Array.from({ length: last - first + 1 }, (_, index) =>
    String.fromCodePoint(first + index),
  );
}

/**
 * The Japanese characters of a text.
 *
 * @param text - Any text: a source file, or a built page.
 * @returns Each kana, kanji and Japanese punctuation mark the text holds, once.
 */
export function japaneseCharacters(text: string): Set<string> {
  const found = new Set<string>();
  for (const character of text) {
    const code = character.codePointAt(0) ?? 0;
    if (ranges.some(([first, last]) => code >= first && code <= last)) found.add(character);
  }
  return found;
}
