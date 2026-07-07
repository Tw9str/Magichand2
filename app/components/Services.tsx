import { Building2, Leaf, Sparkles, SprayCan } from 'lucide-react';
import { getContent } from '@/lib/content';
import type { Locale } from '@/lib/locales';
import { defaultLocale } from '@/lib/locales';

const icons = [Sparkles, Building2, SprayCan, Leaf];

export async function Services({
  locale = defaultLocale,
}: {
  locale?: Locale;
}) {
  const content = await getContent(locale);

  const services = [1, 2, 3, 4].map((index) => ({
    title: content[`services.card${index}Title`],
    copy: content[`services.card${index}Text`],
    icon: icons[index - 1],
  }));

  return (
    <section
      className="relative z-1 mx-auto max-w-295 px-[clamp(18px,4vw,0px)] pt-[clamp(76px,11vw,128px)] max-[640px]:px-3.5"
      id="services"
    >
      <div className="mb-8.5 grid grid-cols-[0.85fr_1fr] items-end gap-6 max-[960px]:grid-cols-1">
        <p className="inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-green-deep">
          {content['services.badge']}
        </p>
        <h2 className="font-display text-[clamp(2.35rem,5vw,4.7rem)] leading-[0.98]">
          {content['services.heading']}
        </h2>
      </div>

      <div className="grid grid-cols-4 gap-4.5 max-[960px]:grid-cols-2 max-[640px]:grid-cols-1">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              className="min-h-71.5 rounded-[26px] border border-white/88 bg-white/82 p-6.5 shadow-card"
              key={service.title}
            >
              <span className="inline-flex h-13 w-13 items-center justify-center rounded-[18px] bg-mint text-green-deep">
                <Icon size={25} aria-hidden="true" />
              </span>
              <h3 className="mt-6.5 mb-3 font-display text-[1.32rem]">
                {service.title}
              </h3>
              <p className="leading-[1.7] text-ink-soft">{service.copy}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
