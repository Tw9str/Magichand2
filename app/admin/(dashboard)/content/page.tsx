import { contentDefinitions, getContent } from '@/lib/content';
import { ContentForm } from './ContentForm';

export const dynamic = 'force-dynamic';

export default async function AdminContentPage() {
  const content = await getContent();

  const sections = [...new Set(contentDefinitions.map((d) => d.section))];

  return (
    <div className="grid max-w-160 gap-6">
      <div>
        <h1 className="font-display text-[1.8rem]">Site content</h1>
        <p className="mt-1 text-[0.95rem] font-[700] text-ink-soft">
          Headings, paragraphs, button labels, and link targets shown on the
          public site.
        </p>
      </div>
      <ContentForm
        sections={sections}
        definitions={contentDefinitions}
        content={content}
      />
    </div>
  );
}
