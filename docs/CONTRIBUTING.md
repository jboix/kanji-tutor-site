# Contributing to the Kanji Tutor site

Thank you for helping. This page says how to run the site, what the gates
check, and where things live.

## Set up

You need [Bun](https://bun.sh), at the version in `.tool-versions`, and git.

```sh
bun install
bun run verify    # everything CI checks
bun run dev       # the site, at the URL Astro prints
```

`bun run check:a11y` runs a browser. Install it once with
`bunx playwright install chromium`.

## The gates

| Command              | Tool        | What it catches                                                                                       |
| -------------------- | ----------- | ----------------------------------------------------------------------------------------------------- |
| `bun run lint`       | Biome       | Formatting and lint rules                                                                             |
| `bun run docs:check` | remark      | Markdown formatting, broken links and anchors                                                         |
| `bun run knip`       | knip        | Dead code, unused exports and dependencies                                                            |
| `bun run test`       | Bun         | The markup, link and install logic, and the three translations                                        |
| `bun run build`      | Astro       | The pages build, every link resolves, every head is complete, the Japanese font holds every character |
| `bun run check:a11y` | axe-core    | Every built page, in both themes, against WCAG 2.2 A and AA                                           |
| `bun run typecheck`  | astro check | Type errors in pages, components and scripts                                                          |

## Where things live

| Path                    | What it holds                                          |
| ----------------------- | ------------------------------------------------------ |
| `src/i18n`              | Every string, in English, French and Spanish           |
| `src/lib`               | Pure logic and fixed data, each logic file with a test |
| `src/pages`             | One file per address                                   |
| `src/components`        | The sections of the page                               |
| `src/scripts`           | The page's behaviour, in plain TypeScript              |
| `src/styles/tokens.css` | The app's colours, fonts and radii                     |
| `src/assets/screens`    | The app's screenshots, light and dark                  |
| `src/assets/fonts`      | Klee One, cut down to the characters the pages use     |
| `scripts`               | The checks the build and CI run                        |

## Common changes

- **A sentence on the page.** Change it in `src/i18n/en.ts`, `fr.ts` and
  `es.ts`. The test fails when a translation misses a placeholder.
- **New Japanese text.** If the build says the Japanese font lacks a
  character, run `bun run fonts` and commit the files it writes.
- **A new language.** Add it to `src/i18n/locales.ts` and
  `astro.config.mjs`, write its messages, and add it to `languages` in
  `scripts/check-meta.ts`.
- **A new screenshot.** Take it in the app at 390 by 763, in the light and
  the dark theme, and replace the two files in `src/assets/screens`.
- **A new section.** Write its component, add it to
  `src/components/landing.astro`, and declare its motion under
  `html.motion`.

## Commits

Commits follow [Conventional Commits](https://www.conventionalcommits.org),
and a body is required. `bun install` sets up the git hooks through husky:
`commit-msg` runs commitlint, `pre-commit` runs Biome and the docs check, and
`pre-push` runs `bun run verify`.

## Style

If `bun run verify` passes, the style is right. The writing rules are in
[AGENTS.md](../AGENTS.md), and they apply to the page too.
