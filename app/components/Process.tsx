import { ClipboardCheck, Users, Waves } from 'lucide-react';
import { getContent } from '@/lib/content';
import type { Locale } from '@/lib/locales';
import { defaultLocale } from '@/lib/locales';

const icons = [ClipboardCheck, Users, Waves];

export async function Process({ locale = defaultLocale }: { locale?: Locale }) {
  const content = await getContent(locale);

  const steps = [1, 2, 3].map((index) => ({
    title: content[`process.step${index}Title`],
    copy: content[`process.step${index}Text`],
    icon: icons[index - 1],
  }));

  return (
    <section className="relative z-1 mx-auto max-w-295 px-[clamp(18px,4vw,0px)] pt-[clamp(76px,11vw,128px)] max-[640px]:px-3.5">
      <div className="mb-8.5 block max-w-170">
        <p className="inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-green-deep">
          {content['process.badge']}
        </p>
        <h2 className="font-display text-[clamp(2.35rem,5vw,4.7rem)] leading-[0.98]">
          {content['process.heading']}
        </h2>
      </div>

      <div className="mt-8.5 grid grid-cols-3 gap-4.5 max-[960px]:grid-cols-2 max-[640px]:grid-cols-1">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <article
              className="relative min-h-77.5 rounded-[28px] border border-white/88 bg-white/82 p-7 shadow-card"
              key={step.title}
            >
              <span className="absolute right-5.5 top-4.5 font-display text-[4rem] font-extrabold leading-none text-[rgba(91,164,232,0.3)]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <Icon size={28} aria-hidden="true" className="text-blue-deep" />
              <h3 className="mt-6.5 mb-3 font-display text-[1.32rem]">
                {step.title}
              </h3>
              <p className="leading-[1.7] text-ink-soft">{step.copy}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
