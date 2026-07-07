import type { ReactNode } from 'react';
import { prisma } from '@/lib/db';
import { SegmentTabs } from '../SegmentTabs';
import { tabs } from './tabs';

/** Tab counts; undefined values (e.g. DB offline) render without a badge. */
async function getCounts(): Promise<Record<string, number | undefined>> {
  try {
    const [byStatus, invites] = await Promise.all([
      prisma.review.groupBy({ by: ['status'], _count: { _all: true } }),
      prisma.reviewInvite.count({ where: { usedAt: null } }),
    ]);
    const statusCount = (status: string) =>
      byStatus.find((row) => row.status === status)?._count._all ?? 0;
    return {
      pending: statusCount('PENDING'),
      published: statusCount('PUBLISHED'),
      rejected: statusCount('REJECTED'),
      invites,
    };
  } catch {
    return {};
  }
}

export default async function AdminReviewsLayout({
  children,
}: {
  children: ReactNode;
}) {
  const counts = await getCounts();

  return (
    <div className="grid max-w-190 gap-5">
      <div>
        <h1 className="font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-tight">
          Reviews
        </h1>
        <p className="mt-1 text-[0.95rem] font-bold text-ink-soft">
          Send customers a one-time invite link after a job. Submissions land in
          Pending for approval before appearing on the site.
        </p>
      </div>

      <SegmentTabs
        base="/admin/reviews"
        label="Review views"
        tabs={tabs.map(({ name, slug }) => ({
          name,
          slug,
          count: counts[slug],
        }))}
      />

      {children}
    </div>
  );
}
