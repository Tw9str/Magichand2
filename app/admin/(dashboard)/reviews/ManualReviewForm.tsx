'use client';

import { addManualReview } from '../../actions';
import { ActionForm, inputClasses, labelClasses } from '../../form-controls';

export function ManualReviewForm() {
  return (
    <ActionForm
      action={addManualReview}
      submitLabel="Add review"
      className="grid gap-4 rounded-3xl border border-white/90 bg-white/92 p-6 shadow-card"
    >
      <div className="grid grid-cols-2 gap-3 max-[640px]:grid-cols-1">
        <label className={labelClasses}>
          Name
          <input required type="text" name="name" className={inputClasses} />
        </label>
        <label className={labelClasses}>
          Role / context (optional)
          <input
            type="text"
            name="role"
            placeholder="e.g. Residential client"
            className={inputClasses}
          />
        </label>
      </div>
      <label className={labelClasses}>
        Rating
        <select name="rating" defaultValue="5" className={inputClasses}>
          {[5, 4, 3, 2, 1].map((value) => (
            <option key={value} value={value}>
              {value} star{value > 1 ? 's' : ''}
            </option>
          ))}
        </select>
      </label>
      <label className={labelClasses}>
        Review text
        <textarea
          required
          name="quote"
          rows={3}
          className={`${inputClasses} resize-y`}
        />
      </label>
    </ActionForm>
  );
}
