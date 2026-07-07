import { Quote, Star } from 'lucide-react';
import { getContent, getPublishedReviews } from '@/lib/content';
import type { Locale } from '@/lib/locales';
import { defaultLocale } from '@/lib/locales';

const avatarStyles = [
  'bg-linear-to-br from-green to-green-deep',
  'bg-linear-to-br from-[#4aa8ff] to-blue-deep',
  'bg-linear-to-br from-amber-400 to-amber-600',
];

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
}

export async function Testimonials({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const [testimonials, content] = await Promise.all([
    getPublishedReviews(),
    getContent(locale),
  ]);

  return (
    <section
      className="relative z-1 mx-auto max-w-295 px-[clamp(18px,4vw,0px)] pt-[clamp(76px,11vw,128px)] max-[640px]:px-3.5"
      id="reviews"
    >
      <div className="mb-8.5 grid grid-cols-[0.85fr_1fr] items-end gap-6 max-[960px]:grid-cols-1">
        <p className="inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-green-deep">
          {content['reviews.badge']}
        </p>
        <h2 className="font-display text-[clamp(2.35rem,5vw,4.7rem)] leading-[0.98]">
          {content['reviews.heading']}
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-4.5 max-[960px]:grid-cols-2 max-[640px]:grid-cols-1">
        {testimonials.map((testimonial, index) => (
          <article
            className="flex min-h-82.5 flex-col rounded-[28px] border border-white/90 bg-white/84 p-7 shadow-card"
            key={testimonial.id}
          >
            <div className="flex items-center justify-between">
              <div
                className="flex items-center gap-1"
                role="img"
                aria-label={`Rated ${testimonial.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }, (_, starIndex) => (
                  <Star
                    key={starIndex}
                    size={16}
                    aria-hidden="true"
                    className={
                      starIndex < testimonial.rating
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-[#dde7e2] text-[#dde7e2]'
                    }
                  />
                ))}
                <span className="ml-1 text-[0.85rem] font-extrabold text-ink-soft">
                  {testimonial.rating}.0
                </span>
              </div>
              <Quote
                size={26}
                aria-hidden="true"
                className="text-blue-deep/35"
              />
            </div>
            <p className="my-6 text-[1.04rem] font-[750] leading-[1.7] text-[#314743]">
              {testimonial.quote}
            </p>
            <div className="mt-auto flex items-center gap-3 border-t border-[rgba(18,33,31,0.08)] pt-4.5">
              <span
                aria-hidden="true"
                className={`flex h-11.5 w-11.5 flex-none items-center justify-center rounded-full font-display text-[0.98rem] text-white shadow-card ${avatarStyles[index % avatarStyles.length]}`}
              >
                {getInitials(testimonial.name)}
              </span>
              <div>
                <strong className="block font-display text-[1.06rem]">
                  {testimonial.name}
                </strong>
                {testimonial.role && (
                  <span className="mt-0.5 block text-[0.9rem] font-extrabold text-ink-soft">
                    {testimonial.role}
                  </span>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
