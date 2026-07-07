import type { Metadata } from 'next';
import { getContent, getSettings } from './content';
import type { Locale } from './locales';
import { languageAlternates, rootLocalePath } from './locales';

export async function homeMetadata(
  locale: Locale,
  canonical: string,
): Promise<Metadata> {
  const [settings, content] = await Promise.all([
    getSettings(),
    getContent(locale),
  ]);

  return {
    title: `${settings.businessName} | ${content['hero.heading']}`,
    description: content['hero.subheading'],
    alternates: {
      canonical,
      languages: languageAlternates(),
    },
    openGraph: {
      title: `${settings.businessName} | ${content['hero.heading']}`,
      description: content['hero.subheading'],
      url: canonical,
      locale: locale === 'nl' ? 'nl_NL' : 'en_US',
      alternateLocale: locale === 'nl' ? ['en_US'] : ['nl_NL'],
      siteName: settings.businessName,
      type: 'website',
    },
  };
}

export async function legalMetadata(
  locale: Locale,
  prefix: 'terms' | 'privacy',
  canonical: string,
): Promise<Metadata> {
  const [settings, content] = await Promise.all([
    getSettings(),
    getContent(locale),
  ]);
  const path = `/${prefix}`;

  return {
    title: `${content[`${prefix}.title`]} | ${settings.businessName}`,
    description: content[`${prefix}.body`].split('\n')[0],
    alternates: {
      canonical,
      languages: languageAlternates(path),
    },
    openGraph: {
      title: `${content[`${prefix}.title`]} | ${settings.businessName}`,
      description: content[`${prefix}.body`].split('\n')[0],
      url: canonical,
      locale: locale === 'nl' ? 'nl_NL' : 'en_US',
      alternateLocale: locale === 'nl' ? ['en_US'] : ['nl_NL'],
      siteName: settings.businessName,
      type: 'article',
    },
  };
}

export function canonicalFor(locale: Locale, path = ''): string {
  return rootLocalePath(locale, path);
}
