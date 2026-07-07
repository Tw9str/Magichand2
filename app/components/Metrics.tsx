import { getContent } from '@/lib/content';
import type { Locale } from '@/lib/locales';
import { defaultLocale } from '@/lib/locales';

export async function Metrics({ locale = defaultLocale }: { locale?: Locale }) {
  const content = await getContent(locale);

  const metrics = [1, 2, 3, 4].map((index) => ({
    value: content[`metrics.value${index}`],
    label: content[`metrics.label${index}`],
  }));

  return (
    <section
      className="relative z-1 mx-auto -mt-7 grid max-w-295 grid-cols-4 gap-px overflow-hidden rounded-[34px] bg-[#132321] text-white shadow-brand max-[960px]:grid-cols-2 max-[640px]:mx-3.5 max-[640px]:grid-cols-1 max-[640px]:rounded-3xl"
      aria-label="Company highlights"
    >
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="metrics-cell px-[clamp(18px,3vw,34px)] py-7"
        >
          <strong className="block font-display text-[clamp(2rem,4vw,3.2rem)] leading-none">
            {metric.value}
          </strong>
          <span className="mt-2.25 block text-[0.92rem] font-[850] text-white/72">
            {metric.label}
          </span>
        </div>
      ))}
    </section>
  );
}
