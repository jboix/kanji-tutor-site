/**
 * The page's own accessibility controls: the three switches of the accessibility section and
 * the pause button of the hero. Each sets one fact on the root element, and the styles follow.
 */
import { motionOn, onMotionChange, setMotion } from './motion.ts';

/** The root element, which carries the settings. */
const root = document.documentElement;

/** What a switch does when it is turned on or off, by its `data-switch` name. */
const actions: Readonly<Record<string, (on: boolean, control: Element) => void>> = {
  motion: (on, control) => setMotion(!on, control),
  ink: (on) => root.toggleAttribute('data-ink', on),
  targets: (on) => root.toggleAttribute('data-targets', on),
};

/** Makes every control that stops motion say whether motion is stopped. */
function reflectMotion(): void {
  const stopped = String(!motionOn());
  document.querySelector('[data-switch="motion"]')?.setAttribute('aria-checked', stopped);
  document.querySelector('[data-motion-toggle]')?.setAttribute('aria-pressed', stopped);
}

/** Starts the switches and the pause button. */
export function startSwitches(): void {
  for (const control of document.querySelectorAll<HTMLElement>('[data-switch]')) {
    control.addEventListener('click', () => {
      const on = control.getAttribute('aria-checked') !== 'true';
      control.setAttribute('aria-checked', String(on));
      actions[control.dataset.switch ?? '']?.(on, control);
    });
  }
  const pause = document.querySelector('[data-motion-toggle]');
  pause?.addEventListener('click', () => setMotion(!motionOn(), pause));
  onMotionChange(reflectMotion);
  reflectMotion();
}
