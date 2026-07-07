import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, LogOut } from 'lucide-react';
import { requireAdmin } from '@/lib/auth';
import { logout } from '../actions';
import { AdminNav } from './AdminNav';

export const metadata: Metadata = {
  title: 'Admin | Magic Hand',
  robots: { index: false, follow: false },
};

function Brand({ size = 44 }: { size?: number }) {
  return (
    <Link href="/admin" className="flex items-center gap-3">
      <Image src="/logo.svg" alt="" width={size} height={size} />
      <span>
        <strong className="block font-display text-[1.05rem] leading-tight">
          Magic Hand
        </strong>
        <small className="block text-[0.68rem] font-black uppercase tracking-[0.14em] text-green-deep">
          Admin studio
        </small>
      </span>
    </Link>
  );
}

function ShellActions() {
  return (
    <div className="grid gap-1.5">
      <Link
        href="/"
        target="_blank"
        className="flex items-center gap-3 rounded-2xl px-4 py-2.5 text-[0.9rem] font-extrabold text-ink-soft transition-colors duration-160 hover:bg-surface-strong hover:text-green-deep"
      >
        <ExternalLink size={17} aria-hidden="true" />
        View live site
      </Link>
      <form action={logout}>
        <button
          type="submit"
          className="flex w-full cursor-pointer items-center gap-3 rounded-2xl border-0 bg-transparent px-4 py-2.5 text-left text-[0.9rem] font-extrabold text-ink-soft transition-colors duration-160 hover:bg-[#fdf0f0] hover:text-[#b42318]"
        >
          <LogOut size={17} aria-hidden="true" />
          Log out
        </button>
      </form>
    </div>
  );
}

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-shell">
      <div className="mx-auto flex max-w-330 items-start gap-7 px-6 py-6 max-[960px]:flex-col max-[960px]:items-stretch max-[960px]:gap-4 max-[960px]:px-4 max-[960px]:py-4">
        {/* Desktop sidebar */}
        <aside className="sticky top-6 flex max-h-[calc(100vh-48px)] w-66 flex-none flex-col gap-6 self-start rounded-[28px] border border-white/90 bg-white/85 p-5 shadow-card backdrop-blur-xl max-[960px]:hidden">
          <Brand />
          <AdminNav variant="sidebar" />
          <div className="mt-auto border-t border-line pt-4">
            <ShellActions />
          </div>
        </aside>

        {/* Mobile / narrow top bar */}
        <header className="grid gap-3 rounded-3xl border border-white/90 bg-white/85 p-4 shadow-card backdrop-blur-xl min-[961px]:hidden">
          <div className="flex items-center justify-between gap-3">
            <Brand size={38} />
            <div className="flex items-center gap-1.5">
              <Link
                href="/"
                target="_blank"
                aria-label="View live site"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-strong text-green-deep transition-transform duration-160 active:scale-94"
              >
                <ExternalLink size={18} aria-hidden="true" />
              </Link>
              <form action={logout}>
                <button
                  type="submit"
                  aria-label="Log out"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border-0 bg-surface-strong text-[#25433e] transition-transform duration-160 active:scale-94"
                >
                  <LogOut size={18} aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
          <AdminNav variant="bar" />
        </header>

        <main className="min-w-0 flex-1 pb-10">{children}</main>
      </div>
    </div>
  );
}
