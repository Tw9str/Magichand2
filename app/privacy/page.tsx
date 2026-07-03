import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Magic Hand',
  description: 'Privacy policy for Magic Hand cleaning inquiries and bookings.',
};

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p className="leading-[1.8] text-ink-soft">
          Last updated: June 25, 2026
        </p>
        <p className="leading-[1.8] text-ink-soft">
          This policy explains how Magic Hand may collect and use information
          submitted through the website, email, phone, or WhatsApp. It is a
          practical website template and should be reviewed by local counsel
          before use in a real business.
        </p>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          Information We Collect
        </h2>
        <p className="leading-[1.8] text-ink-soft">
          We may collect contact details, property details, requested service
          type, preferred schedule, messages, and communication history needed
          to respond to inquiries or provide cleaning services.
        </p>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          How We Use Information
        </h2>
        <ul className="pl-[1.2rem]">
          <li className="leading-[1.8] text-ink-soft">
            Respond to quote requests and customer questions.
          </li>
          <li className="leading-[1.8] text-ink-soft">
            Schedule walkthroughs, visits, and recurring service plans.
          </li>
          <li className="leading-[1.8] text-ink-soft">
            Prepare estimates, invoices, service notes, and follow-up messages.
          </li>
          <li className="leading-[1.8] text-ink-soft">
            Improve service quality, communication, and customer support.
          </li>
        </ul>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          WhatsApp and Email
        </h2>
        <p className="leading-[1.8] text-ink-soft">
          If you contact Magic Hand by WhatsApp or email, your message is
          handled by those third-party communication providers according to
          their own privacy practices. Do not send sensitive information through
          these channels unless necessary.
        </p>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          Sharing
        </h2>
        <p className="leading-[1.8] text-ink-soft">
          We do not sell customer information. Information may be shared with
          staff, contractors, scheduling tools, payment providers, or service
          providers only as needed to operate the business or comply with law.
        </p>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          Retention and Choices
        </h2>
        <p className="leading-[1.8] text-ink-soft">
          We keep inquiry and service information only as long as reasonably
          needed for business, accounting, legal, and customer-service purposes.
          You may request updates or deletion by contacting Magic Hand.
        </p>

        <h2 className="mt-9 mb-3 font-display text-[clamp(1.35rem,3vw,2rem)]">
          Contact
        </h2>
        <p className="leading-[1.8] text-ink-soft">
          Privacy questions can be sent to hello@magichand.cleaning or through
          the WhatsApp contact option on the website.
        </p>
      </article>
    </main>
  );
}
