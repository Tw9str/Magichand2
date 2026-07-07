import type { SiteSettings } from '@/lib/content';

export type SettingsField = {
  name: keyof SiteSettings;
  label: string;
  hint?: string;
  type?: string;
  wide?: boolean;
};

export type SettingsGroup = {
  name: string;
  slug: string;
  description: string;
  fields: SettingsField[];
};

/** Field groups for the contact details page — one tab per group. */
export const groups: SettingsGroup[] = [
  {
    name: 'Brand',
    slug: 'brand',
    description: 'Shown in the header, footer, and browser tab.',
    fields: [
      { name: 'businessName', label: 'Business name' },
      { name: 'tagline', label: 'Tagline' },
    ],
  },
  {
    name: 'Phone & WhatsApp',
    slug: 'whatsapp',
    description: 'Powers the call buttons and every WhatsApp link.',
    fields: [
      {
        name: 'phone',
        label: 'Phone (tel: link)',
        hint: 'Digits only with country code, e.g. +15550147622',
        type: 'tel',
      },
      { name: 'phoneDisplay', label: 'Phone (displayed)', type: 'tel' },
      {
        name: 'whatsappNumber',
        label: 'WhatsApp number',
        hint: 'Digits only, no + sign, e.g. 15550147622',
        type: 'tel',
      },
      {
        name: 'whatsappText',
        label: 'WhatsApp prefilled message',
        wide: true,
      },
    ],
  },
  {
    name: 'Email & availability',
    slug: 'availability',
    description: 'Used in the contact section and footer.',
    fields: [
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'hours', label: 'Opening hours' },
      { name: 'serviceArea', label: 'Service area line', wide: true },
    ],
  },
];

export function getGroup(slug: string): SettingsGroup | undefined {
  return groups.find((group) => group.slug === slug);
}
