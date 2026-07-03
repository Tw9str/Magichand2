import { Check } from 'lucide-react';

const proof = [
  'Bonded and insured teams',
  'Same-week availability',
  'Supplies and equipment included',
  'Residential and commercial plans',
];

export function Standards() {
  return (
    <section
      className="relative z-[1] mx-auto grid max-w-[1180px] grid-cols-[minmax(300px,0.9fr)_minmax(0,1fr)] items-center gap-[clamp(34px,7vw,82px)] pt-[clamp(76px,11vw,128px)] max-[960px]:grid-cols-1 max-[640px]:px-[14px]"
      id="standards"
    >
      <div
        className="standards-image"
        aria-label="Clean modern company building lobby"
      />
      <div>
        <p className="inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-green-deep">
          Magic Hand standard
        </p>
        <h2 className="font-display text-[clamp(2.35rem,5vw,4.7rem)] leading-[0.98]">
          Professional crews, modern checklists, and visible results.
        </h2>
        <p className="leading-[1.7] text-ink-soft">
          Every visit follows a clear operating checklist, room notes, product
          preferences, and a final inspection so your space feels consistent
          after every clean.
        </p>

        <div className="mt-[30px] grid grid-cols-2 gap-3 max-[640px]:grid-cols-1">
          {proof.map((item) => (
            <span
              key={item}
              className="flex min-h-[56px] items-center gap-[10px] rounded-[18px] border border-line bg-white/[0.76] px-[14px] py-3 font-[850] text-[#203734]"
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
