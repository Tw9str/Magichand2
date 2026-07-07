import { notFound } from 'next/navigation';
import {
  contentDefinitions,
  getAverageRating,
  getContent,
} from '@/lib/content';
import { isLocale } from '@/lib/locales';
import { SectionForm } from '../../ContentForm';
import { getSection } from '../../sections';

export const dynamic = 'force-dynamic';

export default async function AdminContentSectionPage({
  params,
}: {
  params: Promise<{ locale: string; section: string }>;
}) {
  const { locale, section: slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const section = getSection(slug);
  if (!section) {
    notFound();
  }

  const definitions = contentDefinitions.filter(
    (definition) => definition.section === section.name,
  );

  const [content, liveRating] = await Promise.all([
    getContent(locale),
    // Only needed when the section contains a "rating" field (Hero).
    definitions.some((definition) => definition.kind === 'rating')
      ? getAverageRating()
      : undefined,
  ]);

  return (
    <div className="max-w-190">
      <SectionForm
        locale={locale}
        section={section.name}
        description={section.description}
        definitions={definitions}
        content={content}
        liveRating={liveRating}
      />
    </div>
  );
}
