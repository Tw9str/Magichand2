import { Star } from 'lucide-react';
import { deleteReview, setReviewStatus } from '../../actions';

type Review = {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
  status: 'PENDING' | 'PUBLISHED' | 'REJECTED';
  createdAt: Date;
};

const statusStyles: Record<Review['status'], string> = {
  PENDING: 'bg-[#fdf6e8] text-[#8a5a00]',
  PUBLISHED: 'bg-[#eef9f1] text-green-deep',
  REJECTED: 'bg-[#fdf0f0] text-[#b42318]',
};

const actionButtonClasses =
  'cursor-pointer rounded-full border border-line bg-white px-3.5 py-1.5 text-[0.85rem] font-black text-[#25433e] transition-colors hover:bg-surface-strong';

const publishButtonClasses =
  'cursor-pointer rounded-full border-0 bg-linear-to-br from-green to-green-deep px-4 py-1.5 text-[0.85rem] font-black text-white transition duration-160 hover:-translate-y-px hover:shadow-[0_8px_20px_rgba(20,124,57,0.28)]';

export function ReviewCard({ review }: { review: Review }) {
  return (
    <article className="grid gap-3 rounded-3xl border border-white/90 bg-white/92 p-5 shadow-card">
      <div className="flex flex-wrap items-center gap-3">
        <span
          className="flex items-center gap-0.5"
          role="img"
          aria-label={`Rated ${review.rating} out of 5 stars`}
        >
          {Array.from({ length: 5 }, (_, index) => (
            <Star
              key={index}
              size={15}
              aria-hidden="true"
              className={
                index < review.rating
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-[#dde7e2] text-[#dde7e2]'
              }
            />
          ))}
        </span>
        <strong className="font-display">{review.name}</strong>
        {review.role && (
          <span className="text-[0.88rem] font-[700] text-ink-soft">
            {review.role}
          </span>
        )}
        <span
          className={`ml-auto rounded-full px-3 py-1 text-[0.75rem] font-black uppercase ${statusStyles[review.status]}`}
        >
          {review.status.toLowerCase()}
        </span>
      </div>

      <p className="m-0 text-[0.97rem] font-[650] leading-[1.6] text-[#314743]">
        {review.quote}
      </p>

      <div className="flex flex-wrap gap-2">
        {review.status !== 'PUBLISHED' && (
          <form action={setReviewStatus}>
            <input type="hidden" name="id" value={review.id} />
            <input type="hidden" name="status" value="PUBLISHED" />
            <button type="submit" className={publishButtonClasses}>
              Publish
            </button>
          </form>
        )}
        {review.status !== 'REJECTED' && (
          <form action={setReviewStatus}>
            <input type="hidden" name="id" value={review.id} />
            <input type="hidden" name="status" value="REJECTED" />
            <button type="submit" className={actionButtonClasses}>
              {review.status === 'PUBLISHED' ? 'Unpublish' : 'Reject'}
            </button>
          </form>
        )}
        <form action={deleteReview}>
          <input type="hidden" name="id" value={review.id} />
          <button
            type="submit"
            className="cursor-pointer rounded-full border border-[rgba(220,68,68,0.3)] bg-white px-3.5 py-1.5 text-[0.85rem] font-black text-[#b42318] transition-colors hover:bg-[#fdf0f0]"
          >
            Delete
          </button>
        </form>
      </div>
    </article>
  );
}
