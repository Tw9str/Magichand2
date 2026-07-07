import type { ReviewStatus } from '@/app/generated/prisma/enums';

export type ReviewTab = {
  name: string;
  slug: string;
  status?: ReviewStatus;
  emptyMessage?: string;
};

export const tabs: ReviewTab[] = [
  {
    name: 'Pending',
    slug: 'pending',
    status: 'PENDING',
    emptyMessage: 'No pending reviews — invite a customer to get started.',
  },
  {
    name: 'Published',
    slug: 'published',
    status: 'PUBLISHED',
    emptyMessage:
      'Nothing published yet — the site shows placeholder testimonials until the first review is published.',
  },
  {
    name: 'Rejected',
    slug: 'rejected',
    status: 'REJECTED',
    emptyMessage: 'No rejected reviews.',
  },
  { name: 'Invite links', slug: 'invites' },
  { name: 'Add manually', slug: 'add' },
];

export function getTab(slug: string): ReviewTab | undefined {
  return tabs.find((tab) => tab.slug === slug);
}
