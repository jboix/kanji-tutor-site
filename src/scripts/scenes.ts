/**
 * The scroll scenes. Each `[data-scene]` element receives how far the page has scrolled through
 * it as two CSS variables, and its own styles do the rest:
 *
 * - `--p`, from 0 to 1, is the way through a pinned scene: the track's scroll past its stage.
 * - `--v`, from 0 to 1, is the way into view: 0 when the element's top enters the viewport from
 *   below, 1 when it reaches the top.
 *
 * A scene with `data-steps` is the phone: it shows one part of the app per step. With
 * motion off the variables are removed, and the styles fall back to the finished state.
 */
import { motionOn, onMotionChange } from './motion.ts';

/** The scenes of the page. */
const scenes = [...document.querySelectorAll<HTMLElement>('[data-scene]')];

/** The pending animation frame, 0 when none. */
let frame = 0;

/**
 * Keeps a number between 0 and 1.
 *
 * @param value - The number.
 * @returns The number, no lower than 0 and no higher than 1.
 */
function unit(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/**
 * The scroll distance over which a scene plays: its track's height past its pinned stage.
 *
 * @param scene - The scene.
 * @returns The distance in pixels, at least 1.
 */
function span(scene: HTMLElement): number {
  const stage = scene.querySelector<HTMLElement>('.stage');
  return Math.max(1, scene.offsetHeight - (stage?.offsetHeight ?? 0));
}

/**
 * Shows one part of the app on the phone: slides the strip to it, marks its button and shows
 * its caption.
 *
 * @param scene - The phone's scene.
 * @param step - The part's index.
 */
function showStep(scene: HTMLElement, step: number): void {
  if (scene.dataset.step === String(step)) return;
  scene.dataset.step = String(step);
  scene.style.setProperty('--step', String(step));
  for (const dot of scene.querySelectorAll<HTMLElement>('[data-dot]')) {
    dot.setAttribute('aria-pressed', String(dot.dataset.dot === String(step)));
  }
  for (const caption of scene.querySelectorAll<HTMLElement>('[data-caption]')) {
    caption.toggleAttribute('data-on', caption.dataset.caption === String(step));
  }
}

/**
 * Writes a scene's progress on it.
 *
 * @param scene - The scene.
 */
function measure(scene: HTMLElement): void {
  const box = scene.getBoundingClientRect();
  const progress = unit(-box.top / span(scene));
  const view = unit((window.innerHeight - box.top) / window.innerHeight);
  scene.style.setProperty('--p', progress.toFixed(4));
  scene.style.setProperty('--v', view.toFixed(4));
  if (view > 0.2) scene.dataset.seen = '';
  const steps = Number(scene.dataset.steps ?? 0);
  if (steps > 0) showStep(scene, Math.min(steps - 1, Math.floor(progress * steps)));
}

/** Measures every scene, or clears them all when the page does not animate. */
function update(): void {
  frame = 0;
  for (const scene of scenes) {
    if (motionOn()) {
      measure(scene);
    } else {
      scene.style.removeProperty('--p');
      scene.style.removeProperty('--v');
    }
  }
}

/** Asks for one measure on the next frame, however many scroll events arrive before it. */
function schedule(): void {
  if (frame === 0) frame = requestAnimationFrame(update);
}

/**
 * Goes to one screen of the phone. While the phone is pinned that is a place in its track, so
 * the page scrolls there and the scroll shows the screen.
 *
 * @param scene - The phone's scene.
 * @param step - The screen's index.
 */
function goToStep(scene: HTMLElement, step: number): void {
  if (!motionOn()) {
    showStep(scene, step);
    return;
  }
  const steps = Number(scene.dataset.steps ?? 1);
  const top = window.scrollY + scene.getBoundingClientRect().top;
  window.scrollTo({ top: top + (span(scene) * (step + 0.5)) / steps });
}

/** Starts the scenes: measures now, on each scroll and resize, and when motion changes. */
export function startScenes(): void {
  for (const scene of scenes) {
    for (const dot of scene.querySelectorAll<HTMLElement>('[data-dot]')) {
      dot.addEventListener('click', () => goToStep(scene, Number(dot.dataset.dot)));
    }
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  onMotionChange(update);
  update();
}
