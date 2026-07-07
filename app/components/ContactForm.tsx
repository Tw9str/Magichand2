'use client';

import { FormEvent, useMemo, useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import Link from 'next/link';

const fieldClasses =
  'min-h-[50px] w-full rounded-2xl border border-line bg-[#f4fbf7] px-[14px] py-3 font-[750] text-[#142422] outline-none focus:border-[rgba(56,189,59,0.72)] focus:shadow-[0_0_0_4px_rgba(56,189,59,0.14)]';

const labelClasses = 'grid gap-2 text-[0.84rem] font-black text-[#25433e]';

export function ContactForm({
  whatsappNumber,
  emailAddress,
  businessName,
  labels,
}: {
  whatsappNumber: string;
  emailAddress: string;
  businessName: string;
  /** All `contactForm.*` content entries. */
  labels: Record<string, string>;
}) {
  const t = (key: string) => labels[`contactForm.${key}`] ?? '';

  const services = t('serviceOptions')
    .split('\n')
    .map((option) => option.trim())
    .filter(Boolean);

  const [form, setForm] = useState(() => ({
    name: '',
    phone: '',
    email: '',
    service: services[0] ?? '',
    message: '',
  }));
  const [submitted, setSubmitted] = useState(false);

  const empty = t('msgEmpty');
  const inquiryMessage = useMemo(() => {
    return [
      t('msgIntro').replaceAll('{business}', businessName),
      `${t('msgName')}: ${form.name || empty}`,
      `${t('msgPhone')}: ${form.phone || empty}`,
      `${t('msgEmail')}: ${form.email || empty}`,
      `${t('msgService')}: ${form.service}`,
      `${t('msgDetails')}: ${form.message || empty}`,
    ].join('\n');
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `t` reads the stable labels prop
  }, [form, businessName, labels]);

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    inquiryMessage,
  )}`;

  const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(
    t('emailSubject').replaceAll('{business}', businessName),
  )}&body=${encodeURIComponent(inquiryMessage)}`;

  function updateField(field: keyof typeof form, value: string) {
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
            {t('title')}
          </strong>
          <p className="mt-1 text-[0.93rem] leading-[1.45] text-ink-soft">
            {t('subtitle')}
          </p>
        </div>
      </div>

      <label className={labelClasses}>
        {t('nameLabel')}
        <input
          required
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(event) => updateField('name', event.target.value)}
          placeholder={t('namePlaceholder')}
          className={fieldClasses}
        />
      </label>

      <div className="grid grid-cols-2 gap-3 max-[640px]:grid-cols-1">
        <label className={labelClasses}>
          {t('phoneLabel')}
          <input
            required
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => updateField('phone', event.target.value)}
            placeholder={t('phonePlaceholder')}
            className={fieldClasses}
          />
        </label>

        <label className={labelClasses}>
          {t('emailLabel')}
          <input
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder={t('emailPlaceholder')}
            className={fieldClasses}
          />
        </label>
      </div>

      <label className={labelClasses}>
        {t('serviceLabel')}
        <select
          value={form.service}
          onChange={(event) => updateField('service', event.target.value)}
          className={fieldClasses}
        >
          {services.map((service) => (
            <option key={service}>{service}</option>
          ))}
        </select>
      </label>

      <label className={labelClasses}>
        {t('detailsLabel')}
        <textarea
          required
          rows={4}
          value={form.message}
          onChange={(event) => updateField('message', event.target.value)}
          placeholder={t('detailsPlaceholder')}
          className={`${fieldClasses} min-h-29 resize-y`}
        />
      </label>

      <div className="grid grid-cols-[1fr_0.76fr] gap-2.5 max-[640px]:grid-cols-1">
        <button
          type="submit"
          className="inline-flex min-h-13 cursor-pointer items-center justify-center gap-2.25 rounded-full border-0 bg-linear-to-br from-green to-green-deep font-[950] text-white transition duration-180 hover:-translate-y-0.5"
        >
          <WhatsAppIcon size={19} aria-hidden="true" />
          {t('whatsappButton')}
        </button>
        <Link
          href={mailtoUrl}
          className="inline-flex min-h-13 items-center justify-center gap-2.25 rounded-full bg-[#eaf7ff] font-[950] text-blue-deep transition duration-180 hover:-translate-y-0.5"
        >
          <Mail size={19} aria-hidden="true" />
          {t('emailButton')}
        </Link>
      </div>

      {submitted && (
        <p
          className="m-0 rounded-2xl border border-[rgba(56,189,59,0.24)] bg-[#eef9f1] px-3.5 py-3 text-[0.9rem] font-[850] text-green-deep"
          role="status"
        >
          {t('successMessage')}
        </p>
      )}
    </form>
  );
}
