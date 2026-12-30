/**
 * The install steps. The page holds the steps of every device and browser; this script opens
 * the tab of the visitor's own device, names their browser in the steps, and lets them look at
 * another device's steps.
 */
import { type Detected, type Device, defaultVariants, detect } from '../lib/install.ts';
import { fill } from '../lib/rich.ts';

/** The browser each device's usual steps are written for. Empty: the page's own wording. */
const usualBrowsers: Readonly<Record<Device, string>> = {
  iphone: 'Safari',
  android: 'Chrome',
  computer: '',
};

/**
 * Shows one device's steps.
 *
 * @param root - The install section's steps.
 * @param device - The device whose tab was picked.
 * @param found - What the page learned about the visitor's own device.
 */
function show(root: HTMLElement, device: Device, found: Detected): void {
  const own = device === found.device;
  const variant = own ? found.variant : defaultVariants[device];
  const usual = usualBrowsers[device] || (root.dataset.chromeOrEdge ?? '');
  const browser = own ? found.browser : usual;
  let label = '';
  for (const tab of root.querySelectorAll<HTMLElement>('[data-device]')) {
    const picked = tab.dataset.device === device;
    tab.setAttribute('aria-pressed', String(picked));
    if (picked) label = tab.textContent?.trim() ?? '';
  }
  for (const steps of root.querySelectorAll<HTMLElement>('[data-variant]')) {
    steps.hidden = steps.dataset.variant !== variant;
    for (const name of steps.querySelectorAll<HTMLElement>('[data-browser]')) {
      name.textContent = own ? found.browser : (name.dataset.fallback ?? '');
    }
  }
  const note = root.querySelector('[data-note]');
  if (note === null) return;
  const template = own ? root.dataset.picked : root.dataset.showing;
  const name = own && found.tablet ? (root.dataset.tablet ?? label) : label;
  note.textContent = fill(template ?? '', { device: name, browser });
}

/** Starts the install section on the visitor's own device. */
export function startInstall(): void {
  const root = document.querySelector<HTMLElement>('[data-install]');
  if (root === null) return;
  const found = detect(navigator.userAgent, navigator.maxTouchPoints);
  for (const tab of root.querySelectorAll<HTMLElement>('[data-device]')) {
    tab.addEventListener('click', () => show(root, tab.dataset.device as Device, found));
  }
  show(root, found.device, found);
}
