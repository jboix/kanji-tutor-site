import { expect, test } from 'bun:test';
import { defaultVariants, detect, devices, variants } from './install.ts';

const agents = {
  iphoneSafari:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
  iphoneChrome:
    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/131.0 Mobile/15E148 Safari/604.1',
  ipad: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
  androidChrome:
    'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  samsung:
    'Mozilla/5.0 (Linux; Android 14; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/25.0 Chrome/121.0.0.0 Mobile Safari/537.36',
  macSafari:
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15',
  firefox: 'Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0',
  edge: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0',
  chrome:
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
};

test('an iPhone in Safari gets the Safari steps', () => {
  expect(detect(agents.iphoneSafari, 5)).toEqual({
    device: 'iphone',
    variant: 'iphone.safari',
    browser: 'Safari',
    tablet: false,
  });
});

test('an iPhone in another browser gets the steps that name it', () => {
  expect(detect(agents.iphoneChrome, 5)).toMatchObject({
    variant: 'iphone.other',
    browser: 'Chrome',
  });
});

test('an iPad says it is a Mac, and its touch screen tells them apart', () => {
  expect(detect(agents.ipad, 5)).toMatchObject({ device: 'iphone', tablet: true });
  expect(detect(agents.macSafari, 0)).toMatchObject({
    device: 'computer',
    variant: 'computer.safari',
  });
});

test('Android: Chrome has its own steps, the others share a set', () => {
  expect(detect(agents.androidChrome, 5)).toMatchObject({ variant: 'android.chrome' });
  expect(detect(agents.samsung, 5)).toMatchObject({
    variant: 'android.other',
    browser: 'Samsung Internet',
  });
});

test('a computer: Edge installs like Chrome, Firefox does not install', () => {
  expect(detect(agents.edge, 0)).toMatchObject({ variant: 'computer.chrome', browser: 'Edge' });
  expect(detect(agents.chrome, 0)).toMatchObject({ variant: 'computer.chrome', browser: 'Chrome' });
  expect(detect(agents.firefox, 0)).toMatchObject({ variant: 'computer.firefox' });
});

test('an unknown browser gets the computer steps for Chrome', () => {
  expect(detect('', 0)).toMatchObject({ device: 'computer', variant: 'computer.chrome' });
});

test('every device has default steps the page holds', () => {
  for (const device of devices) {
    expect(variants).toContain(defaultVariants[device]);
    expect(defaultVariants[device].startsWith(`${device}.`)).toBe(true);
  }
});
