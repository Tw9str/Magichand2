import type { Metadata } from 'next';
import { LoginForm } from './LoginForm';

export const metadata: Metadata = {
  title: 'Admin login | Magic Hand',
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-shell px-4">
      <div className="w-full max-w-95 rounded-[28px] border border-white/90 bg-white/92 p-8 shadow-card">
        <h1 className="font-display text-[1.6rem]">Admin login</h1>
        <p className="mt-1 mb-6 text-[0.92rem] font-[700] text-ink-soft">
          Magic Hand dashboard
        </p>
        <LoginForm />
      </div>
    </main>
  );
}
