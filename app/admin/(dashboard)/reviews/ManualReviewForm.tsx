'use client';

import { useActionState, useState } from 'react';
import { StarPicker } from '@/app/components/StarPicker';
import { addManualReview } from '../../actions';
import {
  StatusMessage,
  SubmitButton,
  cardClasses,
  inputClasses,
  labelClasses,
} from '../../form-controls';

/** Mirrors the public /review form UI, submitting straight to PUBLISHED. */
export function ManualReviewForm() {
  const [state, formAction, pending] = useActionState(addManualReview, null);
  const [rating, setRating] = useState(0);

  return (
    <form action={formAction} className={`${cardClasses} grid gap-4`}>
      <input type="hidden" name="rating" value={rating} />

      <div className={labelClasses}>
        Rating
        <StarPicker rating={rating} onChange={setRating} />
      </div>

      <label className={labelClasses}>
        Name
        <input
          required
          type="text"
          name="name"
          autoComplete="off"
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
        Review
        <textarea
          required
          name="quote"
          rows={4}
          placeholder="What was the service like?"
          className={`${inputClasses} resize-y`}
        />
      </label>

      <StatusMessage state={state} />

      <div className="grid gap-2">
        <div>
          <SubmitButton
            pending={pending}
            pendingLabel="Adding…"
            disabled={rating === 0}
          >
            Add review
          </SubmitButton>
        </div>
        {rating === 0 && (
          <small className="font-bold text-ink-soft">
            Pick a star rating to enable submit
          </small>
        )}
      </div>
    </form>
  );
}
