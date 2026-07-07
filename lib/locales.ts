export const locales = ['nl', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'nl';

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  nl: 'Dutch',
};

export const localeNativeLabels: Record<Locale, string> = {
  en: 'English',
  nl: 'Nederlands',
};

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function toLocale(value: FormDataEntryValue | string | null): Locale {
  return typeof value === 'string' && isLocale(value) ? value : defaultLocale;
}

export function localePath(locale: Locale, path = ''): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (normalized === '/') {
    return `/${locale}`;
  }
  return `/${locale}${normalized}`;
}

export function rootLocalePath(locale: Locale, path = ''): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (locale === defaultLocale) {
    return normalized;
  }
  return localePath(locale, normalized);
}

export function languageAlternates(path = ''): Record<string, string> {
  const alternates: Record<string, string> = {};
  for (const locale of locales) {
    alternates[locale] = rootLocalePath(locale, path);
  }
  alternates['x-default'] = rootLocalePath(defaultLocale, path);
  return alternates;
}

export function getSiteUrl(): URL {
  return new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000');
}

export function formatLocaleDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'nl' ? 'nl-NL' : 'en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
