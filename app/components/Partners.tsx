import { Handshake } from 'lucide-react';
import { getContent } from '@/lib/content';
import type { Locale } from '@/lib/locales';
import { defaultLocale } from '@/lib/locales';

export async function Partners({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const content = await getContent(locale);

  const partners = [1, 2, 3, 4, 5, 6].map(
    (index) => content[`partners.name${index}`],
  );

  return (
    <section
      className="relative z-1 mx-auto max-w-295 px-[clamp(18px,4vw,0px)] pt-[clamp(76px,11vw,128px)] max-[640px]:px-3.5"
      id="partners"
    >
      <div className="mb-8.5 block max-w-170">
        <p className="inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-green-deep">
          {content['partners.badge']}
        </p>
        <h2 className="font-display text-[clamp(2.35rem,5vw,4.7rem)] leading-[0.98]">
          {content['partners.heading']}
        </h2>
      </div>

      <div className="mt-8.5 grid grid-cols-[minmax(280px,0.62fr)_minmax(0,1fr)] items-stretch gap-px overflow-hidden rounded-[34px] bg-[#10211f] text-white shadow-brand max-[960px]:grid-cols-1">
        <div className="partner-intro-bg p-[clamp(28px,5vw,46px)]">
          <span className="inline-flex h-14.5 w-14.5 items-center justify-center rounded-[20px] border border-white/16 bg-white/12 text-[#8ee89a]">
            <Handshake size={28} aria-hidden="true" />
          </span>
          <h3 className="mt-7 mb-3.5 font-display text-[clamp(1.6rem,3vw,2.45rem)] leading-[1.05]">
            {content['partners.introTitle']}
          </h3>
          <p className="leading-[1.75] text-white/72">
            {content['partners.introText']}
          </p>
        </div>

        <div
          className="grid grid-cols-3 max-[960px]:grid-cols-1"
          aria-label="Representative customers"
        >
          {partners.map((partner) => (
            <span
              key={partner}
              className="flex min-h-32 items-center border-b border-l border-white/8 bg-white/6.5 p-5.5 font-display text-[clamp(1.02rem,2vw,1.35rem)] font-extrabold max-[640px]:min-h-21.5"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
