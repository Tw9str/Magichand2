'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import Link from 'next/link';
import { Languages, Menu, Phone, X } from 'lucide-react';
import type { Locale } from '@/lib/locales';
import { localeNativeLabels } from '@/lib/locales';
import { WhatsAppIcon } from './WhatsAppIcon';

const emptySubscribe = () => () => {};

export type HeaderProps = {
  businessName: string;
  tagline: string;
  whatsappUrl: string;
  phone: string;
  phoneDisplay: string;
  nav: { href: string; label: string }[];
  whatsappCta: string;
  callCta: string;
  locale: Locale;
  languageLinks: { locale: Locale; href: string }[];
};

export function Header({
  businessName,
  tagline,
  whatsappUrl,
  phone,
  phoneDisplay,
  nav,
  whatsappCta,
  callCta,
  locale,
  languageLinks,
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('keydown', handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  const alternateLanguageLink = languageLinks.find(
    (link) => link.locale !== locale,
  );

  return (
    <header className="relative z-20 mx-auto flex max-w-295 items-center justify-between gap-6 rounded-[30px] border border-white/80 bg-white/78 py-3 pr-3.5 pl-4 shadow-header backdrop-blur-[22px] max-[1240px]:flex-wrap max-[1240px]:gap-y-3 max-[960px]:rounded-3xl max-[640px]:grid max-[640px]:grid-cols-[minmax(0,1fr)_auto_auto_auto_auto] max-[640px]:gap-2 max-[640px]:p-2.5">
      <Link
        className="flex min-w-max items-center gap-2.75 max-[640px]:min-w-0"
        href="#home"
        aria-label={`${businessName} home`}
      >
        <Image
          className="h-13 w-13 max-[640px]:h-11 max-[640px]:w-11"
          src="/logo.svg"
          alt=""
          width={52}
          height={52}
          priority
        />
        <span>
          <strong className="block font-display text-[1.02rem] leading-[1.05] max-[640px]:text-[0.98rem]">
            {businessName}
          </strong>
          <small className="mt-0.75 block text-[0.72rem] font-extrabold uppercase text-ink-soft max-[640px]:text-[0.66rem]">
            {tagline}
          </small>
        </span>
      </Link>

      <nav
        className="flex items-center gap-[clamp(16px,3vw,34px)] text-[0.94rem] font-extrabold text-[#314743] max-[1240px]:order-3 max-[1240px]:w-full max-[1240px]:justify-center max-[1240px]:gap-[clamp(14px,3vw,26px)] max-[1240px]:border-t max-[1240px]:border-[rgba(18,33,31,0.08)] max-[1240px]:pt-3 max-[1240px]:text-[0.9rem] max-[640px]:hidden"
        aria-label="Primary navigation"
      >
        {nav.map((link) => (
          <Link
            key={link.href}
            className="transition-colors duration-180 hover:text-green-deep"
            href={link.href}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="flex min-w-max items-center gap-2.5 max-[640px]:contents">
        <div
          className="flex rounded-full bg-[#f1f6f3] p-1 max-[640px]:hidden"
          aria-label="Language selector"
        >
          {languageLinks.map((link) => {
            const active = link.locale === locale;
            return (
              <Link
                key={link.locale}
                className={`inline-flex min-h-10 items-center rounded-full px-3 text-[0.78rem] font-black transition-colors duration-160 ${
                  active
                    ? 'bg-white text-green-deep shadow-card'
                    : 'text-ink-soft hover:text-green-deep'
                }`}
                href={link.href}
                hrefLang={link.locale}
                aria-current={active ? 'true' : undefined}
              >
                {link.locale.toUpperCase()}
              </Link>
            );
          })}
        </div>

        <Link
          className="inline-flex min-h-12 items-center justify-center gap-2.25 whitespace-nowrap rounded-full bg-ink px-4.5 font-black text-white transition duration-180 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(56,189,59,0.26)] max-[1240px]:hidden"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={18} aria-hidden="true" />
          {whatsappCta}
        </Link>

        <Link
          className="inline-flex min-h-12 items-center justify-center gap-2.25 whitespace-nowrap rounded-full bg-[#f1f6f3] px-4.5 font-black text-[#16302c] transition duration-180 hover:-translate-y-0.5 hover:bg-[#e3efe9] max-[1240px]:hidden"
          href={`tel:${phone}`}
        >
          <Phone size={18} aria-hidden="true" className="text-green-deep" />
          {callCta}
        </Link>

        <Link
          className="hidden h-11.5 w-11.5 items-center justify-center rounded-[14px] bg-[#f1f6f3] transition-transform duration-180 active:scale-94 max-[1240px]:inline-flex"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
        >
          <WhatsAppIcon size={22} aria-hidden="true" />
        </Link>

        <Link
          className="hidden h-11.5 w-11.5 items-center justify-center rounded-[14px] bg-[#f1f6f3] text-green-deep transition-transform duration-180 active:scale-94 max-[1240px]:inline-flex"
          href={`tel:${phone}`}
          aria-label={`Call us at ${phoneDisplay}`}
        >
          <Phone size={20} aria-hidden="true" />
        </Link>

        {alternateLanguageLink && (
          <Link
            className="hidden h-11.5 min-w-11.5 items-center justify-center gap-1.5 rounded-[14px] bg-white px-2.5 text-[0.76rem] font-black text-green-deep shadow-card transition-transform duration-180 active:scale-94 max-[640px]:inline-flex"
            href={alternateLanguageLink.href}
            hrefLang={alternateLanguageLink.locale}
            aria-label={`Switch language to ${localeNativeLabels[alternateLanguageLink.locale]}`}
          >
            <Languages size={15} aria-hidden="true" />
            {alternateLanguageLink.locale.toUpperCase()}
          </Link>
        )}

        <button
          type="button"
          className="menu-toggle"
          aria-label="Open navigation menu"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen(true)}
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>

      {mounted &&
        createPortal(
          <div
            className={`mobile-drawer${open ? ' is-open' : ''}`}
            id="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            inert={!open}
          >
            <button
              type="button"
              className="drawer-backdrop"
              aria-label="Close navigation menu"
              tabIndex={-1}
              onClick={closeMenu}
            />

            <div className="drawer-panel">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2.5">
                  <Image src="/logo.svg" alt="" width={46} height={46} />
                  <span>
                    <strong className="block font-display text-[1.02rem] leading-[1.05]">
                      {businessName}
                    </strong>
                    <small className="mt-0.75 block text-[0.72rem] font-extrabold uppercase text-ink-soft">
                      {tagline}
                    </small>
                  </span>
                </span>
                <button
                  type="button"
                  className="inline-flex h-10.5 w-10.5 cursor-pointer items-center justify-center rounded-xl border-0 bg-[#f1f6f3] text-[#203734] transition-colors duration-180 hover:bg-[#e3efe9]"
                  aria-label="Close navigation menu"
                  onClick={closeMenu}
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>

              <nav
                className="flex flex-col gap-0.5 border-t border-[rgba(18,33,31,0.08)] pt-2.5"
                aria-label="Mobile navigation"
              >
                {nav.map((link) => (
                  <Link
                    key={link.href}
                    className="flex min-h-13.5 items-center rounded-2xl px-4 text-[1.12rem] font-extrabold text-[#1d322f] transition-colors duration-160 hover:bg-surface-strong hover:text-green-deep"
                    href={link.href}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <div className="grid grid-cols-2 gap-2 border-t border-[rgba(18,33,31,0.08)] pt-2.5">
                <Link
                  className="flex min-h-12.5 items-center justify-center gap-2 rounded-2xl bg-ink px-3 text-[0.92rem] font-black text-white transition-transform duration-180 active:scale-96"
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                >
                  <WhatsAppIcon size={18} aria-hidden="true" />
                  {whatsappCta}
                </Link>

                <Link
                  className="flex min-h-12.5 items-center justify-center gap-2 rounded-2xl bg-[#f1f6f3] px-3 text-[0.92rem] font-black text-[#16302c] transition-transform duration-180 active:scale-96"
                  href={`tel:${phone}`}
                  onClick={closeMenu}
                >
                  <Phone
                    size={18}
                    aria-hidden="true"
                    className="text-green-deep"
                  />
                  {callCta}
                </Link>
              </div>

              <nav
                className="grid grid-cols-2 gap-1 rounded-[20px] bg-[#f1f6f3] p-1"
                aria-label="Language selector"
              >
                {languageLinks.map((link) => {
                  const active = link.locale === locale;
                  return (
                    <Link
                      key={link.locale}
                      className={`flex min-h-11.5 items-center justify-center rounded-2xl text-[0.92rem] font-extrabold transition-colors duration-160 ${
                        active
                          ? 'bg-white text-green-deep shadow-card'
                          : 'bg-surface-strong text-[#1d322f] hover:text-green-deep'
                      }`}
                      href={link.href}
                      hrefLang={link.locale}
                      aria-current={active ? 'page' : undefined}
                      onClick={closeMenu}
                    >
                      {localeNativeLabels[link.locale]}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
}
