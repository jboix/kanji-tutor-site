/**
 * The "try it yourself" demo. The page holds every sentence with its answer, its verdicts and
 * the tutor's sample answer; this script shows and hides them as the visitor picks a reading,
 * taps a word, asks the tutor and moves on. After the last sentence it shows a review of the
 * three, from which the visitor starts over.
 */
import { fill } from '../lib/rich.ts';

/**
 * Shows or hides the element an attribute selects.
 *
 * @param root - Where to look.
 * @param selector - The element's selector.
 * @param shown - Whether it shows.
 */
function toggle(root: ParentNode, selector: string, shown: boolean): void {
  const element = root.querySelector<HTMLElement>(selector);
  if (element !== null) element.hidden = !shown;
}

/** The demo: its card, its panels, which one shows and what the visitor picked in each. */
class Demo {
  readonly #card: HTMLElement;
  readonly #panels: HTMLElement[];
  readonly #picked: string[] = [];
  #current = 0;

  /** What each control of the card does, by its data attribute. */
  readonly #controls: Record<string, (button: HTMLElement) => void> = {
    choice: (button) => this.#answer(button.dataset.choice ?? ''),
    word: (button) => this.#explain(button),
    ask: () => this.#ask(),
    next: () => this.#show(this.#current + 1),
    seeReview: () => this.#review(),
    again: () => this.#show(0),
  };

  /**
   * @param card - The demo's card.
   */
  constructor(card: HTMLElement) {
    this.#card = card;
    this.#panels = [...card.querySelectorAll<HTMLElement>('[data-panel]')];
  }

  /** The panel on screen. */
  get #panel(): HTMLElement {
    return this.#panels[this.#current] ?? this.#card;
  }

  /** Listens to every control of the card. */
  start(): void {
    this.#card.addEventListener('click', (event) => {
      const button = (event.target as Element).closest<HTMLElement>('button');
      if (button === null) return;
      const name = Object.keys(this.#controls).find((key) => key in button.dataset);
      if (name !== undefined) this.#controls[name]?.(button);
    });
  }

  /**
   * Shows the verdict for a picked reading.
   *
   * @param choice - The reading the visitor picked.
   */
  #answer(choice: string): void {
    const panel = this.#panel;
    const right = choice === panel.dataset.answer;
    this.#picked[this.#current] = choice;
    panel.dataset.done = right ? 'right' : 'wrong';
    const picked = panel.querySelector('[data-picked]');
    if (picked !== null) picked.textContent = choice;
    toggle(panel, '[data-right]', right);
    toggle(panel, '[data-wrong]', !right);
    toggle(panel, '[data-translation]', true);
    this.#showTutorText();
    toggle(this.#card, '[data-ask-hint]', false);
    // After the last sentence the way forward is the review.
    const forward = this.#current === this.#panels.length - 1 ? '[data-see-review]' : '[data-next]';
    toggle(this.#card, forward, true);
    this.#card.querySelector<HTMLElement>(forward)?.focus({ preventScroll: true });
  }

  /** The tutor gives a hint before the answer, and the reason after it. */
  #showTutorText(): void {
    const done = this.#panel.dataset.done !== undefined;
    toggle(this.#panel, '[data-hint]', !done);
    toggle(this.#panel, '[data-why]', done);
  }

  /** Shows the tutor's sample answer about the sentence on screen. */
  #ask(): void {
    this.#showTutorText();
    toggle(this.#panel, '[data-tutor]', true);
    toggle(this.#card, '[data-ask]', false);
    toggle(this.#card, '[data-ask-hint]', false);
  }

  /**
   * Shows what a word means, and its reading unless it is the one being asked.
   *
   * @param word - The word's button.
   */
  #explain(word: HTMLElement): void {
    const panel = this.#panel;
    for (const other of panel.querySelectorAll('[data-word]'))
      other.removeAttribute('aria-pressed');
    word.setAttribute('aria-pressed', 'true');
    const asked = word.dataset.target !== undefined && panel.dataset.done === undefined;
    const reading = asked ? '' : (word.dataset.reading ?? '');
    const out = panel.querySelector('[data-gloss-out]');
    if (out === null) return;
    out.replaceChildren();
    if (reading !== '') {
      const kana = document.createElement('span');
      kana.lang = 'ja';
      kana.className = 'ja';
      kana.textContent = reading;
      out.append(kana, ' · ');
    }
    out.append(word.dataset.gloss ?? '');
  }

  /**
   * Shows one sentence as new: no answer, no gloss, no tutor. The first one starts over.
   *
   * @param index - The sentence's index.
   */
  #show(index: number): void {
    this.#current = index;
    if (index === 0) this.#picked.length = 0;
    this.#panels.forEach((panel, at) => {
      this.#reset(panel, at === index);
    });
    this.#card.querySelectorAll<HTMLElement>('[data-step]').forEach((step, at) => {
      step.classList.toggle('on', at <= index);
    });
    const count = this.#card.querySelector('[data-count-out]');
    const total = this.#panels.length;
    if (count !== null) {
      count.textContent = fill(this.#card.dataset.count ?? '', { n: index + 1, total });
    }
    for (const name of ['actions', 'ask', 'ask-hint']) toggle(this.#card, `[data-${name}]`, true);
    for (const name of ['next', 'see-review', 'review']) {
      toggle(this.#card, `[data-${name}]`, false);
    }
    this.#panel.querySelector<HTMLElement>('[data-choice]')?.focus({ preventScroll: true });
  }

  /**
   * Clears a sentence's answer, gloss and tutor, and shows or hides it.
   *
   * @param panel - The sentence's panel.
   * @param shown - Whether it is the one on screen.
   */
  #reset(panel: HTMLElement, shown: boolean): void {
    panel.hidden = !shown;
    delete panel.dataset.done;
    for (const name of ['right', 'wrong', 'translation', 'tutor']) {
      toggle(panel, `[data-${name}]`, false);
    }
    panel.querySelector('[data-gloss-out]')?.replaceChildren();
    for (const word of panel.querySelectorAll('[data-word]')) word.removeAttribute('aria-pressed');
  }

  /** Shows the review in place of the sentences: each word, and whether it was read right. */
  #review(): void {
    for (const panel of this.#panels) panel.hidden = true;
    toggle(this.#card, '[data-actions]', false);
    const right = this.#panels.filter((panel, index) => this.#reviewRow(panel, index)).length;
    this.#write('[data-review-right]', String(right));
    this.#write('[data-review-again]', String(this.#panels.length - right));
    toggle(this.#card, '[data-review]', true);
    this.#card.querySelector<HTMLElement>('[data-review-title]')?.focus({ preventScroll: true });
  }

  /**
   * Fills in one row of the review.
   *
   * @param panel - The sentence's panel.
   * @param index - The sentence's index.
   * @returns Whether the visitor read the word right.
   */
  #reviewRow(panel: HTMLElement, index: number): boolean {
    const picked = this.#picked[index] ?? '';
    const right = picked === panel.dataset.answer;
    const row = this.#card.querySelector<HTMLElement>(`[data-review-item="${index}"]`);
    if (row === null) return right;
    for (const part of row.querySelectorAll<HTMLElement>('[data-when]')) {
      part.hidden = (part.dataset.when === 'right') !== right;
    }
    const out = row.querySelector('[data-review-picked]');
    if (out !== null) out.textContent = picked;
    return right;
  }

  /**
   * Writes a text in the card.
   *
   * @param selector - The element's selector.
   * @param text - The text.
   */
  #write(selector: string, text: string): void {
    const element = this.#card.querySelector(selector);
    if (element !== null) element.textContent = text;
  }
}

/** Starts the demo. */
export function startDemo(): void {
  const card = document.querySelector<HTMLElement>('[data-demo]');
  if (card !== null) new Demo(card).start();
}
