import { expect, test } from 'bun:test';
import { joinBase } from './url.ts';

test('joins a path to the root', () => {
  expect(joinBase('/', 'fr/')).toBe('/fr/');
  expect(joinBase('/', '')).toBe('/');
});

test('joins a path to a base, with or without its trailing slash', () => {
  expect(joinBase('/site', 'fr/')).toBe('/site/fr/');
  expect(joinBase('/site/', 'favicon.svg')).toBe('/site/favicon.svg');
});

test('drops the leading slashes of the path', () => {
  expect(joinBase('/site/', '/es/')).toBe('/site/es/');
});
