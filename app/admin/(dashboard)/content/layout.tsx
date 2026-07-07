import type { ReactNode } from 'react';
import { localeLabels, locales } from '@/lib/locales';
import { SegmentTabs } from '../SegmentTabs';

export default function AdminContentLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="grid gap-5">
      <div>
        <h1 className="font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-tight">
          Site content
        </h1>
        <p className="mt-1 text-[0.95rem] font-bold text-ink-soft">
          Edit every public-site text, button, link, image, and background per
          language. Choose a language first, then a section.
        </p>
      </div>

      <SegmentTabs
        base="/admin/content"
        label="Content languages"
        tabs={locales.map((locale) => ({
          name: localeLabels[locale],
          slug: locale,
        }))}
      />

      {children}
    </div>
  );
}
