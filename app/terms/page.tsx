import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | Magic Hand',
  description: 'Service terms for Magic Hand cleaning inquiries and bookings.',
};

export default function TermsPage() {
  return (
    <main className="bg-legal min-h-screen px-[clamp(18px,5vw,64px)] pt-7 pb-19">
      <header className="mx-auto flex max-w-230 items-center justify-between max-[640px]:flex-col max-[640px]:items-start">
        <Link
          className="flex min-w-max items-center gap-2.75"
          href="/"
          aria-label="Magic Hand home"
        >
          <Image src="/logo.svg" alt="" width={52} height={52} priority />
          <span>
            <strong className="block font-display text-[1.02rem] leading-[1.05]">
              Magic Hand
            </strong>
            <small className="mt-0.75 block text-[0.72rem] font-extrabold uppercase text-ink-soft">
              Cleaning services
            </small>
          </span>
        </Link>
        <Link
          className="inline-flex min-h-11.5 items-center rounded-full bg-ink px-4.5 font-black text-white"
          href="/"
        >
          Back to home
        </Link>
      </header>

      <article className="mx-auto mt-10.5 max-w-230 rounded-[34px] border border-white/92 bg-white/86 p-[clamp(30px,6vw,58px)] shadow-brand">
        <p className="inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-green-deep">
          Legal
        </p>
        <h1 className="max-w-195 font-display text-[clamp(2.6rem,6vw,5.2rem)]">
          Terms of Service
        </h1>
        <p className="leading-[1.8] text-ink-soft">
          Last updated: June 25, 2026
        </p>
        <p className="leading-[1.8] text-ink-soft">
          These terms explain the basic conditions for requesting, scheduling,
          and receiving cleaning services from Magic Hand. They are a practical
          website template and should be reviewed by local counsel before use in
          a real business.
        </p>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          Service Requests
        </h2>
        <p className="leading-[1.8] text-ink-soft">
          Submitting a form, email, phone call, or WhatsApp message is a request
          for information and does not guarantee availability, pricing, or a
          confirmed appointment. A booking is confirmed only after Magic Hand
          accepts the scope, date, and price.
        </p>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          Access and Site Conditions
        </h2>
        <p className="leading-[1.8] text-ink-soft">
          Customers are responsible for providing safe access, accurate property
          details, parking or entry instructions, and notice of fragile items,
          restricted areas, pets, hazards, or special product requirements.
        </p>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          Pricing and Changes
        </h2>
        <p className="leading-[1.8] text-ink-soft">
          Estimates may change if the property size, condition, requested tasks,
          or required labor differs from the information provided. Any material
          scope changes should be approved before additional work begins.
        </p>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          Cancellations
        </h2>
        <p className="leading-[1.8] text-ink-soft">
          Cancellation, rescheduling, and lockout fees may apply when a
          confirmed appointment is changed with short notice or when the team
          cannot access the property at the scheduled time.
        </p>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          Limitations
        </h2>
        <p className="leading-[1.8] text-ink-soft">
          Magic Hand may decline unsafe work, biohazards, pest infestations,
          heavy lifting, exterior height work, or tasks outside the agreed
          cleaning scope. Service results may vary based on age, wear, staining,
          damage, or maintenance history of surfaces.
        </p>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          Contact
        </h2>
        <p className="leading-[1.8] text-ink-soft">
          Questions about these terms can be sent to hello@magichand.cleaning or
          by WhatsApp using the contact options on the website.
        </p>
      </article>
    </main>
  );
}
