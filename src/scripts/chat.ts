/**
 * The tutor's sample conversation. It plays once, by itself, when its window comes into view:
 * a question, a pause, the answer, a longer pause, the next question. The window scrolls to
 * follow, and the visitor can scroll it back. With motion off every message shows at once.
 */
import { motionOn, onMotionChange } from './motion.ts';

/** The pause before the first message, before an answer and before the next question. */
const pauses = { first: 300, answer: 900, question: 1900 };

/** The conversation's sheet, its scrolling window and the timer of the next message. */
class Chat {
  readonly #sheet: HTMLElement;
  readonly #box: HTMLElement;
  readonly #messages: HTMLElement[];
  #timer = 0;

  /**
   * @param sheet - The conversation's sheet.
   * @param box - Its scrolling window.
   */
  constructor(sheet: HTMLElement, box: HTMLElement) {
    this.#sheet = sheet;
    this.#box = box;
    this.#messages = [...box.querySelectorAll<HTMLElement>('.msg')];
  }

  /** Waits for the window to come into view, then plays. */
  start(): void {
    this.#sheet.querySelector('[data-replay]')?.addEventListener('click', () => this.#play());
    onMotionChange(() => this.#settle());
    this.#settle();
    if (!motionOn()) return;
    this.#sheet.style.setProperty('--n', '0');
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        if (motionOn()) this.#play();
      },
      { threshold: 0.5 },
    );
    observer.observe(this.#box);
  }

  /**
   * Stops the playing and shows every message. While the page animates the window scrolls, so
   * it must be reachable with a keyboard and named; otherwise it is plain text in the page.
   */
  #settle(): void {
    window.clearTimeout(this.#timer);
    this.#sheet.style.removeProperty('--n');
    if (motionOn()) {
      this.#box.tabIndex = 0;
      this.#box.setAttribute('role', 'group');
      this.#box.setAttribute('aria-label', this.#box.dataset.label ?? '');
    } else {
      for (const name of ['tabindex', 'role', 'aria-label']) this.#box.removeAttribute(name);
    }
  }

  /** Plays the conversation from the start. */
  #play(): void {
    window.clearTimeout(this.#timer);
    this.#step(0);
  }

  /**
   * Shows the first messages and scrolls the window to the last of them.
   *
   * @param count - How many messages show.
   */
  #step(count: number): void {
    const last = this.#messages[count - 1];
    const bottom = last === undefined ? 0 : last.offsetTop + last.offsetHeight + 12;
    this.#sheet.style.setProperty('--n', String(count));
    this.#box.scrollTo({
      top: Math.max(0, bottom - this.#box.clientHeight),
      behavior: count > 1 ? 'smooth' : 'instant',
    });
    if (count >= this.#messages.length) return;
    const pause = count === 0 ? pauses.first : count % 2 ? pauses.answer : pauses.question;
    this.#timer = window.setTimeout(() => this.#step(count + 1), pause);
  }
}

/** Starts the conversation. */
export function startChat(): void {
  const sheet = document.querySelector<HTMLElement>('[data-chat]');
  const box = sheet?.querySelector<HTMLElement>('[data-window]');
  if (sheet && box) new Chat(sheet, box).start();
}
