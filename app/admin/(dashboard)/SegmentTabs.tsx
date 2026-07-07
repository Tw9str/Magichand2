'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';

/**
 * Pill tab bar for sibling routes under `base`. Reads the active child
 * segment so the highlighted tab always matches the URL.
 */
export function SegmentTabs({
  base,
  label,
  tabs,
}: {
  base: string;
  label: string;
  tabs: { name: string; slug: string; count?: number }[];
}) {
  const segment = useSelectedLayoutSegment();

  return (
    <nav
      aria-label={label}
      className="flex flex-wrap gap-1 rounded-3xl border border-white/90 bg-white/85 p-2 shadow-card backdrop-blur-xl max-[800px]:flex-nowrap max-[800px]:overflow-x-auto"
    >
      {tabs.map((tab) => {
        const active = segment === tab.slug;
        return (
          <Link
            key={tab.slug}
            href={`${base}/${tab.slug}`}
            aria-current={active ? 'page' : undefined}
            className={`inline-flex min-h-9.5 flex-none items-center gap-2 whitespace-nowrap rounded-full px-4 text-[0.88rem] font-extrabold transition-colors duration-160 ${
              active
                ? 'bg-linear-to-br from-green to-green-deep text-white shadow-[0_10px_26px_rgba(20,124,57,0.26)]'
                : 'text-[#314743] hover:bg-surface-strong hover:text-green-deep'
            }`}
          >
            {tab.name}
            {tab.count !== undefined && (
              <span
                className={`inline-flex min-w-5.5 items-center justify-center rounded-full px-1.5 py-0.5 text-[0.72rem] font-black tabular-nums ${
                  active
                    ? 'bg-white/22 text-white'
                    : 'bg-surface-strong text-green-deep'
                }`}
              >
                {tab.count}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
