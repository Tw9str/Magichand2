import { Handshake } from 'lucide-react';

const partners = [
  'Oakline Offices',
  'Blue Harbor Residences',
  'Northstar Clinic',
  'GreenPoint Retail',
  'Meridian Tower',
  'CityStay Suites',
];

export function Partners() {
  return (
    <section
      className="relative z-[1] mx-auto max-w-[1180px] px-[clamp(18px,4vw,0px)] pt-[clamp(76px,11vw,128px)] max-[640px]:px-[14px]"
      id="partners"
    >
      <div className="mb-[34px] block max-w-[680px]">
        <p className="inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-green-deep">
          Customers and partnerships
        </p>
        <h2 className="font-display text-[clamp(2.35rem,5vw,4.7rem)] leading-[0.98]">
          Trusted by property teams, offices, clinics, and busy homes.
        </h2>
      </div>

      <div className="mt-[34px] grid grid-cols-[minmax(280px,0.62fr)_minmax(0,1fr)] items-stretch gap-px overflow-hidden rounded-[34px] bg-[#10211f] text-white shadow-brand max-[960px]:grid-cols-1">
        <div className="partner-intro-bg p-[clamp(28px,5vw,46px)]">
          <span className="inline-flex h-[58px] w-[58px] items-center justify-center rounded-[20px] border border-white/[0.16] bg-white/[0.12] text-[#8ee89a]">
            <Handshake size={28} aria-hidden="true" />
          </span>
          <h3 className="mt-7 mb-[14px] font-display text-[clamp(1.6rem,3vw,2.45rem)] leading-[1.05]">
            Built for recurring partnerships.
          </h3>
          <p className="leading-[1.75] text-white/[0.72]">
            Magic Hand supports residential clients and commercial operators
            with repeatable cleaning plans, site notes, and flexible scheduling.
          </p>
        </div>

        <div
          className="grid grid-cols-3 max-[960px]:grid-cols-1"
          aria-label="Representative customers"
        >
          {partners.map((partner) => (
            <span
              key={partner}
              className="flex min-h-[128px] items-center border-b border-l border-white/[0.08] bg-white/[0.065] p-[22px] font-display text-[clamp(1.02rem,2vw,1.35rem)] font-extrabold max-[640px]:min-h-[86px]"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
