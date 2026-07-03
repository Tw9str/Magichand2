'use client';

import type { ContentDefinition, ContentMap } from '@/lib/content';
import { saveContent } from '../../actions';
import { ActionForm, inputClasses, labelClasses } from '../../form-controls';

export function ContentForm({
  sections,
  definitions,
  content,
}: {
  sections: string[];
  definitions: ContentDefinition[];
  content: ContentMap;
}) {
  return (
    <ActionForm action={saveContent} submitLabel="Save content">
      {sections.map((section) => (
        <fieldset
          key={section}
          className="grid gap-4 rounded-3xl border border-white/90 bg-white/92 p-6 shadow-card"
        >
          <legend className="float-left mb-2 w-full font-display text-[1.15rem]">
            {section}
          </legend>
          {definitions
            .filter((definition) => definition.section === section)
            .map((definition) => (
              <label key={definition.key} className={labelClasses}>
                {definition.label}
                {definition.kind === 'longtext' ? (
                  <textarea
                    required
                    name={definition.key}
                    defaultValue={content[definition.key]}
                    rows={3}
                    className={`${inputClasses} resize-y`}
                  />
                ) : (
                  <input
                    required
                    type="text"
                    name={definition.key}
                    defaultValue={content[definition.key]}
                    className={inputClasses}
                  />
                )}
              </label>
            ))}
        </fieldset>
      ))}
    </ActionForm>
  );
}
