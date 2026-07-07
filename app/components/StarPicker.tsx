'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';

/** Interactive 1–5 star rating input, shared by the public and admin forms. */
export function StarPicker({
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
