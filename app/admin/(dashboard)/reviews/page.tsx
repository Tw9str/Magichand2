import { prisma } from '@/lib/db';
import { InviteSection } from './InviteSection';
import { ManualReviewForm } from './ManualReviewForm';
import { ReviewCard } from './ReviewCard';

export const dynamic = 'force-dynamic';

async function getData() {
  try {
    const [reviews, invites] = await Promise.all([
      prisma.review.findMany({ orderBy: { createdAt: 'desc' } }),
      prisma.reviewInvite.findMany({
        where: { usedAt: null },
        orderBy: { createdAt: 'desc' },
      }),
    ]);
    return { reviews, invites, dbOnline: true };
  } catch {
    return { reviews: [], invites: [], dbOnline: false };
  }
}

export default async function AdminReviewsPage() {
  const { reviews, invites, dbOnline } = await getData();

  const pending = reviews.filter((review) => review.status === 'PENDING');
  const published = reviews.filter((review) => review.status === 'PUBLISHED');
  const rejected = reviews.filter((review) => review.status === 'REJECTED');

  return (
    <div className="grid gap-8">
      <div>
        <h1 className="font-display text-[1.8rem]">Reviews</h1>
        <p className="mt-1 text-[0.95rem] font-bold text-ink-soft">
          Send customers a one-time invite link after a job. Submissions land
          here for approval before appearing on the site.
        </p>
      </div>

      {!dbOnline && (
        <p className="rounded-xl border border-[rgba(220,160,20,0.35)] bg-[#fdf6e8] px-4 py-3 text-[0.92rem] font-[850] text-[#8a5a00]">
          Database is not reachable. Check DATABASE_URL in .env.
        </p>
      )}

      <InviteSection invites={invites} />

      <section className="grid gap-3">
        <h2 className="font-display text-[1.25rem]">
          Awaiting approval ({pending.length})
        </h2>
        {pending.length === 0 && (
          <p className="text-[0.92rem] font-bold text-ink-soft">
            No pending reviews.
          </p>
        )}
        {pending.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </section>

      <section className="grid gap-3">
        <h2 className="font-display text-[1.25rem]">
          Published ({published.length})
        </h2>
        {published.length === 0 && (
          <p className="text-[0.92rem] font-bold text-ink-soft">
            Nothing published yet — the site shows placeholder testimonials
            until the first review is published.
          </p>
        )}
        {published.map((review) => (
          <ReviewCard key={review.id} review={review} />
        ))}
      </section>

      {rejected.length > 0 && (
        <section className="grid gap-3">
          <h2 className="font-display text-[1.25rem]">
            Rejected ({rejected.length})
          </h2>
          {rejected.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </section>
      )}

      <section className="grid max-w-160 gap-3">
        <h2 className="font-display text-[1.25rem]">Add a review manually</h2>
        <p className="text-[0.92rem] font-bold text-ink-soft">
          For reviews received over WhatsApp or in person. Published
          immediately.
        </p>
        <ManualReviewForm />
      </section>
    </div>
  );
}
