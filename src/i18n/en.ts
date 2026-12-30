/**
 * The English text of the site, and the shape every language follows. A string may use the markup
 * of `src/lib/rich.ts`: `[[日本語]]`, `{漢|かん}`, `**strong**`, `[link](https://…)`.
 */
export const en = {
  meta: {
    title: 'Kanji Tutor: learn to read kanji in real sentences',
    description:
      'Kanji Tutor is a free, open source web app for reading Japanese kanji in real sentences, from your first kanji up to JLPT N3. No account, and it works offline.',
    imageAlt: 'Kanji Tutor: learn to read kanji in real sentences.',
    keywords: 'kanji, Japanese, reading, JLPT N3, furigana, spaced repetition, open source',
  },
  header: {
    skip: 'Skip to content',
    home: 'Kanji Tutor, top of the page',
    open: 'Open the app',
    scheme: {
      system: 'Colour scheme: system. Switch to light',
      light: 'Colour scheme: light. Switch to dark',
      dark: 'Colour scheme: dark. Switch to system',
    },
  },
  hero: {
    title: 'Learn kanji by reading them',
    lead: 'Real sentences, from your first kanji up to JLPT N3. Free, open source, and it runs in your browser.',
    open: 'Open the app',
    install: 'How to install',
    also: 'Also in',
    scroll: 'Scroll to see how it works',
    pause: 'Pause motion',
    drawn: 'The kanji {char}, written stroke by stroke',
    meanings: ['water', 'mountain', 'fire', 'river', 'tree', 'person'],
  },
  read: {
    eyebrow: 'Read',
    title: 'A sentence first. Readings when you need them.',
    first: 'You start with a whole sentence, not a flashcard.',
    keepScrolling: 'Keep scrolling.',
    second:
      'In a session you type the reading of one marked word. The rest of the sentence is its context.',
    third:
      '**“I wait for my friend at the station.”** Reviews bring each word back shortly before you would forget it.',
  },
  demo: {
    eyebrow: 'Your turn',
    title: 'Try it yourself.',
    lead: 'Pick how the marked word is read. Tap any other word to see what it means.',
    count: '{n} of {total}',
    prompt: 'How is {word} read here?',
    right: 'Right',
    readAs: 'Read as {answer}',
    notQuite: 'Not quite',
    picked: 'You picked {picked}. It is read {answer}.',
    ask: 'Ask',
    askHint: 'Stuck? Ask the tutor for a hint.',
    tutorLabel: 'Tutor · sample',
    sampleNote: 'On this page the answer is written in advance. In the app the tutor answers live.',
    next: 'Next sentence',
    review: 'See the review',
    reviewTitle: 'Review',
    reviewRight: 'Read right',
    reviewAgain: 'To look at again',
    reviewPicked: 'You picked {picked}',
    again: 'Try again',
    sentences: [
      {
        translation: '“Let me introduce my sister.”',
        glosses: ['my', 'older sister (the one introduced)', 'introduction', 'do, polite'],
        hint: 'A hint: it has four beats, and the first kanji ends in a long vowel.',
        why: '[[紹]] has a long vowel, [[しょう]], and [[介]] is [[かい]]: [[しょうかい]]. You hear the same [[しょう]] in [[招待]] ([[しょうたい]], an invitation), which shares the part [[召]]. Without the [[う]] it becomes [[しょかい]], [[初回]], “the first time”.',
      },
      {
        translation: '“A man is a child all his life.”',
        glosses: ['a man (the topic)', 'a whole life', 'child', 'is, in written style'],
        hint: 'A hint: [[生]] has several readings. Here it takes the long one, as in [[一生懸命]].',
        why: '[[生]] here is [[しょう]], so [[一生]] is [[いっしょう]]: one beat longer than [[いっしょ]]. That shorter word is [[一緒]], “together”. One sound apart, and a different word.',
      },
      {
        translation: '“I wait for my friend at the station.”',
        glosses: ['at the station', 'friend', 'marks what is waited for', 'wait, polite'],
        hint: 'A hint: [[友]] keeps its own reading, [[とも]]. Listen for what happens to the first sound of [[達]] after it.',
        why: '[[友]] is [[とも]]. After it, [[達]] softens from [[たち]] to [[だち]]: [[ともだち]]. This softening of the first sound in the second half of a word is called rendaku, and you will meet it often.',
      },
    ],
  },
  kanji: {
    eyebrow: 'Kanji',
    title: 'Every kanji, up close.',
    lead: 'Each one has its own page: its readings, how well you read each, the words you met it in, and the kanji that share a part and a sound with it.',
    drawn: 'The kanji 水, written one stroke at a time on a practice square',
    order: 'The stroke order of 水, in four steps',
    wednesday: 'Wednesday',
    waterSupply: 'water supply',
    caption: 'water · 4 strokes, in order',
  },
  screens: {
    eyebrow: 'The app',
    title: 'A look inside.',
    choose: 'Choose a part of the app',
    show: 'Show: {name}',
    items: [
      {
        name: 'Home',
        title: 'See where you are',
        text: 'Your level in kanji, words and grammar, what you already know, and a short mix for today.',
        alt: 'The home screen: your level in kanji, words and grammar, the practice sets and the lessons',
      },
      {
        name: 'Lessons',
        title: 'Follow the lessons',
        text: 'Themed units in JLPT order, from N5 up. Each one has its words, its grammar, practice and a text to read.',
        alt: 'A lesson, “I am a student”, in five steps: words, grammar, practice, reading and a wrap-up',
      },
      {
        name: 'Read',
        title: 'Read a word in a real sentence',
        text: 'Type its reading. A miss is explained on the spot, and the tutor is one tap away.',
        alt: 'A reading exercise after a wrong answer, with the explanation under it',
      },
      {
        name: 'Kanji',
        title: 'Look at a kanji up close',
        text: 'Its readings, the words you met it in, and the kanji that share a part and a sound.',
        alt: 'The page of the kanji 生: its readings and how well you read each',
      },
      {
        name: 'Write',
        title: 'Draw a kanji you cannot type',
        text: 'Write it with a finger and pick it from the candidates. Recognition runs on your phone.',
        alt: 'The kanji 待 drawn by hand, with the candidates the app recognised',
      },
      {
        name: 'Tutor',
        title: 'Bring your class to the tutor',
        text: 'It reads your handouts, a sign or a menu, and a sentence you write. Or you ask it a question.',
        alt: 'The Tutor tab: scanned lessons, in the wild, write a sentence, ask the tutor and words from class',
      },
    ],
    english: 'The screenshots show the app in English.',
  },
  tutor: {
    title: 'A tutor that reads your homework.',
    lead: 'Photograph a handout, a sign or a menu. Write a sentence of your own. Or ask a question. The tutor works from what you bring it.',
    keyNote:
      'The tutor runs on Google’s Gemini with your own API key from [Google AI Studio](https://aistudio.google.com/apikey). The key stays in your browser. Reading, the dictionary, kanji pages and handwriting all work without one.',
    jobsLabel: 'What the tutor does',
    jobs: [
      {
        name: 'Scanned lessons',
        title: 'Scan your homework',
        text: 'Photograph a handout from class. The tutor reads it and makes a lesson of it: its kanji, its grammar and its exercises. What you learn there comes back in your daily reviews.',
        alt: 'A scanned lesson, “Weather and plans”, with its kanji, its grammar and its exercises',
      },
      {
        name: 'In the wild',
        title: 'Read a sign or a menu',
        text: 'Photograph Japanese out in the world. The tutor reads it, and you see which kanji you already know. Add the words that are new to you, and practise them with the rest.',
        alt: 'A photo of a station sign with each kanji outlined: you can read five of the eight',
      },
      {
        name: 'Write a sentence',
        title: 'Write a sentence of your own',
        text: 'Say something true about yourself with a grammar point. The tutor reads it, says what works and gives you one thing to try.',
        alt: 'A sentence marked “Needs work”, with one correction and the tutor’s reason for it',
      },
    ],
    askTitle: 'Stuck? Ask the tutor.',
    askLead:
      'The red seal is on every screen. Tap it to ask about what you are looking at, then keep asking.',
    sheetTitle: 'Your tutor',
    sheetAbout: '· About [[{静|しず}か]]',
    replay: 'Replay',
    label: 'Tutor · sample',
    chatLabel: 'A sample conversation with the tutor. Scroll to read it.',
    chat: [
      'How do I say “it was quiet”? [[静かかった]]?',
      'Close. [[{静|しず}か]] is a [[な]]-adjective, so it cannot take [[かった]]. It borrows [[だ]]: [[{静|しず}かだった]], or [[{静|しず}かでした]] when you are being polite. [[かった]] belongs to [[い]]-adjectives: [[{高|たか}い]] becomes [[{高|たか}かった]].',
      'How do I tell which kind an adjective is?',
      'Look at the ending. One that ends in [[い]], like [[{高|たか}い]] or [[{新|あたら}しい]], is almost always an [[い]]-adjective. Two traps: [[きれい]] and [[{嫌|きら}い]] end in [[い]] but are [[な]]-adjectives. So [[きれいだった]], never [[きれかった]].',
      'And the feminine? The plural?',
      'There is neither. Japanese adjectives have no gender and no plural. [[{静|しず}かな{町|まち}]] is “a quiet town” or “quiet towns”: the rest of the sentence tells you which.',
    ],
  },
  accessibility: {
    eyebrow: 'Accessibility',
    titleBefore: 'Built with ',
    titleRing: 'accessibility',
    titleAfter: ' in mind.',
    lead: 'Kanji Tutor aims for WCAG 2.2 at level AA, and every change is tested for it: each screen and its main states, in the light and the dark theme.',
    notes: 'Accessibility notes',
    report: 'Report a barrier',
    tryTitle: 'Try it on this page',
    switches: [
      {
        label: 'Stop all motion',
        text: 'The app follows your device’s reduce motion setting. So does this page, and this switch does the same by hand.',
      },
      {
        label: 'Take the colour away',
        text: 'Right and wrong answers still read the same: each has a word and a mark.',
      },
      {
        label: 'Show every tap target',
        text: 'In the app each one is at least 44 × 44 px, checked on every change.',
      },
    ],
    tiles: [
      {
        title: 'Big enough to tap',
        text: 'Every tap target is at least 44 × 44 px. The square above is that size.',
      },
      {
        title: 'Contrast, checked',
        text: 'Every text colour is tested against its background, in the light and the dark theme.',
      },
      {
        title: 'A focus ring you can see',
        text: 'Move through the app with a keyboard and you always see where you are.',
      },
      {
        title: 'Never colour alone',
        text: 'A right or a wrong answer always carries a word and a mark.',
      },
      {
        title: 'Typing always works',
        text: 'Answer by typing at any time, instead of by voice or by drawing.',
      },
      {
        title: 'Charts come with a table',
        text: 'Every chart is paired with the same numbers as text.',
      },
    ],
  },
  ticker: {
    label: 'Quiet, and yours',
    items: [
      'Works offline',
      'No account',
      'No streaks, no points',
      'Your data stays in your browser',
    ],
  },
  install: {
    eyebrow: 'Install',
    title: 'No store. Straight to your home screen.',
    lead: 'Kanji Tutor is a web app, so there is nothing to download from a store. On your home screen it opens full screen, works offline and keeps your progress on your device.',
    group: 'Your device',
    devices: { iphone: 'iPhone', android: 'Android', computer: 'Computer' },
    tablet: 'iPad',
    picked: 'Picked for your device: {device}, {browser}.',
    showing: 'Steps for: {device}, {browser}.',
    anyBrowser: 'your browser',
    chromeOrEdge: 'Chrome or Edge',
    shareIcon: 'the Share icon',
    menuIcon: 'three dots',
    steps: {
      'iphone.safari': [
        'Open **{app}** in Safari.',
        'Tap **Share** {share}. If you cannot see it, tap ··· first.',
        'Choose **Add to Home Screen**, then Add.',
      ],
      'iphone.other': [
        'Open **{app}** in {browser}.',
        'Tap **Share** {share}, in the address bar or in the menu.',
        'Choose **Add to Home Screen**, then Add.',
      ],
      'android.chrome': [
        'Open **{app}** in Chrome.',
        'Open the menu {menu} at the top right.',
        'Tap **Add to Home screen**, or Install app.',
      ],
      'android.other': [
        'Open **{app}** in {browser}.',
        'Open the browser’s menu.',
        'Tap **Add to Home screen**, or Install.',
      ],
      'computer.chrome': [
        'Open **{app}** in {browser}.',
        'Click the install icon at the right of the address bar.',
        'Confirm with **Install**. It opens in its own window.',
      ],
      'computer.safari': [
        'Open **{app}** in Safari.',
        'In the menu bar, choose **File**, then Add to Dock.',
        'Confirm with **Add**. It opens in its own window.',
      ],
      'computer.firefox': [
        'Open **{app}** in Firefox. It works the same in a tab.',
        'Bookmark it or pin the tab to keep it close.',
        'For a window of its own, open it in Chrome or Edge and install it there.',
      ],
    },
    open: 'Open {app}',
  },
  openSource: {
    title: 'Open source',
    lead: 'Public under the MIT licence. Read it, run it, or send a fix.',
    github: 'View on GitHub',
    credits:
      'Dictionary data from JMdict, KANJIDIC2 and KRADFILE (EDRDG), sentences from Tatoeba, stroke paths from KanjiVG.',
    licences: 'Licences',
  },
  closing: {
    title: 'Start learning now.',
    open: 'Open the app',
  },
  footer: {
    links: 'Footer',
    open: 'Open the app',
    accessibility: 'Accessibility',
    github: 'GitHub',
    licences: 'Licences',
    site: 'This site’s source',
    language: 'Language',
  },
  notFound: {
    title: 'Page not found',
    lead: 'This address has no page.',
    home: 'Go to the home page',
  },
};

/** The text of the site in one language. */
export type Messages = typeof en;
