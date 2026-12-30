/**
 * The colour scheme toggle. It goes from the system's scheme to light, to dark, and back, and
 * remembers the choice in this browser. The script in the page's head applies the stored choice
 * before the first paint; this one handles the button and a change of the system's scheme.
 */

/** A choice of colour scheme. */
type Scheme = 'system' | 'light' | 'dark';

/** The storage key of the choice. The script in the page's head reads the same key. */
const key = 'kanji-tutor-site.color-scheme';

/** The choice that follows each one. */
const following: Readonly<Record<Scheme, Scheme>> = {
  system: 'light',
  light: 'dark',
  dark: 'system',
};

/** The system's own preference. */
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

/** The root element, which carries the scheme and the theme. */
const root = document.documentElement;

/**
 * The choice the page is in.
 *
 * @returns The scheme of the root element, `system` when it has none.
 */
function current(): Scheme {
  const scheme = root.dataset.scheme;
  return scheme === 'light' || scheme === 'dark' ? scheme : 'system';
}

/**
 * Applies a choice: the theme of the page, and the name of each toggle.
 *
 * @param scheme - The choice.
 */
function apply(scheme: Scheme): void {
  const dark = scheme === 'dark' || (scheme === 'system' && systemDark.matches);
  root.dataset.scheme = scheme;
  root.dataset.theme = dark ? 'dark' : 'light';
  for (const toggle of document.querySelectorAll<HTMLElement>('[data-scheme-toggle]')) {
    toggle.setAttribute(
      'aria-label',
      toggle.dataset[`label${scheme[0]?.toUpperCase()}${scheme.slice(1)}`] ?? '',
    );
  }
}

/**
 * Stores a choice. Storage can be blocked, and the choice then lasts for the page only.
 *
 * @param scheme - The choice.
 */
function store(scheme: Scheme): void {
  try {
    localStorage.setItem(key, scheme);
  } catch {
    // Nothing to do: the page keeps the choice until it is closed.
  }
}

/** Starts the toggle. */
export function startColorScheme(): void {
  for (const toggle of document.querySelectorAll('[data-scheme-toggle]')) {
    toggle.addEventListener('click', () => {
      const next = following[current()];
      store(next);
      apply(next);
    });
  }
  systemDark.addEventListener('change', () => apply(current()));
  apply(current());
}
