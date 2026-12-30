import { expect, test } from 'bun:test';
import { escapeHtml, fill, rich } from './rich.ts';

test('escapes what HTML reads as markup', () => {
  expect(escapeHtml('a < b & "c" > d')).toBe('a &lt; b &amp; &quot;c&quot; &gt; d');
});

test('marks Japanese text and furigana', () => {
  expect(rich('[[{静|しず}か]] is quiet')).toBe(
    '<span lang="ja" class="ja"><ruby>静<rt>しず</rt></ruby>か</span> is quiet',
  );
});

test('marks emphasis and links, and escapes the rest', () => {
  expect(rich('**Bold** <b> [here](https://example.org/a)')).toBe(
    '<strong>Bold</strong> &lt;b&gt; <a href="https://example.org/a" rel="noopener">here</a>',
  );
});

test('leaves a link that is not https as text', () => {
  expect(rich('[x](javascript:alert)')).toBe('[x](javascript:alert)');
});

test('fills the placeholders it knows and keeps the others', () => {
  expect(fill('{n} of {total} {other}', { n: 1, total: 3 })).toBe('1 of 3 {other}');
});
