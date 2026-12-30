/** `llms.txt`: what the site and the app are, in plain text, for a language model that asks. */
import type { APIRoute } from 'astro';
import { localeNames, localePath, locales } from '../i18n/locales.ts';
import { messages } from '../i18n/messages.ts';
import { appUrl, links, siteName } from '../lib/site.ts';
import { absoluteLink } from '../lib/url.ts';

export const GET: APIRoute = ({ site }) => {
  const text = messages.en;
  const lines = [
    `# ${siteName}`,
    '',
    `> ${text.meta.description}`,
    '',
    `${text.read.first} ${text.screens.items.map((item) => item.text).join(' ')}`,
    '',
    `${text.ticker.items.join('. ')}. ${text.openSource.lead}`,
    '',
    '## Pages',
    '',
    ...locales.map(
      (locale) =>
        `- [${messages[locale].meta.title}](${absoluteLink(localePath(locale), site)}): ${localeNames[locale]}`,
    ),
    '',
    '## Links',
    '',
    `- [The app](${appUrl})`,
    `- [Source code](${links.repository})`,
    `- [Accessibility notes](${links.accessibility})`,
    `- [Licences of the data](${links.licences})`,
    '',
  ];
  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
