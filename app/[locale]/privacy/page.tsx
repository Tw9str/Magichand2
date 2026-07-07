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

  return legalMetadata(locale, 'privacy', canonicalFor(locale, '/privacy'));
}

export default async function LocalizedPrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <LegalPage prefix="privacy" locale={locale} />;
}
