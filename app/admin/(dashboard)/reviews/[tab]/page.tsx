import { notFound } from 'next/navigation';
import { CircleAlert } from 'lucide-react';
import { prisma } from '@/lib/db';
import { InviteSection } from '../InviteSection';
import { ManualReviewForm } from '../ManualReviewForm';
import { ReviewCard } from '../ReviewCard';
import { getTab } from '../tabs';

export const dynamic = 'force-dynamic';

function DbOfflineNotice() {
  return (
    <p className="flex items-center gap-2.5 rounded-2xl border border-[rgba(220,160,20,0.35)] bg-[#fdf6e8] px-4 py-3 text-[0.92rem] font-[850] text-[#8a5a00]">
      <CircleAlert size={18} aria-hidden="true" className="flex-none" />
      Database is not reachable. Check DATABASE_URL in .env.
    </p>
  );
}

export default async function AdminReviewsTabPage({
  params,
}: {
  params: Promise<{ tab: string }>;
}) {
  const { tab: slug } = await params;
  const tab = getTab(slug);
  if (!tab) {
    notFound();
  }

  if (tab.slug === 'add') {
    return (
      <div className="grid gap-3">
        <p className="text-[0.92rem] font-bold text-ink-soft">
          For reviews received over WhatsApp or in person. Published
          immediately.
        </p>
        <ManualReviewForm />
      </div>
    );
  }

  if (tab.slug === 'invites') {
    let invites;
    try {
      invites = await prisma.reviewInvite.findMany({
        where: { usedAt: null },
        orderBy: { createdAt: 'desc' },
      });
    } catch {
      return <DbOfflineNotice />;
    }
    return <InviteSection invites={invites} />;
  }

  let reviews;
  try {
    reviews = await prisma.review.findMany({
      where: { status: tab.status },
      orderBy: { createdAt: 'desc' },
    });
  } catch {
    return <DbOfflineNotice />;
  }

  if (reviews.length === 0) {
    return (
      <p className="text-[0.92rem] font-bold text-ink-soft">
        {tab.emptyMessage}
      </p>
    );
  }

  return (
    <div className="grid gap-3">
      {reviews.map((review) => (
        <ReviewCard key={review.id} review={review} />
      ))}
    </div>
  );
}
