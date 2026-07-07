import type { CSSProperties } from 'react';
import { Check } from 'lucide-react';
import { getContent } from '@/lib/content';
import type { Locale } from '@/lib/locales';
import { defaultLocale } from '@/lib/locales';

export async function Standards({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const content = await getContent(locale);

  const proof = [1, 2, 3, 4].map((index) => content[`standards.point${index}`]);

  return (
    <section
      className="relative z-1 mx-auto grid max-w-295 grid-cols-[minmax(300px,0.9fr)_minmax(0,1fr)] items-center gap-[clamp(34px,7vw,82px)] pt-[clamp(76px,11vw,128px)] max-[960px]:grid-cols-1 max-[640px]:px-3.5"
      id="standards"
    >
      <div
        className="standards-image"
        aria-label="Clean modern company building lobby"
        style={
          {
            '--standards-image': `url(${content['standards.image']})`,
          } as CSSProperties
        }
      />
      <div>
        <p className="inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-green-deep">
          {content['standards.badge']}
        </p>
        <h2 className="font-display text-[clamp(2.35rem,5vw,4.7rem)] leading-[0.98]">
          {content['standards.heading']}
        </h2>
        <p className="leading-[1.7] text-ink-soft">
          {content['standards.text']}
        </p>

        <div className="mt-7.5 grid grid-cols-2 gap-3 max-[640px]:grid-cols-1">
          {proof.map((item) => (
            <span
              key={item}
              className="flex min-h-14 items-center gap-2.5 rounded-[18px] border border-line bg-white/76 px-3.5 py-3 font-[850] text-[#203734]"
            >
              <Check
                size={18}
                aria-hidden="true"
                className="flex-none text-green-deep"
              />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
