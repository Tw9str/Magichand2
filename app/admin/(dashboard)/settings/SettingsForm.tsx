'use client';

import type { SiteSettings } from '@/lib/content';
import { saveSettings } from '../../actions';
import { ActionForm, inputClasses, labelClasses } from '../../form-controls';

const fields: {
  name: keyof SiteSettings;
  label: string;
  hint?: string;
  type?: string;
}[] = [
  { name: 'businessName', label: 'Business name' },
  { name: 'tagline', label: 'Tagline' },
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
  },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'hours', label: 'Opening hours' },
  { name: 'serviceArea', label: 'Service area line' },
];

export function SettingsForm({ settings }: { settings: SiteSettings }) {
  return (
    <ActionForm
      action={saveSettings}
      submitLabel="Save settings"
      className="grid gap-4 rounded-3xl border border-white/90 bg-white/92 p-6 shadow-card"
    >
      {fields.map((field) => (
        <label key={field.name} className={labelClasses}>
          {field.label}
          <input
            required
            type={field.type ?? 'text'}
            name={field.name}
            defaultValue={settings[field.name]}
            className={inputClasses}
          />
          {field.hint && (
            <small className="font-bold text-ink-soft">{field.hint}</small>
          )}
        </label>
      ))}
    </ActionForm>
  );
}
