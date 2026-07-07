'use client';

import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import type { ContentDefinition, ContentMap } from '@/lib/content';
import type { Locale } from '@/lib/locales';
import { localeLabels } from '@/lib/locales';
import { saveContent } from '../../actions';
import {
  ActionForm,
  cardClasses,
  inputClasses,
  labelClasses,
} from '../../form-controls';

function ImageField({
  definition,
  defaultValue,
}: {
  definition: ContentDefinition;
  defaultValue: string;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [broken, setBroken] = useState(false);

  return (
    <div className="grid gap-2">
      <label className={labelClasses}>
        {definition.label}
        <input
          required
          type="text"
          name={definition.key}
          defaultValue={defaultValue}
          placeholder="https://…"
          onChange={(event) => {
            setUrl(event.target.value.trim());
            setBroken(false);
          }}
          className={inputClasses}
        />
        <small className="font-bold text-ink-soft">
          Paste an image URL — the preview updates as you type.
        </small>
      </label>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface-strong">
        {url && !broken ? (
          // eslint-disable-next-line @next/next/no-img-element -- arbitrary admin-entered URL preview
          <img
            src={url}
            alt=""
            className="h-36 w-full object-cover"
            onError={() => setBroken(true)}
          />
        ) : (
          <div className="flex h-36 w-full items-center justify-center gap-2 text-[0.85rem] font-extrabold text-ink-soft">
            <ImageOff size={18} aria-hidden="true" />
            {broken ? 'Image could not be loaded' : 'No image URL'}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Number input with an "Auto" switch inside its right edge. Auto on → the
 * field is locked and previews the live average of published reviews
 * (submits the sentinel value "auto"); Auto off → type the number manually.
 */
function RatingField({
  definition,
  defaultValue,
  liveRating,
}: {
  definition: ContentDefinition;
  defaultValue: string;
  liveRating?: string;
}) {
  const wasAuto = defaultValue === 'auto';
  const [auto, setAuto] = useState(wasAuto);
  const [manual, setManual] = useState(
    wasAuto ? (liveRating ?? '') : defaultValue,
  );

  return (
    <div className={labelClasses}>
      <label htmlFor={definition.key}>{definition.label}</label>
      {auto && <input type="hidden" name={definition.key} value="auto" />}
      <div className="relative">
        <input
          id={definition.key}
          // Disabled inputs are not submitted — the hidden input above
          // carries "auto" while this one just previews the live value.
          disabled={auto}
          required={!auto}
          type="text"
          inputMode="decimal"
          pattern="[0-5](\.[0-9])?"
          title="A number from 0 to 5, e.g. 4.9"
          name={auto ? undefined : definition.key}
          value={auto ? (liveRating ?? '—') : manual}
          onChange={(event) => setManual(event.target.value)}
          className={`${inputClasses} pr-21 ${auto ? 'text-ink-soft' : ''}`}
        />
        <button
          type="button"
          role="switch"
          aria-checked={auto}
          onClick={() => setAuto((value) => !value)}
          className={`absolute top-1/2 right-1.5 inline-flex -translate-y-1/2 cursor-pointer items-center gap-1.5 rounded-full border-0 px-2.5 py-1.25 text-[0.72rem] font-black uppercase tracking-wide transition-colors duration-160 ${
            auto
              ? 'bg-linear-to-br from-green to-green-deep text-white'
              : 'bg-surface-strong text-ink-soft'
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${auto ? 'bg-white' : 'bg-[#9db3ac]'}`}
          />
          Auto
        </button>
      </div>
      {definition.hint && (
        <small className="font-bold text-ink-soft">{definition.hint}</small>
      )}
    </div>
  );
}

function Field({
  definition,
  defaultValue,
  liveRating,
}: {
  definition: ContentDefinition;
  defaultValue: string;
  liveRating?: string;
}) {
  if (definition.kind === 'image') {
    return <ImageField definition={definition} defaultValue={defaultValue} />;
  }

  if (definition.kind === 'rating') {
    return (
      <RatingField
        definition={definition}
        defaultValue={defaultValue}
        liveRating={liveRating}
      />
    );
  }

  const hint =
    definition.hint ??
    (definition.kind === 'link'
      ? 'Use #section for same-page anchors (e.g. #contact) or a full URL.'
      : undefined);

  return (
    <label className={labelClasses}>
      {definition.label}
      {definition.kind === 'longtext' ? (
        <textarea
          required
          name={definition.key}
          defaultValue={defaultValue}
          rows={Math.min(
            22,
            Math.max(3, (defaultValue ?? '').split('\n').length + 1),
          )}
          className={`${inputClasses} resize-y`}
        />
      ) : (
        <input
          required
          type="text"
          name={definition.key}
          defaultValue={defaultValue}
          className={inputClasses}
        />
      )}
      {hint && <small className="font-bold text-ink-soft">{hint}</small>}
    </label>
  );
}

/** One savable card per site section — only its own keys are submitted. */
export function SectionForm({
  locale,
  section,
  description,
  definitions,
  content,
  liveRating,
}: {
  locale: Locale;
  section: string;
  description: string;
  definitions: ContentDefinition[];
  content: ContentMap;
  /** Current live average rating, shown in "rating" fields while Auto is on. */
  liveRating?: string;
}) {
  return (
    <section
      id={`section-${section.toLowerCase()}`}
      className={`${cardClasses} scroll-mt-6`}
    >
      <div className="mb-5 border-b border-line pb-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="font-display text-[1.25rem]">{section}</h2>
          <span className="rounded-full bg-green-deep/8 px-2.5 py-0.5 text-[0.72rem] font-black uppercase tracking-wide text-green-deep">
            {localeLabels[locale]}
          </span>
          <span className="rounded-full bg-surface-strong px-2.5 py-0.5 text-[0.72rem] font-black uppercase tracking-wide text-green-deep">
            {definitions.length} fields
          </span>
        </div>
        <p className="mt-1 text-[0.88rem] font-bold text-ink-soft">
          {description}
        </p>
      </div>
      <ActionForm action={saveContent} submitLabel={`Save ${section}`}>
        <input type="hidden" name="locale" value={locale} />
        <div className="grid grid-cols-2 items-start gap-4 max-[800px]:grid-cols-1">
          {definitions.map((definition) => (
            <div
              key={definition.key}
              className={
                definition.kind === 'longtext' || definition.kind === 'image'
                  ? 'col-span-full'
                  : undefined
              }
            >
              <Field
                definition={definition}
                defaultValue={content[definition.key]}
                liveRating={liveRating}
              />
            </div>
          ))}
        </div>
      </ActionForm>
    </section>
  );
}
