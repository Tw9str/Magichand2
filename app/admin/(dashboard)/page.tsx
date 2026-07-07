import Link from 'next/link';
import {
  ArrowUpRight,
  CircleAlert,
  Hourglass,
  Link2,
  PenLine,
  Phone,
  Star,
} from 'lucide-react';
import { contentDefinitions } from '@/lib/content';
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

const quickLinks = [
  {
    href: '/admin/content',
    title: 'Site content',
    description:
      'Every heading, paragraph, button, image, and background on the site.',
    icon: PenLine,
    accent: 'bg-mint text-green-deep',
  },
  {
    href: '/admin/settings',
    title: 'Contact details',
    description: 'Phone, WhatsApp number, email, hours, and service area.',
    icon: Phone,
    accent: 'bg-[#e5f1fd] text-blue-deep',
  },
  {
    href: '/admin/reviews',
    title: 'Reviews',
    description: 'Create invite links, moderate, and publish reviews.',
    icon: Star,
    accent: 'bg-[#fdf3dd] text-[#8a5a00]',
  },
];

export default async function AdminDashboardPage() {
  const counts = await getCounts();
  const sectionCount = new Set(contentDefinitions.map((d) => d.section)).size;

  const stats = [
    {
      value: counts.pending,
      label: 'Reviews awaiting moderation',
      icon: Hourglass,
      accent: 'bg-[#fdf3dd] text-[#8a5a00]',
    },
    {
      value: counts.published,
      label: 'Published reviews',
      icon: Star,
      accent: 'bg-mint text-green-deep',
    },
    {
      value: counts.invites,
      label: 'Open invite links',
      icon: Link2,
      accent: 'bg-[#e5f1fd] text-blue-deep',
    },
  ];

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="font-display text-[clamp(1.7rem,3vw,2.2rem)] leading-tight">
          Welcome back
        </h1>
        <p className="mt-1 text-[0.95rem] font-bold text-ink-soft">
          Manage everything shown on the public site — {sectionCount} editable
          sections, contact details, and customer reviews.
        </p>
      </div>

      {!counts.dbOnline && (
        <p className="flex items-center gap-2.5 rounded-2xl border border-[rgba(220,160,20,0.35)] bg-[#fdf6e8] px-4 py-3 text-[0.92rem] font-[850] text-[#8a5a00]">
          <CircleAlert size={18} aria-hidden="true" className="flex-none" />
          <span>
            Database is not reachable. Check DATABASE_URL in .env and run{' '}
            <code>npx prisma migrate dev</code>.
          </span>
        </p>
      )}

      <div className="grid grid-cols-3 gap-4 max-[800px]:grid-cols-1">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-3xl border border-white/90 bg-white/92 p-5.5 shadow-card"
            >
              <span
                className={`inline-flex h-12.5 w-12.5 flex-none items-center justify-center rounded-2xl ${stat.accent}`}
              >
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <span className="block font-display text-[1.9rem] leading-none">
                  {stat.value}
                </span>
                <p className="mt-1.5 text-[0.86rem] font-extrabold leading-snug text-ink-soft">
                  {stat.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-4 max-[800px]:grid-cols-1">
        {quickLinks.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-3xl border border-white/90 bg-white/92 p-6 shadow-card transition duration-180 hover:-translate-y-0.5 hover:shadow-float"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`inline-flex h-11.5 w-11.5 items-center justify-center rounded-2xl ${card.accent}`}
                >
                  <Icon size={21} aria-hidden="true" />
                </span>
                <ArrowUpRight
                  size={19}
                  aria-hidden="true"
                  className="text-ink-soft/50 transition duration-180 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-green-deep"
                />
              </div>
              <strong className="mt-5 block font-display text-[1.12rem]">
                {card.title}
              </strong>
              <p className="mt-1.5 text-[0.9rem] font-bold leading-[1.55] text-ink-soft">
                {card.description}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
