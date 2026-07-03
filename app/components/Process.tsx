import { ClipboardCheck, Users, Waves } from 'lucide-react';

const steps = [
  {
    title: 'Walkthrough and quote',
    copy: 'We review your space, priorities, timing, and any product preferences before pricing.',
    icon: ClipboardCheck,
  },
  {
    title: 'Dedicated Magic Hand crew',
    copy: 'A trained crew arrives with supplies, equipment, and a visit plan built around your space.',
    icon: Users,
  },
  {
    title: 'Quality check before we leave',
    copy: 'Supervisors inspect high-touch zones, surfaces, floors, and presentation details.',
    icon: Waves,
  },
];

export function Process() {
  return (
    <section className="relative z-[1] mx-auto max-w-[1180px] px-[clamp(18px,4vw,0px)] pt-[clamp(76px,11vw,128px)] max-[640px]:px-[14px]">
      <div className="mb-[34px] block max-w-[680px]">
        <p className="inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-green-deep">
          Simple booking
        </p>
        <h2 className="font-display text-[clamp(2.35rem,5vw,4.7rem)] leading-[0.98]">
          From walkthrough to sparkling handoff.
        </h2>
      </div>

      <div className="mt-[34px] grid grid-cols-3 gap-[18px] max-[960px]:grid-cols-2 max-[640px]:grid-cols-1">
        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <article
              className="relative min-h-[310px] rounded-[28px] border border-white/[0.88] bg-white/[0.82] p-7 shadow-card"
              key={step.title}
            >
              <span className="absolute right-[22px] top-[18px] font-display text-[4rem] font-extrabold leading-none text-[rgba(91,164,232,0.3)]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <Icon size={28} aria-hidden="true" className="text-blue-deep" />
              <h3 className="mt-[26px] mb-3 font-display text-[1.32rem]">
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
