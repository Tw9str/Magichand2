import { notFound } from 'next/navigation';
import { LegalPage } from '../../components/LegalPage';
import { isLocale } from '@/lib/locales';
import { canonicalFor, legalMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }

  return legalMetadata(locale, 'terms', canonicalFor(locale, '/terms'));
}

export default async function LocalizedTermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <LegalPage prefix="terms" locale={locale} />;
}
