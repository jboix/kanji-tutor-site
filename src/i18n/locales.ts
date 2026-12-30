/** The languages of the site: the app's three interface languages. */

/** Every language, the default first. */
export const locales = ['en', 'fr', 'es'] as const;

/** A language of the site. */
export type Locale = (typeof locales)[number];

/** The language served at the site's root. */
export const defaultLocale: Locale = 'en';

/** Each language's own name, as its speakers write it. */
export const localeNames: Readonly<Record<Locale, string>> = {
  en: 'English',
  fr: 'Français',
  es: 'Español',
};

/** The Open Graph code of each language. */
export const openGraphLocales: Readonly<Record<Locale, string>> = {
  en: 'en_US',
  fr: 'fr_FR',
  es: 'es_ES',
};

/**
 * The site path of a language's page.
 *
 * @param locale - The language.
 * @returns An empty path for the default language, `fr/` or `es/` for the others.
 */
export function localePath(locale: Locale): string {
  return locale === defaultLocale ? '' : `${locale}/`;
}

/**
 * Whether a string names a language of the site.
 *
 * @param value - The string, such as a route parameter.
 * @returns Whether it is a language.
 */
export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
