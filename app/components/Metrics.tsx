const metrics = [
  { value: '12k+', label: 'Spaces cleaned' },
  { value: '24 hr', label: 'Quote response' },
  { value: '98%', label: 'Client retention' },
  { value: '35', label: 'Trained specialists' },
];

export function Metrics() {
  return (
    <section
      className="relative z-[1] mx-auto -mt-7 grid max-w-[1180px] grid-cols-4 gap-px overflow-hidden rounded-[34px] bg-[#132321] text-white shadow-brand max-[960px]:grid-cols-2 max-[640px]:mx-[14px] max-[640px]:grid-cols-1 max-[640px]:rounded-[24px]"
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
          <span className="mt-[9px] block text-[0.92rem] font-[850] text-white/[0.72]">
            {metric.label}
          </span>
        </div>
      ))}
    </section>
  );
}
