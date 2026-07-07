import { contentDefinitions } from '@/lib/content';

export type SectionInfo = {
  name: string;
  slug: string;
  description: string;
};

const descriptions: Record<string, string> = {
  Header: 'Navigation labels and the WhatsApp / call buttons.',
  Footer: 'Legal link labels and the copyright suffix.',
  'Legal pages': 'Shared labels used by the terms and privacy pages.',
  Hero: 'Opening screen — headline, buttons, floating cards, and both photos.',
  Metrics: 'The four highlight numbers under the hero.',
  Services: 'Section intro plus the four service cards.',
  Standards: 'Section intro, the four checklist items, and the photo.',
  Partners: 'Section intro, dark panel copy, and the six partner names.',
  Testimonials: 'Intro copy above the review cards.',
  Process: 'Section intro and the three booking steps.',
  Contact: 'Quote section copy, contact card labels, and background photo.',
  'Contact form':
    'Inquiry form labels, placeholders, buttons, and the WhatsApp / email message template.',
  'Review form':
    'Public review page (/review links) — labels, placeholders, and messages.',
  'Terms page':
    'The /terms page — title and full body (the “last updated” date is set automatically when you save).',
  'Privacy page':
    'The /privacy page — title and full body (the “last updated” date is set automatically when you save).',
};

/** Ordered list of editable site sections, derived from the content model. */
export const sections: SectionInfo[] = [
  ...new Set(contentDefinitions.map((definition) => definition.section)),
].map((name) => ({
  name,
  slug: name.toLowerCase().replace(/\s+/g, '-'),
  description: descriptions[name] ?? '',
}));

export function getSection(slug: string): SectionInfo | undefined {
  return sections.find((section) => section.slug === slug);
}
