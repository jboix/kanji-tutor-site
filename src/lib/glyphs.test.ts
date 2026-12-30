import { expect, test } from 'bun:test';
import { alwaysIncluded, japaneseCharacters } from './glyphs.ts';

test('finds kana, kanji and Japanese punctuation, once each', () => {
  expect([...japaneseCharacters('駅で友達を待ちます。駅')].join('')).toBe('駅で友達を待ちます。');
});

test('leaves Latin text, accents and typographic marks to the Latin font', () => {
  expect(japaneseCharacters('À vous d’essayer : « 1 sur 3 » · ¿Y el plural?').size).toBe(0);
});

test('finds katakana and full-width forms', () => {
  expect([...japaneseCharacters('スイ！')].join('')).toBe('スイ！');
});

test('always includes the kana, the common punctuation and ASCII', () => {
  for (const character of 'あんアンー、。「」？ aZ~') expect(alwaysIncluded).toContain(character);
});
