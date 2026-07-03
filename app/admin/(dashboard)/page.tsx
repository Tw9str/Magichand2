import Link from 'next/link';
import { prisma } from '@/lib/db';

export const dynamic = 'force-dynamic';

async function getCounts() {
  try {
    const [pending, published, invites] = await Promise.all([
      prisma.review.count({ where: { status: 'PENDING' } }),
      prisma.review.count({ where: { status: 'PUBLISHED' } }),
      prisma.reviewInvite.count({ where: { usedAt: null } }),
    ]);
    return { pending, published, invites, dbOnline: true };
  } catch {
    return { pending: 0, published: 0, invites: 0, dbOnline: false };
  }
}

const cards = [
  {
    href: '/admin/settings',
    title: 'Contact details',
    description: 'Phone, WhatsApp number, email, hours, and service area.',
  },
  {
    href: '/admin/content',
    title: 'Site content',
    description: 'Headings, paragraphs, button labels, and links.',
  },
  {
    href: '/admin/reviews',
    title: 'Reviews',
    description: 'Create invite links, moderate, and publish reviews.',
  },
];

export default async function AdminDashboardPage() {
  const counts = await getCounts();

  return (
    <div className="grid gap-6">
      <h1 className="font-display text-[1.8rem]">Dashboard</h1>

      {!counts.dbOnline && (
        <p className="rounded-xl border border-[rgba(220,160,20,0.35)] bg-[#fdf6e8] px-4 py-3 text-[0.92rem] font-[850] text-[#8a5a00]">
          Database is not reachable. Check DATABASE_URL in .env and run{' '}
          <code>npx prisma migrate dev</code>.
        </p>
      )}

      <div className="grid grid-cols-3 gap-4 max-[800px]:grid-cols-1">
        <div className="rounded-3xl border border-white/90 bg-white/92 p-6 shadow-card">
          <span className="font-display text-[2rem]">{counts.pending}</span>
          <p className="mt-1 text-[0.9rem] font-extrabold text-ink-soft">
            Reviews awaiting moderation
          </p>
        </div>
        <div className="rounded-3xl border border-white/90 bg-white/92 p-6 shadow-card">
          <span className="font-display text-[2rem]">{counts.published}</span>
          <p className="mt-1 text-[0.9rem] font-extrabold text-ink-soft">
            Published reviews
          </p>
        </div>
        <div className="rounded-3xl border border-white/90 bg-white/92 p-6 shadow-card">
          <span className="font-display text-[2rem]">{counts.invites}</span>
          <p className="mt-1 text-[0.9rem] font-extrabold text-ink-soft">
            Open invite links
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 max-[800px]:grid-cols-1">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-3xl border border-white/90 bg-white/92 p-6 shadow-card transition duration-180 hover:-translate-y-0.5"
          >
            <strong className="font-display text-[1.1rem]">{card.title}</strong>
            <p className="mt-1.5 text-[0.9rem] font-bold leading-[1.55] text-ink-soft">
              {card.description}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
