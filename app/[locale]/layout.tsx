import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { fontClassName } from '../fonts';
import { defaultLocale, getSiteUrl, isLocale, locales } from '@/lib/locales';
import '../globals.css';

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: 'Magic Hand | Modern Cleaning Services',
  description:
    'Premium residential, office, and building cleaning by Magic Hand.',
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  // Render the correct SSR lang; invalid locales are rejected by each page.
  const lang = isLocale(locale) ? locale : defaultLocale;

  return (
    <html lang={lang} data-scroll-behavior="smooth" className={fontClassName}>
      <body>{children}</body>
    </html>
  );
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
