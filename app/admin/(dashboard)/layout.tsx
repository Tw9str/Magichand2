import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { requireAdmin } from '@/lib/auth';
import { logout } from '../actions';

export const metadata: Metadata = {
  title: 'Admin | Magic Hand',
  robots: { index: false, follow: false },
};

const navItems = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/settings', label: 'Contact details' },
  { href: '/admin/content', label: 'Site content' },
  { href: '/admin/reviews', label: 'Reviews' },
];

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-shell">
      <header className="border-b border-[rgba(18,33,31,0.08)] bg-white/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-260 flex-wrap items-center gap-4 px-5 py-3.5">
          <Link href="/admin" className="flex items-center gap-2.5">
            <Image src="/logo.svg" alt="" width={36} height={36} />
            <strong className="font-display text-[1.02rem]">
              Magic Hand admin
            </strong>
          </Link>
          <nav
            className="flex flex-wrap items-center gap-1 text-[0.9rem] font-extrabold text-[#314743]"
            aria-label="Admin navigation"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3.5 py-1.5 transition-colors duration-160 hover:bg-surface-strong hover:text-green-deep"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3">
            <Link
              href="/"
              className="text-[0.88rem] font-extrabold text-ink-soft transition-colors hover:text-green-deep"
            >
              View site
            </Link>
            <form action={logout}>
              <button
                type="submit"
                className="cursor-pointer rounded-full border border-line bg-white px-4 py-1.5 text-[0.88rem] font-black text-[#25433e] transition-colors hover:bg-surface-strong"
              >
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-260 px-5 py-8">{children}</main>
    </div>
  );
}
