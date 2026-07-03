import { Building2, Leaf, Sparkles, SprayCan } from 'lucide-react';

const services = [
  {
    title: 'Residential Reset',
    copy: 'Detailed room-by-room cleaning, linen refresh, kitchens, baths, glass, and finishing touches.',
    icon: Sparkles,
  },
  {
    title: 'Office Care',
    copy: 'Daily or weekly cleaning for desks, meeting rooms, lobbies, floors, restrooms, and break areas.',
    icon: Building2,
  },
  {
    title: 'Deep Sanitizing',
    copy: 'High-touch disinfection, appliance detailing, grout work, post-renovation dust, and move-in cleans.',
    icon: SprayCan,
  },
  {
    title: 'Eco Programs',
    copy: 'Low-scent products, water-wise methods, HEPA vacuums, and safer routines for busy families and teams.',
    icon: Leaf,
  },
];

export function Services() {
  return (
    <section
      className="relative z-[1] mx-auto max-w-[1180px] px-[clamp(18px,4vw,0px)] pt-[clamp(76px,11vw,128px)] max-[640px]:px-[14px]"
      id="services"
    >
      <div className="mb-[34px] grid grid-cols-[0.85fr_1fr] items-end gap-6 max-[960px]:grid-cols-1">
        <p className="inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-green-deep">
          What we clean
        </p>
        <h2 className="font-display text-[clamp(2.35rem,5vw,4.7rem)] leading-[0.98]">
          Designed for high-traffic spaces and carefully lived-in homes.
        </h2>
      </div>

      <div className="grid grid-cols-4 gap-[18px] max-[960px]:grid-cols-2 max-[640px]:grid-cols-1">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <article
              className="min-h-[286px] rounded-[26px] border border-white/[0.88] bg-white/[0.82] p-[26px] shadow-card"
              key={service.title}
            >
              <span className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-[18px] bg-mint text-green-deep">
                <Icon size={25} aria-hidden="true" />
              </span>
              <h3 className="mt-[26px] mb-3 font-display text-[1.32rem]">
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
