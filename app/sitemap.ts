import type { MetadataRoute } from 'next';
import { getContentUpdatedAt } from '@/lib/content';
import {
  getSiteUrl,
  languageAlternates,
  locales,
  rootLocalePath,
} from '@/lib/locales';

const paths = ['', '/terms', '/privacy'] as const;

function absoluteUrl(path: string): string {
  return new URL(path, getSiteUrl()).toString();
}

function localizedAlternates(path: string): Record<string, string> {
  return Object.fromEntries(
    Object.entries(languageAlternates(path)).map(([locale, alternatePath]) => [
      locale,
      absoluteUrl(alternatePath),
    ]),
  );
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of paths) {
      const lastModified =
        path === '/terms' || path === '/privacy'
          ? ((await getContentUpdatedAt(path.slice(1), locale)) ?? now)
          : now;

      entries.push({
        url: absoluteUrl(rootLocalePath(locale, path)),
        lastModified,
        changeFrequency: path === '' ? 'weekly' : 'yearly',
        priority: path === '' ? 1 : 0.65,
        alternates: { languages: localizedAlternates(path) },
      });
    }
  }

  return entries;
}
