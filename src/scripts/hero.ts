/**
 * The hero's kanji. Every few seconds the next kanji of the list is written stroke by stroke,
 * with its reading and its meaning. With motion off the kanji on screen stays.
 */
import { fill } from '../lib/rich.ts';
import { motionOn } from './motion.ts';

/** A kanji of the cycle, as the page holds it. */
interface CycleKanji {
  /** The character. */
  readonly char: string;
  /** Its reading. */
  readonly reading: string;
  /** Its meaning, in the page's language. */
  readonly meaning: string;
  /** Its strokes, as SVG path data in writing order. */
  readonly strokes: readonly string[];
}

/** How long one kanji stays, in milliseconds. */
const period = 5200;

/**
 * Puts a kanji in the figure and plays its animation from the start.
 *
 * @param hero - The hero section.
 * @param kanji - The kanji.
 */
function show(hero: HTMLElement, kanji: CycleKanji): void {
  const figure = hero.querySelector<HTMLElement>('[data-figure]');
  if (figure === null) return;
  figure.style.setProperty('--n', String(kanji.strokes.length));
  figure
    .querySelector('[data-glyph]')
    ?.setAttribute('aria-label', fill(hero.dataset.label ?? '', { char: kanji.char }));
  figure.querySelectorAll<SVGPathElement>('.stroke').forEach((path, index) => {
    const stroke = kanji.strokes[index];
    path.setAttribute('d', stroke ?? 'M0,0');
    path.style.display = stroke === undefined ? 'none' : '';
  });
  const reading = figure.querySelector('[data-reading]');
  const meaning = figure.querySelector('[data-meaning]');
  if (reading !== null) reading.textContent = kanji.reading;
  if (meaning !== null) meaning.textContent = kanji.meaning;
  // Leaving and re-entering the page's flow restarts the CSS animations of the figure.
  const next = figure.nextSibling;
  figure.remove();
  hero.querySelector('.inner')?.insertBefore(figure, next);
}

/** Starts the cycle. */
export function startHero(): void {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (hero === null) return;
  const cycle = JSON.parse(hero.dataset.cycle ?? '[]') as CycleKanji[];
  let index = 0;
  setInterval(() => {
    if (!motionOn() || document.hidden || cycle.length === 0) return;
    index = (index + 1) % cycle.length;
    const kanji = cycle[index];
    if (kanji !== undefined) show(hero, kanji);
  }, period);
}
