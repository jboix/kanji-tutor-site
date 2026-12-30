<h1>
  <img src="docs/logo.svg" width="44" height="44" align="absmiddle" alt="">
  Kanji Tutor site
</h1>

[![Quality](https://github.com/jboix/kanji-tutor-site/actions/workflows/quality.yml/badge.svg)](https://github.com/jboix/kanji-tutor-site/actions/workflows/quality.yml)
[![Site](https://github.com/jboix/kanji-tutor-site/actions/workflows/site.yml/badge.svg)](https://github.com/jboix/kanji-tutor-site/actions/workflows/site.yml)
[![license: MIT](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)

The website of [Kanji Tutor](https://github.com/jboix/kanji-tutor), an open
source web app for reading Japanese kanji in real sentences. The app itself
is at [app.kanjitutor.ch](https://app.kanjitutor.ch/). This site is one page
that shows how the app works, in English, French and Spanish, and is built
for `https://kanjitutor.ch/`.

The site is static. Astro builds it, and Bun runs every script.

## Run it

```sh
bun install
bun run dev        # the site, at the URL Astro prints
bun run build      # the built site in dist/, with the link, head and font checks
bun run preview    # dist/ served the way GitHub Pages serves it
```

## The pages

| Page    | Address | Source                           |
| ------- | ------- | -------------------------------- |
| English | `/`     | `src/pages/index.astro`          |
| French  | `/fr/`  | `src/pages/[locale]/index.astro` |
| Spanish | `/es/`  | `src/pages/[locale]/index.astro` |

All three render `src/components/landing.astro`, which puts the sections in
order: the hero, the reading scene, the demo, the kanji scene, the app's
screens, the tutor, accessibility, the ticker, install, open source and the
closing call.

## The text

Every string a visitor reads is in `src/i18n/en.ts`, `fr.ts` and `es.ts`.
The English file sets the shape, and TypeScript refuses a translation that
misses a string. A test checks that no string is empty and that each
translation keeps the placeholders of the English text.

A string may use a small markup, which `src/lib/rich.ts` turns into HTML:

- `[[日本語]]` is Japanese text, in the Japanese font.
- `{漢|かん}` is a kanji with its furigana.
- `**words**` is strong emphasis.
- `[words](https://…)` is a link.
- `{name}` is a placeholder the page or a script fills in.

The names the site uses for the app's screens and buttons are the app's own,
in each language. Change them here when the app changes them.

## Motion

The page animates as it scrolls. The script in the page's head grants motion
by adding the `motion` class to the root element, unless the visitor asked
their device for reduced motion. Every animation, transition and pinned scene
is declared under `html.motion`, so without the grant the page is a plain
document with every scene in its final state. That is also what a visitor
without JavaScript and a crawler read.

The scripts in `src/scripts` are plain TypeScript, one per part of the page:

| Script            | What it does                                                    |
| ----------------- | --------------------------------------------------------------- |
| `motion.ts`       | Says whether the page animates, and turns motion on and off     |
| `scenes.ts`       | Writes the scroll progress on each scene as `--p` and `--v`     |
| `hero.ts`         | Writes the next kanji of the hero every few seconds             |
| `demo.ts`         | Runs the demo: picking a reading, a word's gloss, the tutor     |
| `chat.ts`         | Plays the tutor's sample conversation once, and again on demand |
| `install.ts`      | Shows the install steps of the visitor's device and browser     |
| `switches.ts`     | The three switches of the accessibility section                 |
| `color-scheme.ts` | The light, dark and system theme toggle                         |

## What is real and what is a sample

- The screenshots in `src/assets/screens` are of the app, in the light and
  the dark theme. They are 390 by 763: the part of an iPhone's 390 by 844
  screen an installed app draws in, between the status bar and the home bar.
  The phone around them is drawn by `src/components/phone.astro`. They show
  the app in English, with the app's mock tutor: the scanned handout, the
  station sign and the corrected sentence are the app's test fixtures.
- The camera that reads a handout, in the tutor's first card, is a drawing
  (`src/components/scan-view.astro`) of that same mock handout. It fades to
  the real screenshot of the lesson.
- The demo's sentences, readings and glosses are fixed text in
  `src/lib/sentences.ts` and the messages.
- The tutor's answers on the page are written in advance, and the page says
  so beside them. No AI runs on this site.
- The stroke paths of the drawn kanji come from
  [KanjiVG](https://kanjivg.tagaini.net/), under CC BY-SA 3.0.

## The fonts

Latin text is in Figtree. Japanese text is in Klee One, the app's Japanese
font. The full Klee One is about 2 MB a weight, so the site ships it cut down
to the characters its pages use: about 90 KB a weight.

- `bun run fonts` reads the Japanese characters of `src`, adds the kana and
  the common punctuation, and writes the two weights and the list of their
  characters to `src/assets/fonts`. The files are committed.
- The build fails when a page holds a Japanese character the list lacks.
  Run `bun run fonts` and commit the result.

Klee One is under the SIL Open Font License, which is beside the files.

## Search engines and assistants

- Each page has its own title and description, a canonical address, and a
  `hreflang` link to each language. The build fails when one is missing.
- `sitemap-index.xml` lists the three pages with their languages.
- The home page describes the app as a `SoftwareApplication` in JSON-LD.
- `/llms.txt` says what the app is in plain text, with the addresses.

## Deployment

The `Site` workflow builds the site and deploys it to GitHub Pages. It runs
on a push to `main` and by hand. `SITE_URL` and `SITE_BASE` set the address
the site is built for. The workflow reads both from GitHub Pages.

## Contributing

See [CONTRIBUTING](docs/CONTRIBUTING.md), the
[code of conduct](docs/CODE_OF_CONDUCT.md) and the
[security policy](docs/SECURITY.md). Report an accessibility barrier as the
[accessibility statement](docs/ACCESSIBILITY.md) describes.

## License

[MIT](LICENSE)
