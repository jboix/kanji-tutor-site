/**
 * `bun run fonts`: cuts Klee One down to the characters the site uses, and writes the two
 * weights and the list of their characters under `src/assets/fonts/`. The files are committed,
 * so a build needs no font tool. Run it after adding Japanese text the build's font check does
 * not find in the list.
 *
 * The characters are every Japanese character of the source files, plus the ones every cut
 * holds: see `src/lib/glyphs.ts`.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import subsetFont from 'subset-font';
import { alwaysIncluded, japaneseCharacters } from '../src/lib/glyphs.ts';

/** The source files whose text the pages show. */
const sources = new URL('../src/', import.meta.url).pathname;

/** Where the cut fonts and the list of their characters are written. */
const output = new URL('../src/assets/fonts/', import.meta.url).pathname;

/** The full font, by weight: regular for text, semi-bold for the seal and for bold text. */
const weights: Readonly<Record<number, string>> = {
  400: require.resolve('@fontsource/klee-one/files/klee-one-japanese-400-normal.woff2'),
  600: require.resolve('@fontsource/klee-one/files/klee-one-japanese-600-normal.woff2'),
};

/**
 * Lists the text files under a directory, recursively.
 *
 * @param directory - The directory.
 * @returns The paths of its TypeScript and Astro files.
 */
function filesOf(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return filesOf(path);
    return /\.(ts|astro)$/.test(entry.name) ? [path] : [];
  });
}

const characters = new Set(alwaysIncluded);
for (const file of filesOf(sources)) {
  for (const character of japaneseCharacters(readFileSync(file, 'utf8'))) characters.add(character);
}
const text = [...characters].sort().join('');

for (const [weight, full] of Object.entries(weights)) {
  const cut = await subsetFont(readFileSync(full), text, { targetFormat: 'woff2' });
  writeFileSync(join(output, `klee-one-${weight}.woff2`), cut);
  process.stdout.write(`Klee One ${weight}: ${Math.round(cut.length / 1024)} KB.\n`);
}
writeFileSync(join(output, 'klee-one.txt'), `${text}\n`);
process.stdout.write(`${characters.size} characters.\n`);
