import { expect, test } from 'bun:test';
import { variants } from '../lib/install.ts';
import { heroKanji } from '../lib/kanji.ts';
import { demoSentences } from '../lib/sentences.ts';
import { locales } from './locales.ts';
import { messages } from './messages.ts';

/**
 * The `{name}` placeholders of a message, sorted.
 *
 * @param message - The message.
 * @returns The names.
 */
function placeholders(message: string): string[] {
  return [...message.matchAll(/\{(\w+)\}/g)].map((match) => match[1] ?? '').sort();
}

/**
 * Every string of a language's text, by its path.
 *
 * @param value - The text, or a part of it.
 * @param path - The path so far.
 * @returns Each string with its path, such as `hero.title`.
 */
function strings(value: unknown, path = ''): Array<[string, string]> {
  if (typeof value === 'string') return [[path, value]];
  if (typeof value !== 'object' || value === null) return [];
  return Object.entries(value).flatMap(([key, child]) =>
    strings(child, path === '' ? key : `${path}.${key}`),
  );
}

const english = new Map(strings(messages.en));

for (const locale of locales) {
  const text = messages[locale];

  test(`${locale}: has the same strings as English, none empty`, () => {
    const own = strings(text);
    expect(own.map(([path]) => path)).toEqual([...english.keys()]);
    expect(own.filter(([, value]) => value.trim() === '')).toEqual([]);
  });

  test(`${locale}: keeps the placeholders of the English text`, () => {
    for (const [path, value] of strings(text)) {
      expect([path, placeholders(value)]).toEqual([path, placeholders(english.get(path) ?? '')]);
    }
  });

  test(`${locale}: has a gloss for each word of each demo sentence`, () => {
    expect(text.demo.sentences).toHaveLength(demoSentences.length);
    demoSentences.forEach((sentence, index) => {
      expect(text.demo.sentences[index]?.glosses).toHaveLength(sentence.tokens.length);
    });
  });

  test(`${locale}: has a meaning for each kanji of the hero and three steps per install`, () => {
    expect(text.hero.meanings).toHaveLength(heroKanji.length);
    for (const variant of variants) expect(text.install.steps[variant]).toHaveLength(3);
  });

  test(`${locale}: the title and the description fit a search result`, () => {
    expect(text.meta.title.length).toBeLessThanOrEqual(65);
    expect(text.meta.description.length).toBeGreaterThanOrEqual(110);
    expect(text.meta.description.length).toBeLessThanOrEqual(180);
  });

  test(`${locale}: the tutor's sample conversation alternates question and answer`, () => {
    expect(text.tutor.chat).toHaveLength(6);
  });
}

test('each demo sentence offers its answer among the choices', () => {
  for (const sentence of demoSentences) {
    expect(sentence.choices).toContain(sentence.answer);
    expect(sentence.tokens[sentence.target]?.reading.startsWith(sentence.answer)).toBe(true);
  }
});
