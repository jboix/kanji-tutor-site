/**
 * Checks that the Japanese font can draw every page. The site ships Klee One cut down to the
 * characters listed in `src/assets/fonts/klee-one.txt`; a Japanese character outside that list
 * would be drawn by another font of the visitor's device. Run after the build; it exits with
 * an error and names the missing characters.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { japaneseCharacters } from '../src/lib/glyphs.ts';

/** The built site. */
const dist = new URL('../dist/', import.meta.url).pathname;

/** The characters the cut font holds. */
const held = new Set(
  readFileSync(new URL('../src/assets/fonts/klee-one.txt', import.meta.url), 'utf8'),
);

/**
 * Lists the HTML pages under a directory, recursively.
 *
 * @param directory - The directory.
 * @returns The pages' paths.
 */
function pagesOf(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return pagesOf(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

const pages = pagesOf(dist);
const problems = pages.flatMap((page) => {
  const missing = [...japaneseCharacters(readFileSync(page, 'utf8'))].filter(
    (character) => !held.has(character),
  );
  return missing.length === 0 ? [] : [`/${relative(dist, page)}: ${missing.join(' ')}`];
});

if (problems.length > 0) {
  process.stderr.write(
    `${problems.join('\n')}\nThe Japanese font lacks these characters. Run \`bun run fonts\`.\n`,
  );
  process.exit(1);
}
process.stdout.write(`Checked the Japanese characters of ${pages.length} pages.\n`);
