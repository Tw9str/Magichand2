import Image from 'next/image';
import { getContent, getSettings, pickContent } from '@/lib/content';
import type { Locale } from '@/lib/locales';
import { defaultLocale } from '@/lib/locales';
import { prisma } from '@/lib/db';
import { ReviewForm } from './ReviewForm';

async function getInvite(token: string) {
  try {
    return await prisma.reviewInvite.findUnique({ where: { token } });
  } catch {
    return null;
  }
}

export async function ReviewPageContent({
  token,
  locale = defaultLocale,
}: {
  token: string;
  locale?: Locale;
}) {
  const [invite, settings, content] = await Promise.all([
    getInvite(token),
    getSettings(),
    getContent(locale),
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
              {content['reviewForm.heading']}
            </h1>
            <p className="mt-2 mb-6 text-[0.95rem] font-bold leading-[1.6] text-ink-soft">
              {content['reviewForm.subheading'].replaceAll(
                '{business}',
                settings.businessName,
              )}
            </p>
            <ReviewForm
              token={token}
              locale={locale}
              labels={pickContent(content, 'reviewForm.')}
            />
          </>
        ) : (
          <>
            <h1 className="font-display text-[1.6rem] leading-[1.1]">
              {content['reviewForm.invalidHeading']}
            </h1>
            <p className="mt-2 text-[0.95rem] font-bold leading-[1.6] text-ink-soft">
              {content['reviewForm.invalidText']}
            </p>
          </>
        )}
      </div>
    </main>
  );
}
