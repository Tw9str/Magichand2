'use client';

import { useActionState, useState } from 'react';
import { Star } from 'lucide-react';
import { submitReview } from './actions';

const inputClasses =
  'min-h-11 w-full rounded-xl border border-line bg-white px-3.5 py-2 font-[650] text-ink outline-none focus:border-[rgba(56,189,59,0.72)] focus:shadow-[0_0_0_4px_rgba(56,189,59,0.14)]';

const labelClasses = 'grid gap-1.5 text-[0.84rem] font-black text-[#25433e]';

function StarPicker({
  rating,
  onChange,
}: {
  rating: number;
  onChange: (value: number) => void;
}) {
  const [hovered, setHovered] = useState(0);
  const active = hovered || rating;

  return (
    <div
      className="flex items-center gap-1"
      role="radiogroup"
      aria-label="Star rating"
    >
      {[1, 2, 3, 4, 5].map((value) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={rating === value}
          aria-label={`${value} star${value > 1 ? 's' : ''}`}
          onClick={() => onChange(value)}
          onMouseEnter={() => setHovered(value)}
          onMouseLeave={() => setHovered(0)}
          className="cursor-pointer border-0 bg-transparent p-1"
        >
          <Star
            size={30}
            aria-hidden="true"
            className={
              value <= active
                ? 'fill-amber-400 text-amber-400'
                : 'fill-[#dde7e2] text-[#dde7e2]'
            }
          />
        </button>
      ))}
    </div>
  );
}

export function ReviewForm({ token }: { token: string }) {
  const [state, formAction, pending] = useActionState(submitReview, null);
  const [rating, setRating] = useState(0);

  if (state?.ok) {
    return (
      <p
        role="status"
        className="rounded-2xl border border-[rgba(56,189,59,0.24)] bg-[#eef9f1] px-4 py-3.5 text-[0.95rem] font-[850] text-green-deep"
      >
        {state.message}
      </p>
    );
  }

  return (
    <form action={formAction} className="grid gap-4">
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="rating" value={rating} />

      <div className={labelClasses}>
        Your rating
        <StarPicker rating={rating} onChange={setRating} />
      </div>

      <label className={labelClasses}>
        Your name
        <input
          required
          type="text"
          name="name"
          autoComplete="name"
          className={inputClasses}
        />
      </label>

      <label className={labelClasses}>
        Company or context (optional)
        <input
          type="text"
          name="role"
          placeholder="e.g. Office manager, Oakline Offices"
          className={inputClasses}
        />
      </label>

      <label className={labelClasses}>
        Your review
        <textarea
          required
          name="quote"
          rows={4}
          placeholder="What was the service like?"
          className={`${inputClasses} resize-y`}
        />
      </label>

      {state && !state.ok && (
        <p
          role="alert"
          className="m-0 rounded-xl border border-[rgba(220,68,68,0.24)] bg-[#fdf0f0] px-3.5 py-2.5 text-[0.9rem] font-[850] text-[#b42318]"
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending || rating === 0}
        className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border-0 bg-linear-to-br from-green to-green-deep px-6 font-[950] text-white transition duration-180 hover:-translate-y-0.5 disabled:cursor-default disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {pending ? 'Sending…' : 'Submit review'}
      </button>
      {rating === 0 && (
        <small className="text-center font-bold text-ink-soft">
          Pick a star rating to enable submit
        </small>
      )}
    </form>
  );
}
