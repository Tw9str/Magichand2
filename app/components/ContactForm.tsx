'use client';

import { FormEvent, useMemo, useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import Link from 'next/link';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  service: 'Residential Reset',
  message: '',
};

const fieldClasses =
  'min-h-[50px] w-full rounded-2xl border border-line bg-[#f4fbf7] px-[14px] py-3 font-[750] text-[#142422] outline-none focus:border-[rgba(56,189,59,0.72)] focus:shadow-[0_0_0_4px_rgba(56,189,59,0.14)]';

const labelClasses = 'grid gap-2 text-[0.84rem] font-black text-[#25433e]';

export function ContactForm({
  whatsappNumber,
  emailAddress,
  businessName,
}: {
  whatsappNumber: string;
  emailAddress: string;
  businessName: string;
}) {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const inquiryMessage = useMemo(() => {
    return [
      `Hello ${businessName}, I would like a cleaning quote.`,
      `Name: ${form.name || 'Not provided'}`,
      `Phone: ${form.phone || 'Not provided'}`,
      `Email: ${form.email || 'Not provided'}`,
      `Service: ${form.service}`,
      `Details: ${form.message || 'Not provided'}`,
    ].join('\n');
  }, [form, businessName]);

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    inquiryMessage,
  )}`;

  const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(
    `${businessName} cleaning inquiry`,
  )}&body=${encodeURIComponent(inquiryMessage)}`;

  function updateField(field: keyof typeof initialForm, value: string) {
    setSubmitted(false);
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <form
      className="grid gap-3.75 rounded-[30px] border border-white/92 bg-white/94 p-[clamp(22px,4vw,30px)] text-ink shadow-brand"
      onSubmit={handleSubmit}
    >
      <div className="mb-1 flex items-center gap-3.5">
        <span className="inline-flex h-13 w-13 items-center justify-center rounded-[18px] bg-mint text-green-deep">
          <Send size={20} aria-hidden="true" />
        </span>
        <div>
          <strong className="block font-display text-[1.22rem]">
            Send an inquiry
          </strong>
          <p className="mt-1 text-[0.93rem] leading-[1.45] text-ink-soft">
            We will reply with availability and a clear estimate.
          </p>
        </div>
      </div>

      <label className={labelClasses}>
        Full name
        <input
          required
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(event) => updateField('name', event.target.value)}
          placeholder="Your name"
          className={fieldClasses}
        />
      </label>

      <div className="grid grid-cols-2 gap-3 max-[640px]:grid-cols-1">
        <label className={labelClasses}>
          Phone
          <input
            required
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => updateField('phone', event.target.value)}
            placeholder="Your phone"
            className={fieldClasses}
          />
        </label>

        <label className={labelClasses}>
          Email
          <input
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder="you@email.com"
            className={fieldClasses}
          />
        </label>
      </div>

      <label className={labelClasses}>
        Service needed
        <select
          value={form.service}
          onChange={(event) => updateField('service', event.target.value)}
          className={fieldClasses}
        >
          <option>Residential Reset</option>
          <option>Office Care</option>
          <option>Deep Sanitizing</option>
          <option>Eco Programs</option>
          <option>Commercial partnership</option>
        </select>
      </label>

      <label className={labelClasses}>
        Cleaning details
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(event) => updateField('message', event.target.value)}
          placeholder="Tell us the property type, location, rooms, preferred day, and anything important."
          className={`${fieldClasses} min-h-29 resize-y`}
        />
      </label>

      <div className="grid grid-cols-[1fr_0.76fr] gap-2.5 max-[640px]:grid-cols-1">
        <button
          type="submit"
          className="inline-flex min-h-13 cursor-pointer items-center justify-center gap-2.25 rounded-full border-0 bg-linear-to-br from-green to-green-deep font-[950] text-white transition duration-180 hover:-translate-y-0.5"
        >
          <WhatsAppIcon size={19} aria-hidden="true" />
          Send via WhatsApp
        </button>
        <Link
          href={mailtoUrl}
          className="inline-flex min-h-13 items-center justify-center gap-2.25 rounded-full bg-[#eaf7ff] font-[950] text-blue-deep transition duration-180 hover:-translate-y-0.5"
        >
          <Mail size={19} aria-hidden="true" />
          Email instead
        </Link>
      </div>

      {submitted && (
        <p
          className="m-0 rounded-2xl border border-[rgba(56,189,59,0.24)] bg-[#eef9f1] px-3.5 py-3 text-[0.9rem] font-[850] text-green-deep"
          role="status"
        >
          WhatsApp opened with your inquiry details ready to send.
        </p>
      )}
    </form>
  );
}
