# Accessibility

The Kanji Tutor site aims to meet [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
at level AA. Nobody has audited it by hand, so this is a goal, not a claim of
conformance. The app has its own
[accessibility notes](https://github.com/jboix/kanji-tutor/blob/main/docs/ACCESSIBILITY.md).

## How it is checked

- axe-core checks every built page for WCAG 2.0, 2.1 and 2.2 A and AA, in the light and the dark theme, in Chromium. It checks each page at a phone's width and at a computer's width while it animates, and at a phone's width with reduced motion, where every scene is in its final state.
- Before the check a reading is picked in the demo and the tutor is asked, so the verdict and the tutor's answer are checked too. On the computer the demo is played to its end, so its review is checked.
- Biome's accessibility lint rules run on the code.
- The build checks every link, and that every page has its own title, a description, its language and a link to each translation.

## What the site does

- A skip link at the top of every page jumps to the content.
- Every page declares its language, and Japanese text is marked as Japanese.
- The theme follows the system's light or dark setting, and you can change it.
- A visible focus ring shows on keyboard focus.
- Every control is at least 44 by 44 CSS pixels.
- The page animates only when your device has not asked for reduced motion. The pause button at the top and the "Stop all motion" switch stop every animation and every scroll scene.
- With reduced motion, or without JavaScript, the page is a plain document: every scene shows its final state and all of its text.
- A right and a wrong answer in the demo each carry a word and a mark, never colour alone.
- The phone's screen changes with the buttons under it, not only with the scroll.
- The tutor's sample conversation scrolls in a window you can reach and scroll with a keyboard, and "Replay" plays it again.
- Text sizes are in `rem`, so the page follows your browser's font size.

## Known limitations

- axe-core finds part of the WCAG issues, about 57% by its maker Deque's count. The rest needs a review by hand, which has not been done.
- VoiceOver, TalkBack, NVDA and JAWS have not been tested by hand.
- Windows high contrast mode (forced colours) has not been checked.
- The kanji wall behind the headline and the two sliding lines of large type are decoration drawn by the style sheet. The sliding lines' four facts are also a list in the page, which a screen reader reads once. The outlined line cannot be measured by a contrast checker.
- A word of the large sentence in the reading scene waits at half strength until you scroll to it. It stays above 3:1 against the page, the minimum for text of that size.
- The screenshots show the app in English on every page. Their descriptions are translated.
- Without JavaScript the demo cannot be answered, the phone shows the parts of the app side by side in a row that scrolls, and the install steps are the usual ones of each device: Safari on an iPhone, Chrome on Android, Chrome or Edge on a computer.

## Report a barrier

[Open an accessibility issue](https://github.com/jboix/kanji-tutor-site/issues/new?template=03_accessibility.yml)
and say what stopped you, on which page, with which device, browser and
assistive technology. Every report is read. There is no fixed timeline for
a fix.
