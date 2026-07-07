import { notFound } from 'next/navigation';
import { HomePage } from '../components/HomePage';
import { isLocale } from '@/lib/locales';
import { canonicalFor, homeMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  return homeMetadata(locale, canonicalFor(locale));
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <HomePage locale={locale} />;
}
