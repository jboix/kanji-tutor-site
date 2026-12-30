/**
 * Whether the page animates. The script in the page's head turns motion on unless the visitor
 * asked their device for less of it; the page's own controls turn it off and on by hand. Every
 * scroll scene, loop and timer follows this one fact, the `motion` class of the root element.
 */

/** The event the document receives when motion is turned on or off. */
const changed = 'kanji-tutor:motion';

/**
 * Whether the page animates now.
 *
 * @returns True while the root element has the `motion` class.
 */
export function motionOn(): boolean {
  return document.documentElement.classList.contains('motion');
}

/**
 * Turns motion on or off. The pinned scenes change height with it, so the page scrolls by the
 * difference to keep the control the visitor used where it is.
 *
 * @param on - Whether the page should animate.
 * @param anchor - The control the visitor used.
 */
export function setMotion(on: boolean, anchor: Element): void {
  const before = anchor.getBoundingClientRect().top;
  document.documentElement.classList.toggle('motion', on);
  document.dispatchEvent(new Event(changed));
  const moved = anchor.getBoundingClientRect().top - before;
  window.scrollBy({ top: moved, behavior: 'instant' });
}

/**
 * Calls a listener each time motion is turned on or off.
 *
 * @param listener - What to call.
 */
export function onMotionChange(listener: () => void): void {
  document.addEventListener(changed, listener);
}
