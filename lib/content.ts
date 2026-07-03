import { prisma } from './db';

export type SiteSettings = {
  businessName: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string;
  whatsappText: string;
  email: string;
  hours: string;
  serviceArea: string;
};

export const defaultSettings: SiteSettings = {
  businessName: 'Magic Hand',
  tagline: 'Cleaning services',
  phone: '+15550147622',
  phoneDisplay: '+1 (555) 014-7622',
  whatsappNumber: '15550147622',
  whatsappText: 'Hello Magic Hand, I would like a cleaning quote.',
  email: 'hello@magichand.cleaning',
  hours: 'Mon-Sat, 7:00 AM-7:00 PM',
  serviceArea: 'Residential and commercial routes',
};

export type ContentDefinition = {
  key: string;
  kind: 'text' | 'longtext' | 'link' | 'image';
  label: string;
  section: string;
  value: string;
};

/**
 * Every editable piece of copy on the public site. The admin UI renders a
 * form from this list; DB rows override the default values. Add an entry
 * here and it becomes editable in /admin/content.
 */
export const contentDefinitions: ContentDefinition[] = [
  {
    key: 'hero.badge',
    kind: 'text',
    label: 'Top badge',
    section: 'Hero',
    value: 'Premium cleaning for homes, offices, and buildings',
  },
  {
    key: 'hero.heading',
    kind: 'text',
    label: 'Main heading',
    section: 'Hero',
    value: 'Fresh spaces, handled with a Magic Hand.',
  },
  {
    key: 'hero.subheading',
    kind: 'longtext',
    label: 'Subheading',
    section: 'Hero',
    value:
      'A modern cleaning company with trained crews, transparent service plans, and spotless routines for the places people depend on every day.',
  },
  {
    key: 'hero.primaryCtaLabel',
    kind: 'text',
    label: 'Primary button label',
    section: 'Hero',
    value: 'Get a free estimate',
  },
  {
    key: 'hero.primaryCtaHref',
    kind: 'link',
    label: 'Primary button link',
    section: 'Hero',
    value: '#contact',
  },
  {
    key: 'hero.secondaryCtaLabel',
    kind: 'text',
    label: 'Secondary button label',
    section: 'Hero',
    value: 'View services',
  },
  {
    key: 'hero.secondaryCtaHref',
    kind: 'link',
    label: 'Secondary button link',
    section: 'Hero',
    value: '#services',
  },
  {
    key: 'hero.ratingCaption',
    kind: 'text',
    label: 'Rating caption',
    section: 'Hero',
    value: '4.9 average rating from recurring clients',
  },
  {
    key: 'contact.heading',
    kind: 'text',
    label: 'Heading',
    section: 'Contact',
    value: 'Request a quote without the back-and-forth.',
  },
  {
    key: 'contact.subheading',
    kind: 'longtext',
    label: 'Subheading',
    section: 'Contact',
    value:
      "Share the basics once and we'll reply with the right crew, service level, and available visit times. Prefer to talk? Reach us directly:",
  },
];

export type ContentMap = Record<string, string>;

const defaultContent: ContentMap = Object.fromEntries(
  contentDefinitions.map((definition) => [definition.key, definition.value]),
);

export async function getSettings(): Promise<SiteSettings> {
  try {
    const row = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    return row ?? defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export async function getContent(): Promise<ContentMap> {
  try {
    const rows = await prisma.contentEntry.findMany();
    const overrides = Object.fromEntries(
      rows.map((row) => [row.key, row.value]),
    );
    return { ...defaultContent, ...overrides };
  } catch {
    return { ...defaultContent };
  }
}

export type PublicReview = {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
};

/** Shown until real published reviews exist in the database. */
export const fallbackReviews: PublicReview[] = [
  {
    id: 'fallback-1',
    quote:
      'Magic Hand transformed our lobby program. The team is consistent, careful with finishes, and fast to communicate.',
    name: 'Nadia Romero',
    role: 'Property manager, Meridian Tower',
    rating: 5,
  },
  {
    id: 'fallback-2',
    quote:
      'Our office finally feels ready every Monday morning. The checklists and follow-up notes make the service feel premium.',
    name: 'Omar Ellison',
    role: 'Operations lead, Oakline Offices',
    rating: 5,
  },
  {
    id: 'fallback-3',
    quote:
      'They handled our move-in deep clean beautifully. Clear pricing, kind staff, and the house looked brand new.',
    name: 'Leah Grant',
    role: 'Residential client',
    rating: 4,
  },
];

export async function getPublishedReviews(): Promise<PublicReview[]> {
  try {
    const rows = await prisma.review.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { createdAt: 'desc' },
      take: 9,
      select: { id: true, name: true, role: true, rating: true, quote: true },
    });
    return rows.length > 0 ? rows : fallbackReviews;
  } catch {
    return fallbackReviews;
  }
}

export function buildWhatsAppUrl(settings: SiteSettings, text?: string) {
  const message = encodeURIComponent(text ?? settings.whatsappText);
  return `https://wa.me/${settings.whatsappNumber}?text=${message}`;
}
