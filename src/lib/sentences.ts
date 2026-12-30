/**
 * The three sentences of the "try it yourself" demo: the Japanese, which is the same in every
 * language. The translation, the gloss of each word and the tutor's sample answers are in the
 * messages, in the same order.
 */

/** A word of a sentence. */
interface DemoToken {
  /** The word as written. */
  readonly text: string;
  /** Its reading, empty for a word written in kana. */
  readonly reading: string;
  /** Punctuation that follows it. */
  readonly tail: string;
}

/** A sentence with one marked word to read. */
export interface DemoSentence {
  /** Its words, in order. */
  readonly tokens: readonly DemoToken[];
  /** The index of the marked word. */
  readonly target: number;
  /** The marked word's reading. */
  readonly answer: string;
  /** The readings to pick from, the answer among them. */
  readonly choices: readonly string[];
}

/** The sentences, in the order the demo shows them. */
export const demoSentences: readonly DemoSentence[] = [
  {
    tokens: [
      { text: '私の', reading: 'わたしの', tail: '' },
      { text: '姉を', reading: 'あねを', tail: '' },
      { text: '紹介', reading: 'しょうかい', tail: '' },
      { text: 'します', reading: '', tail: '。' },
    ],
    target: 2,
    answer: 'しょうかい',
    choices: ['しょかい', 'しょうかい', 'じょうかい'],
  },
  {
    tokens: [
      { text: '男は', reading: 'おとこは', tail: '' },
      { text: '一生', reading: 'いっしょう', tail: '、' },
      { text: '子供', reading: 'こども', tail: '' },
      { text: 'である', reading: '', tail: '。' },
    ],
    target: 1,
    answer: 'いっしょう',
    choices: ['いっしょ', 'いちせい', 'いっしょう'],
  },
  {
    tokens: [
      { text: '駅で', reading: 'えきで', tail: '' },
      { text: '友達', reading: 'ともだち', tail: '' },
      { text: 'を', reading: '', tail: '' },
      { text: '待ちます', reading: 'まちます', tail: '。' },
    ],
    target: 1,
    answer: 'ともだち',
    choices: ['ともだち', 'ゆうたち', 'ともたち'],
  },
];
