import Link from 'next/link';
import type { CSSProperties } from 'react';
import {
  ArrowRight,
  CalendarCheck,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  getAverageRating,
  getContent,
  getSettings,
} from '@/lib/content';
import type { Locale } from '@/lib/locales';
import { defaultLocale, locales, rootLocalePath } from '@/lib/locales';
import { Header } from './Header';

export async function Hero({ locale = defaultLocale }: { locale?: Locale }) {
  const [settings, content] = await Promise.all([
    getSettings(),
    getContent(locale),
  ]);

  const ratingValue = content['hero.ratingValue'];
  const rating =
    ratingValue === 'auto' ? await getAverageRating() : ratingValue;
  const ratingCaption = `${rating} ${content['hero.ratingCaption']}`;

  const backgroundVars = {
    '--hero-bg-image': `url(${content['hero.backgroundImage']})`,
    '--hero-photo-image': `url(${content['hero.photoImage']})`,
  } as CSSProperties;

  return (
    <section
      className="hero-bg relative min-h-svh px-[clamp(18px,4vw,56px)] pt-5.5 pb-11.5 max-[640px]:min-h-0 max-[640px]:p-3.5 max-[640px]:pb-11.5"
      id="home"
      style={backgroundVars}
    >
      <Header
        businessName={settings.businessName}
        tagline={settings.tagline}
        whatsappUrl={buildWhatsAppUrl(settings)}
        phone={settings.phone}
        phoneDisplay={settings.phoneDisplay}
        nav={[
          { href: '#services', label: content['header.navServices'] },
          { href: '#partners', label: content['header.navClients'] },
          { href: '#reviews', label: content['header.navReviews'] },
          { href: '#standards', label: content['header.navStandards'] },
          { href: '#contact', label: content['header.navContact'] },
        ]}
        whatsappCta={content['header.whatsappCta']}
        callCta={content['header.callCta']}
        locale={locale}
        languageLinks={locales.map((code) => ({
          locale: code,
          href: rootLocalePath(code),
        }))}
      />

      <div className="relative z-1 mx-auto grid max-w-295 grid-cols-[minmax(0,1fr)_minmax(340px,0.86fr)] items-center gap-[clamp(32px,7vw,74px)] pt-[clamp(42px,7vw,74px)] max-[960px]:grid-cols-1 max-[640px]:pt-8.5">
        <div className="animate-rise-in">
          <p className="mb-4.5 inline-flex items-center gap-2 text-[0.78rem] font-[950] uppercase text-green-deep">
            <Sparkles size={18} aria-hidden="true" />
            {content['hero.badge']}
          </p>
          <h1 className="mb-5.5 max-w-190 font-display text-[clamp(3rem,6.6vw,6.15rem)] leading-[0.94] text-[#10201d] max-[640px]:text-[clamp(2.7rem,15vw,3.65rem)] max-[640px]:leading-[0.98]">
            {content['hero.heading']}
          </h1>
          <p className="max-w-150 text-[clamp(1.04rem,2vw,1.28rem)] leading-[1.68] text-[#39534d]">
            {content['hero.subheading']}
          </p>

          <div className="mt-7 flex flex-wrap gap-3.5">
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-2.25 whitespace-nowrap rounded-full bg-linear-to-br from-green to-green-deep px-6 font-black text-white transition duration-180 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(56,189,59,0.26)] max-[640px]:w-full"
              href={content['hero.primaryCtaHref']}
            >
              {content['hero.primaryCtaLabel']}
              <ArrowRight size={19} aria-hidden="true" />
            </Link>
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-2.25 whitespace-nowrap rounded-full border border-line bg-white/74 px-5.5 font-black text-[#1d322e] transition duration-180 hover:-translate-y-0.5 hover:bg-white max-[640px]:w-full"
              href={content['hero.secondaryCtaHref']}
            >
              {content['hero.secondaryCtaLabel']}
            </Link>
          </div>

          <div
            className="mt-5.5 flex flex-wrap items-center gap-2.5 text-[0.94rem] font-[850] text-[#405752]"
            aria-label="Magic Hand customer rating"
          >
            <span className="inline-flex gap-0.5 text-gold" aria-hidden="true">
              <Star size={17} fill="currentColor" />
              <Star size={17} fill="currentColor" />
              <Star size={17} fill="currentColor" />
              <Star size={17} fill="currentColor" />
              <Star size={17} fill="currentColor" />
            </span>
            <span>{ratingCaption}</span>
          </div>
        </div>

        <div
          className="relative min-h-142.5 animate-[rise-in_700ms_140ms_ease_both] max-[960px]:min-h-135 max-[640px]:min-h-107.5"
          aria-label="Magic Hand team preparing a modern office lobby"
        >
          <div className="hero-photo" />
          <div className="absolute left-4.5 top-23 z-3 flex items-center gap-2 rounded-full border border-white/90 bg-white/88 px-4 py-3 font-[950] text-green-deep shadow-float backdrop-blur-[18px] max-[640px]:left-3 max-[640px]:top-18">
            <Users size={20} aria-hidden="true" />
            {content['hero.cardTeam']}
          </div>
          <div className="absolute bottom-11.5 left-0 z-2 flex max-w-75 items-center gap-3.75 rounded-[26px] border border-white/90 bg-white/88 p-4.5 shadow-float backdrop-blur-[18px] max-[640px]:bottom-3.5 max-[640px]:left-3 max-[640px]:right-3 max-[640px]:max-w-none">
            <div>
              <span className="inline-flex h-13 w-13 items-center justify-center rounded-[18px] bg-mint text-green-deep">
                <CalendarCheck size={22} aria-hidden="true" />
              </span>
            </div>
            <div>
              <strong className="block font-display text-base">
                {content['hero.cardRouteTitle']}
              </strong>
              <p className="mt-1 text-[0.88rem] leading-[1.45] text-ink-soft">
                {content['hero.cardRouteText']}
              </p>
            </div>
          </div>
          <div className="absolute right-1 top-14.5 z-3 flex items-center gap-2 rounded-full border border-white/90 bg-white/88 px-3.75 py-3 font-[950] text-blue-deep shadow-float backdrop-blur-[18px] max-[640px]:right-3 max-[640px]:top-4">
            <ShieldCheck size={22} aria-hidden="true" />
            {content['hero.cardInsured']}
          </div>
        </div>
      </div>
    </section>
  );
}
