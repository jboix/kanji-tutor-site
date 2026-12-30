/**
 * `bun run check:a11y`: runs axe-core over every built page, in the light and the dark theme, for
 * the WCAG 2.0, 2.1 and 2.2 rules at levels A and AA. Run after the build; it exits with an error
 * when a page breaks a rule. Chromium runs it, one page at a time.
 *
 * A page is checked as a phone and as a computer show it while it animates, and as a phone shows
 * it to a visitor who asked for reduced motion: there every scene is in its final state, so all
 * of its text is on the page. Before the check the page is scrolled through, a reading of the
 * demo is picked and the tutor is asked, so the verdict and the tutor's answer are checked too.
 */
import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { type Browser, chromium, type Page } from 'playwright';
import { dist, respond } from './serve.ts';

/** The rules axe-core runs: every WCAG A and AA rule up to WCAG 2.2. */
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/** The themes a viewer can pick; contrast differs between them. */
const themes = ['light', 'dark'] as const;

/** A way to look at a page: a screen's size, and whether the visitor asked for less motion. */
interface View {
  readonly name: string;
  readonly width: number;
  readonly height: number;
  readonly reducedMotion: boolean;
  /** Whether to go on to the end of the demo, so its review is what is checked. */
  readonly review: boolean;
}

/** The ways each page is looked at. */
const views: readonly View[] = [
  { name: 'phone', width: 390, height: 844, reducedMotion: false, review: false },
  { name: 'phone, reduced motion', width: 390, height: 844, reducedMotion: true, review: false },
  { name: 'computer', width: 1280, height: 800, reducedMotion: false, review: true },
];

/** What axe-core reports for a broken rule, the part this check prints. */
interface Violation {
  readonly id: string;
  readonly impact: string | null;
  readonly nodes: ReadonlyArray<{
    readonly target: readonly unknown[];
    readonly failureSummary?: string;
  }>;
}

/**
 * Lists the HTML pages under a directory, recursively.
 *
 * @param directory - The directory.
 * @returns The pages' paths.
 */
function pagesOf(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return pagesOf(path);
    return entry.name.endsWith('.html') ? [path] : [];
  });
}

/**
 * Brings a page to the state to check: every scene has run, and the demo shows a verdict and the
 * tutor's answer. A page without the demo is left as it is.
 *
 * @param page - The page.
 * @param right - Whether to pick the right reading, or a wrong one.
 */
async function prepare(page: Page, right: boolean): Promise<void> {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((done) => setTimeout(done, 60));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  const panel = page.locator('[data-panel]:not([hidden])');
  if ((await panel.count()) === 0) return;
  const answer = await panel.getAttribute('data-answer');
  const choices = panel.locator('[data-choice]');
  const wanted = right ? `[data-choice="${answer}"]` : `:not([data-choice="${answer}"])`;
  await choices.and(page.locator(wanted)).first().click();
  await page.locator('[data-ask]').click();
  // The verdict and the answer fade in.
  await page.waitForTimeout(400);
}

/**
 * Goes on to the end of the demo, answering the other sentences wrong, and opens its review.
 * A page without the demo is left as it is.
 *
 * @param page - The page.
 */
async function finish(page: Page): Promise<void> {
  if ((await page.locator('[data-see-review]').count()) === 0) return;
  const next = page.locator('[data-next]:not([hidden])');
  while ((await next.count()) > 0) {
    await next.click();
    const panel = page.locator('[data-panel]:not([hidden])');
    const answer = await panel.getAttribute('data-answer');
    await panel.locator(`[data-choice]:not([data-choice="${answer}"])`).first().click();
  }
  await page.locator('[data-see-review]').click();
  // The review fades in.
  await page.waitForTimeout(400);
}

/**
 * Waits for the tutor's sample conversation to end, when the scroll through the page started
 * it: a message that is still fading in has no contrast to measure yet.
 *
 * @param page - The page.
 */
async function settle(page: Page): Promise<void> {
  await page.waitForFunction(() => {
    const sheet = document.querySelector<HTMLElement>('[data-chat]');
    const shown = Number(sheet?.style.getPropertyValue('--n') ?? '');
    return shown === 0 || shown >= (sheet?.querySelectorAll('.msg').length ?? 0);
  });
  // The last message fades in.
  await page.waitForTimeout(500);
}

/**
 * The broken rules of one page in one theme and one view, one line per element.
 *
 * @param browser - The browser.
 * @param url - The page's address.
 * @param theme - The theme the system asks for.
 * @param view - The way to look at the page.
 * @returns The problems.
 */
async function problemsOf(
  browser: Browser,
  url: string,
  theme: (typeof themes)[number],
  view: View,
): Promise<string[]> {
  const context = await browser.newContext({
    colorScheme: theme,
    viewport: { width: view.width, height: view.height },
    reducedMotion: view.reducedMotion ? 'reduce' : 'no-preference',
  });
  try {
    const page = await context.newPage();
    await page.goto(url, { waitUntil: 'load' });
    await prepare(page, !view.reducedMotion);
    if (view.review) await finish(page);
    await settle(page);
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const violations = await page.evaluate(async (runOnly) => {
      const { axe } = window as unknown as {
        axe: { run(context: Document, options: unknown): Promise<{ violations: Violation[] }> };
      };
      const result = await axe.run(document, { runOnly: { type: 'tag', values: runOnly } });
      return result.violations;
    }, tags);
    return violations.flatMap((violation) =>
      violation.nodes.map((node) => {
        const summary = node.failureSummary?.split('\n').slice(1).join(' ').trim() ?? '';
        return `${violation.id} (${violation.impact}) ${node.target.join(' ')}: ${summary}`;
      }),
    );
  } finally {
    await context.close();
  }
}

const server = Bun.serve({ port: 0, fetch: respond });
const browser = await chromium.launch();
const failures: string[] = [];
try {
  for (const path of pagesOf(dist).sort()) {
    const address = `/${relative(dist, path)}`.replace(/index\.html$/, '');
    for (const theme of themes) {
      for (const view of views) {
        const problems = await problemsOf(browser, `${server.url.origin}${address}`, theme, view);
        for (const problem of problems) {
          failures.push(`${address} [${theme}, ${view.name}] ${problem}`);
        }
      }
    }
  }
} finally {
  await browser.close();
  server.stop(true);
}

if (failures.length > 0) {
  process.stderr.write(`${failures.join('\n')}\n${failures.length} accessibility problems.\n`);
  process.exit(1);
}
process.stdout.write('Every page passes axe-core in both themes, on a phone and on a computer.\n');
