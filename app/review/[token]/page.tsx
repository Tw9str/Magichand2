import type { Metadata } from 'next';
import Image from 'next/image';
import { prisma } from '@/lib/db';
import { getSettings } from '@/lib/content';
import { ReviewForm } from '../ReviewForm';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Leave a review | Magic Hand',
  robots: { index: false, follow: false },
};

async function getInvite(token: string) {
  try {
    return await prisma.reviewInvite.findUnique({ where: { token } });
  } catch {
    return null;
  }
}

export default async function ReviewPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const [invite, settings] = await Promise.all([
    getInvite(token),
    getSettings(),
  ]);
  const valid = Boolean(invite && !invite.usedAt);

  return (
    <main className="flex min-h-screen items-center justify-center bg-shell px-4 py-10">
      <div className="w-full max-w-130 rounded-[28px] border border-white/90 bg-white/92 p-8 shadow-card max-[640px]:p-5">
        <div className="mb-6 flex items-center gap-3">
          <Image src="/logo.svg" alt="" width={44} height={44} />
          <div>
            <strong className="block font-display text-[1.1rem]">
              {settings.businessName}
            </strong>
            <small className="text-[0.78rem] font-extrabold uppercase text-ink-soft">
              {settings.tagline}
            </small>
          </div>
        </div>

        {valid ? (
          <>
            <h1 className="font-display text-[1.6rem] leading-[1.1]">
              How did we do?
            </h1>
            <p className="mt-2 mb-6 text-[0.95rem] font-bold leading-[1.6] text-ink-soft">
              Thanks for choosing {settings.businessName}. Your feedback takes a
              minute and helps us a lot.
            </p>
            <ReviewForm token={token} />
          </>
        ) : (
          <>
            <h1 className="font-display text-[1.6rem] leading-[1.1]">
              This link is no longer active
            </h1>
            <p className="mt-2 text-[0.95rem] font-bold leading-[1.6] text-ink-soft">
              It may have already been used. If you&apos;d still like to share
              feedback, message us on WhatsApp — we&apos;d love to hear from
              you.
            </p>
          </>
        )}
      </div>
    </main>
  );
}
