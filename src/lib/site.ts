/** The facts about the project every page shares. */

/** The product's name. */
export const siteName = 'Kanji Tutor';

/** Where the app itself is served. */
export const appUrl = 'https://app.kanjitutor.ch/';

/** The app's address as a visitor types it. */
export const appHost = 'app.kanjitutor.ch';

/** The app's repository. */
const appRepository = 'https://github.com/jboix/kanji-tutor';

/** The addresses the page links to outside the site. */
export const links = {
  repository: appRepository,
  licences: `${appRepository}#licences`,
  accessibility: `${appRepository}/blob/main/docs/ACCESSIBILITY.md`,
  barrier: `${appRepository}/issues/new?template=03_accessibility.yml`,
  site: 'https://github.com/jboix/kanji-tutor-site',
  geminiKey: 'https://aistudio.google.com/apikey',
} as const;
