/**
 * The kanji the page draws. The stroke paths are KanjiVG's (CC BY-SA 3.0), the ones the app's
 * loader draws, in a 109 by 109 box and in writing order.
 */

/** A kanji the hero writes, with one reading. The meaning is in the messages. */
export interface DrawnKanji {
  /** The character. */
  readonly char: string;
  /** A reading, in kana. */
  readonly reading: string;
  /** Its strokes, in writing order. */
  readonly strokes: readonly string[];
}

/** The kanji the hero writes, in turn. Each has four strokes at most. */
export const heroKanji: readonly DrawnKanji[] = [
  {
    char: '水',
    reading: 'みず',
    strokes: [
      'M52.77,15.08c1.08,1.08,1.67,2.49,1.76,5.52c0.4,14.55-0.26,62.16-0.26,67.12c0,9.78-7.52,0.03-9.02-1.22',
      'M17.5,45.75c1.75,0.62,3.73,0.43,5.25,0C25.88,44.88,36.09,41,38.59,40s4.47,1.24,3.75,3.5C39,54,28.25,69,19,74.75',
      'M81.22,27.5c-0.22,1.25-0.72,2.25-1.52,2.97c-5.64,5.1-12.45,9.78-22.45,13.78',
      'M57,46c8.82,10.73,19.23,21.46,28.42,27.42c2.16,1.4,4.52,3,7.08,3.58',
    ],
  },
  {
    char: '山',
    reading: 'やま',
    strokes: [
      'M52.49,15.5c1.38,1.38,2.26,3.5,2.26,5.75c0,0.75-0.22,58.3-0.25,59.25',
      'M21.49,54.5c0.88,0.88,1.39,2.25,1.26,3.75c-0.58,6.99-1,16-2.5,23c-0.7,3.26,0.11,4,2,3.75c17-2.25,47.12-5.12,65.5-6',
      'M89.24,49c0.94,0.94,1.64,2.38,1.51,4.25c-0.25,3.68-1.83,20.3-2.55,28.77c-0.22,2.64-0.39,4.51-0.45,4.98',
    ],
  },
  {
    char: '火',
    reading: 'ひ',
    strokes: [
      'M24.25,34c3.27,3.33,8.5,13,9.5,17.75',
      'M83,27.25c0.5,1.38,0.22,2.74-0.5,4.25c-2.38,5-7.5,12.12-12.75,17.25',
      'M52.5,14.25c1,1.25,1.5,3.12,1.5,5C54,69,39.62,80,21,91.5',
      'M52.75,50c12.49,14.06,25.01,28.42,33.62,36.13c2.7,2.42,4.9,4.02,8.38,4.87',
    ],
  },
  {
    char: '川',
    reading: 'かわ',
    strokes: [
      'M27.22,25.68c0.91,1.57,1.18,3.45,1.19,5.37C28.5,43.5,28.5,69,17.39,84.15',
      'M53.75,23.63c0.94,0.94,1.41,2.37,1.41,3.9c0,0.58-0.01,28.48-0.08,41.71c-0.02,3.31-0.04,5.74-0.06,6.63',
      'M85.56,15.63c1.09,1.09,1.76,2.62,1.76,4.25c0,0.74,0.23,46.86,0.09,66.12c-0.03,4.31-0.06,7.61-0.09,8.63',
    ],
  },
  {
    char: '木',
    reading: 'き',
    strokes: [
      'M19.5,39.86c2.45,0.57,5.23,0.8,8.04,0.57C40.75,39.38,63,36.5,79.78,36.15c2.8-0.06,4.54,0.1,7.34,0.5',
      'M51.75,10.5c1.19,1.19,2,3,2,5c0,8.65,0,55.15-0.14,74.75c-0.03,4.19-0.07,7.15-0.11,8.25',
      'M50.75,39.5c0,1.12-0.61,2.44-1.42,3.95C41.75,57.5,26.7,73.93,15.75,80.25',
      'M54.5,39c4.62,6,23,25.75,31.76,34.61c2.27,2.29,4.61,4.39,7.49,5.64',
    ],
  },
  {
    char: '人',
    reading: 'ひと',
    strokes: [
      'M54.5,20c0.37,2.12,0.23,4.03-0.22,6.27C51.68,39.48,38.25,72.25,16.5,87.25',
      'M46,54.25c6.12,6,25.51,22.24,35.52,29.72c3.66,2.73,6.94,4.64,11.48,5.53',
    ],
  },
];

/** The most strokes a kanji of the hero has: the hero holds that many paths. */
export const heroStrokes = 4;

/** The length of each stroke of 水, a little over the path's own, for the drawing on scroll. */
export const waterStrokeLengths: readonly number[] = [88, 69, 31, 48];

/** The rows of kanji that drift behind the hero. */
export const kanjiWall: readonly string[] = [
  '日月火水木金土山川田人口目耳手足上下左右大中小',
  '学校先生年時間分今何語読書聞話見行来食飲買休',
  '会言名前後東西南北春夏秋冬朝昼夜天気雨雪花',
  '駅電車道店家族友達父母兄弟姉妹男女子犬猫魚',
  '一二三四五六七八九十百千万円本半毎週新古長',
  '白黒赤青高安多少早明暗強弱近遠思知使作始終',
];

/** The kanji that circle the open source section. */
export const kanjiRing = '山川口日月木人大中水火田上下小土';
