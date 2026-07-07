import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/locales';
import { SegmentTabs } from '../../SegmentTabs';
import { sections } from '../sections';

export default async function AdminContentLocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  return (
    <div className="grid gap-5">
      <SegmentTabs
        base={`/admin/content/${locale}`}
        label="Content sections"
        tabs={sections.map(({ name, slug }) => ({ name, slug }))}
      />

      {children}
    </div>
  );
}
