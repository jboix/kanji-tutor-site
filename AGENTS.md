# AGENTS.md: standing instructions for the Kanji Tutor site

This file applies to every change in this repository.

## What this project is

The website of Kanji Tutor: one page, in English, French and Spanish, that
shows how the app works and how to install it. Astro builds it as static
files, and Bun runs every script. Read the [README](README.md) first.

## Non-negotiable rules

1. **Every claim about the app is true of the app.** A sentence here says
   what the app does today. The names of its screens and buttons are the
   app's own, in each language. Do not invent a tagline, a feature or a
   number.

2. **A sample says it is a sample.** The tutor's answers on the page are
   written in advance, and the page says so beside them. No AI runs on this
   site, at build time or in the browser.

3. **The copy changes in three languages at once.** A string is added,
   changed or removed in `src/i18n/en.ts`, `fr.ts` and `es.ts` in the same
   commit.

4. **No gamification.** No streaks, points, badges, levels, confetti or
   celebratory copy, here as in the app.

5. **The crimson is the tutor's.** `--ai` and `--seal` are for the 解 seal
   and the "Tutor" line of an answer. The text of an answer is ink. Japanese
   text is always in Klee One, through `lang="ja"`.

6. **Motion is granted, never assumed.** An animation, a transition or a
   pinned scene is declared under `html.motion`. Without that class the page
   shows every scene in its final state.

7. **Static output only.** No server rendering, no client framework. A
   page's script is plain TypeScript in `src/scripts`.

8. **Every internal link goes through `link()`** in `src/lib/url.ts`, so the
   site works at a domain's root and under a path.

9. **Colours, fonts and radii come from `src/styles/tokens.css`.** They are
   the app's own tokens. Change them when the app changes them.

10. **The Japanese font holds what the pages show.** Klee One is cut down to
    the characters the pages use. After adding Japanese text, run
    `bun run fonts` and commit the files it writes.

11. **Do not weaken a gate to get it green.** Fix the code, the link, or the
    page.

## Before writing code

- Check whether the logic belongs in `src/lib`, where it is a pure function
  with a test, or in `src/scripts`, which only reads and changes the page.
- Library versions here are newer than most training data. Read the installed
  type definitions before using an Astro or Bun API.

## While writing code

- Relative imports with the `.ts` extension. No path aliases.
- `import type` for type-only imports.
- TSDoc on every declaration, exported or not, describing the contract.
- Comments explain **why**.
- Sizes of text are in `rem`, so the page follows the visitor's font size.
- A control is at least 44 by 44 CSS pixels.
- Prefer the platform and Bun's own APIs over a package. A new dependency
  needs one sentence of reason in the commit body.

## Writing

Documentation, comments, commit messages and every string a visitor reads use
direct language. The page is not an exception.

- Write plain declarative sentences. State the fact, then at most one
  sentence of why.
- Write subject, verb, object. Address the reader as "you" and say what they
  can do.
- No em-dashes. Use commas, colons, parentheses, periods.
- No aphorisms or clever turns.
- No superlative without a measurement beside it.
- French takes a no-break space before `:`, `;`, `?` and `!`, and inside
  `«` and `»`.

## Commits

- Conventional Commits, enforced by commitlint. A body is required.
- `chore` for tooling, `docs` for this repository's own docs, `feat` and
  `fix` for the page and the scripts.
- Small commits, each passing `bun run verify`.
- Husky runs Biome on staged files before a commit, commitlint on the
  message, and `bun run verify` before a push. Do not skip hooks.

## Before declaring a change complete

Run the gates and report their actual output:

```sh
bun run lint
bun run docs:check
bun run knip
bun run test
bun run build
bun run check:a11y
bun run typecheck
```

`bun run verify` chains them. `bun run build` includes the link check and the
checks of every page's head tags and of the Japanese font. Then look at the page: `bun run preview`, on
a phone's width first, in both themes, with and without reduced motion.

## When something seems wrong

- A name on the page that differs from the app is a bug here. The app's
  messages are in `apps/web/src/i18n` of its repository.
- If a gate looks wrong, say so and stop. Do not change it silently.
