import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  getContent,
  getSettings,
  pickContent,
} from '@/lib/content';
import type { Locale } from '@/lib/locales';
import { defaultLocale } from '@/lib/locales';
import { ContactForm } from './ContactForm';
import { WhatsAppIcon } from './WhatsAppIcon';

export async function Contact({ locale = defaultLocale }: { locale?: Locale }) {
  const [settings, content] = await Promise.all([
    getSettings(),
    getContent(locale),
  ]);

  const contactChannels = [
    {
      href: buildWhatsAppUrl(settings),
      label: content['contact.whatsappLabel'],
      value: content['contact.whatsappValue'],
      icon: <WhatsAppIcon size={22} aria-hidden="true" />,
      external: true,
    },
    {
      href: `tel:${settings.phone}`,
      label: content['contact.callLabel'],
      value: settings.phoneDisplay,
      icon: <Phone size={20} aria-hidden="true" className="text-green-deep" />,
      external: false,
    },
    {
      href: `mailto:${settings.email}`,
      label: content['contact.emailLabel'],
      value: settings.email,
      icon: <Mail size={20} aria-hidden="true" className="text-green-deep" />,
      external: false,
    },
  ];

  return (
    <section
      className="contact-bg relative z-1 mx-auto mt-[clamp(76px,11vw,128px)] grid max-w-295 grid-cols-[minmax(300px,0.82fr)_minmax(360px,1fr)] items-start gap-[clamp(28px,5vw,58px)] rounded-t-[38px] p-[clamp(40px,8vw,76px)] text-white max-[960px]:grid-cols-1 max-[640px]:rounded-t-[28px] max-[640px]:px-4.5 max-[640px]:py-8.5"
      id="contact"
      style={
        {
          '--contact-bg-image': `url(${content['contact.backgroundImage']})`,
        } as CSSProperties
      }
    >
      <div className="grid gap-5">
        <p className="inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-white/78">
          {content['contact.badge']}
        </p>
        <h2 className="max-w-140 font-display text-[clamp(2.35rem,4.4vw,3.8rem)] leading-[1.02]">
          {content['contact.heading']}
        </h2>
        <p className="leading-[1.7] text-white/78">
          {content['contact.subheading']}
        </p>

        <div className="grid gap-3" aria-label="Contact options">
          {contactChannels.map((channel) => (
            <Link
              key={channel.label}
              className="group flex items-center gap-3.5 rounded-2xl border border-white/14 bg-white/8 px-4 py-3 backdrop-blur-sm transition duration-180 hover:-translate-y-0.5 hover:border-white/28 hover:bg-white/16"
              href={channel.href}
              {...(channel.external
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-[14px] bg-white shadow-card">
                {channel.icon}
              </span>
              <span className="grid gap-0.5">
                <small className="text-[0.72rem] font-black tracking-[0.08em] uppercase text-white/60">
                  {channel.label}
                </small>
                <strong className="font-display text-[1.02rem] leading-tight">
                  {channel.value}
                </strong>
              </span>
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="ml-auto flex-none text-white/40 transition duration-180 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              />
            </Link>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2.5 border-t border-white/14 pt-4.5 text-[0.9rem] font-[850] text-white/70">
          <span className="inline-flex items-center gap-2">
            <MapPin size={16} aria-hidden="true" />
            {settings.serviceArea}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock3 size={16} aria-hidden="true" />
            {settings.hours}
          </span>
        </div>
      </div>

      <ContactForm
        whatsappNumber={settings.whatsappNumber}
        emailAddress={settings.email}
        businessName={settings.businessName}
        labels={pickContent(content, 'contactForm.')}
      />
    </section>
  );
}
