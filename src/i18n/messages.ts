/** The text of the site, by language. */
import { en, type Messages } from './en.ts';
import { es } from './es.ts';
import { fr } from './fr.ts';
import type { Locale } from './locales.ts';

/** Every language's text. */
export const messages: Readonly<Record<Locale, Messages>> = { en, fr, es };
