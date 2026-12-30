/**
 * Which install steps a visitor needs. The page holds the steps of every device and browser, and
 * shows the ones this module picks from the browser's own description of itself.
 */

/** The devices the install section has a tab for. */
export const devices = ['iphone', 'android', 'computer'] as const;

/** A device with its own install steps. */
export type Device = (typeof devices)[number];

/** The sets of steps the page holds, one per device and kind of browser. */
export const variants = [
  'iphone.safari',
  'iphone.other',
  'android.chrome',
  'android.other',
  'computer.chrome',
  'computer.safari',
  'computer.firefox',
] as const;

/** A set of install steps. */
export type Variant = (typeof variants)[number];

/** The steps a tab shows when the visitor picks a device that is not their own. */
export const defaultVariants: Readonly<Record<Device, Variant>> = {
  iphone: 'iphone.safari',
  android: 'android.chrome',
  computer: 'computer.chrome',
};

/** What the page learned about the visitor's device. */
export interface Detected {
  /** The tab to open. */
  readonly device: Device;
  /** The steps to show. */
  readonly variant: Variant;
  /** The browser's name, which is the same in every language. */
  readonly browser: string;
  /** Whether the device is an iPad, which shares the iPhone's steps. */
  readonly tablet: boolean;
}

/**
 * The first name whose pattern matches.
 *
 * @param userAgent - The browser's user agent string.
 * @param candidates - Patterns with the name each one means, in order.
 * @param fallback - The name when none matches.
 * @returns The name.
 */
function firstMatch(
  userAgent: string,
  candidates: ReadonlyArray<readonly [RegExp, string]>,
  fallback: string,
): string {
  return candidates.find(([pattern]) => pattern.test(userAgent))?.[1] ?? fallback;
}

/**
 * Reads the device and the browser from a user agent string.
 *
 * @param userAgent - `navigator.userAgent`.
 * @param touchPoints - `navigator.maxTouchPoints`. An iPad says it is a Mac, with a touch screen.
 * @returns The device, the steps to show and the browser's name.
 */
export function detect(userAgent: string, touchPoints: number): Detected {
  const touchMac = /Macintosh/.test(userAgent) && touchPoints > 1;
  if (/iPhone|iPod|iPad/.test(userAgent) || touchMac) {
    const browser = firstMatch(
      userAgent,
      [
        [/CriOS/, 'Chrome'],
        [/FxiOS/, 'Firefox'],
        [/EdgiOS/, 'Edge'],
      ],
      'Safari',
    );
    return {
      device: 'iphone',
      variant: browser === 'Safari' ? 'iphone.safari' : 'iphone.other',
      browser,
      tablet: touchMac || /iPad/.test(userAgent),
    };
  }
  if (/Android/.test(userAgent)) {
    const browser = firstMatch(
      userAgent,
      [
        [/SamsungBrowser/, 'Samsung Internet'],
        [/Firefox/, 'Firefox'],
        [/EdgA/, 'Edge'],
        [/OPR/, 'Opera'],
      ],
      'Chrome',
    );
    return {
      device: 'android',
      variant: browser === 'Chrome' ? 'android.chrome' : 'android.other',
      browser,
      tablet: false,
    };
  }
  const browser = firstMatch(
    userAgent,
    [
      [/Edg\//, 'Edge'],
      [/Firefox/, 'Firefox'],
      [/Chrome|Chromium/, 'Chrome'],
      [/Safari/, 'Safari'],
    ],
    'Chrome',
  );
  const variant =
    browser === 'Firefox'
      ? 'computer.firefox'
      : browser === 'Safari'
        ? 'computer.safari'
        : 'computer.chrome';
  return { device: 'computer', variant, browser, tablet: false };
}
