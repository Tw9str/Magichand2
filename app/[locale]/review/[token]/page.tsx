import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/locales';
import { ReviewPageContent } from '../../../review/ReviewPageContent';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Leave a review | Magic Hand',
  robots: { index: false, follow: false },
};

export default async function LocalizedReviewPage({
  params,
}: {
  params: Promise<{ locale: string; token: string }>;
}) {
  const { locale, token } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return <ReviewPageContent token={token} locale={locale} />;
}
