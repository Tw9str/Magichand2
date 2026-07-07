'use client';

import type { SiteSettings } from '@/lib/content';
import { saveSettings } from '../../actions';
import {
  ActionForm,
  cardClasses,
  inputClasses,
  labelClasses,
} from '../../form-controls';
import type { SettingsGroup } from './groups';

/** Form for one settings group — only its own fields are submitted. */
export function SettingsForm({
  group,
  settings,
}: {
  group: SettingsGroup;
  settings: SiteSettings;
}) {
  return (
    <section className={cardClasses}>
      <div className="mb-5 border-b border-line pb-4">
        <h2 className="font-display text-[1.25rem]">{group.name}</h2>
        <p className="mt-1 text-[0.88rem] font-bold text-ink-soft">
          {group.description}
        </p>
      </div>
      <ActionForm action={saveSettings} submitLabel={`Save ${group.name}`}>
        <div className="grid grid-cols-2 items-start gap-4 max-[800px]:grid-cols-1">
          {group.fields.map((field) => (
            <label
              key={field.name}
              className={`${labelClasses} ${field.wide ? 'col-span-full' : ''}`}
            >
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
        </div>
      </ActionForm>
    </section>
  );
}
