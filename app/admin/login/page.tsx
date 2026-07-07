import type { Metadata } from 'next';
import Image from 'next/image';
import { LoginForm } from './LoginForm';

export const metadata: Metadata = {
  title: 'Admin login | Magic Hand',
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-shell px-4">
      <div className="w-full max-w-100">
        <div className="animate-rise-in rounded-[28px] border border-white/90 bg-white/92 p-8 shadow-brand backdrop-blur-xl max-[640px]:p-6">
          <div className="mb-7 grid justify-items-center gap-3 text-center">
            <Image src="/logo.svg" alt="" width={58} height={58} />
            <div>
              <h1 className="font-display text-[1.6rem] leading-tight">
                Magic Hand
              </h1>
              <p className="mt-1 text-[0.72rem] font-black uppercase tracking-[0.16em] text-green-deep">
                Admin studio
              </p>
            </div>
            <p className="text-[0.92rem] font-bold text-ink-soft">
              Sign in to manage your site content, contact details, and reviews.
            </p>
          </div>
          <LoginForm />
        </div>
        <p className="mt-4 text-center text-[0.82rem] font-bold text-ink-soft">
          Private area — authorized staff only.
        </p>
      </div>
    </main>
  );
}
