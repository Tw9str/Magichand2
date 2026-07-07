'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, PenLine, Phone, Star } from 'lucide-react';

const items = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/content', label: 'Site content', icon: PenLine },
  { href: '/admin/settings', label: 'Contact details', icon: Phone },
  { href: '/admin/reviews', label: 'Reviews', icon: Star },
];

export function AdminNav({ variant }: { variant: 'sidebar' | 'bar' }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Admin navigation"
      className={
        variant === 'sidebar'
          ? 'grid gap-1'
          : 'flex items-center gap-1.5 overflow-x-auto pb-0.5'
      }
    >
      {items.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);
        const Icon = item.icon;

        const base =
          variant === 'sidebar'
            ? 'flex items-center gap-3 rounded-2xl px-4 py-2.75 text-[0.94rem] font-extrabold transition-colors duration-160'
            : 'inline-flex min-h-9.5 flex-none items-center gap-2 whitespace-nowrap rounded-full px-4 text-[0.86rem] font-extrabold transition-colors duration-160';
        const state = active
          ? 'bg-linear-to-br from-green to-green-deep text-white shadow-[0_10px_26px_rgba(20,124,57,0.26)]'
          : 'text-[#314743] hover:bg-surface-strong hover:text-green-deep';

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={`${base} ${state}`}
          >
            <Icon size={variant === 'sidebar' ? 18 : 16} aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
