import type { Locale } from '@/lib/locales';
import { defaultLocale } from '@/lib/locales';
import { Contact } from './Contact';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { Metrics } from './Metrics';
import { Partners } from './Partners';
import { Process } from './Process';
import { Services } from './Services';
import { Standards } from './Standards';
import { Testimonials } from './Testimonials';

export function HomePage({ locale = defaultLocale }: { locale?: Locale }) {
  return (
    <main className="min-h-screen overflow-hidden bg-shell">
      <Hero locale={locale} />
      <Metrics locale={locale} />
      <Services locale={locale} />
      <Standards locale={locale} />
      <Partners locale={locale} />
      <Testimonials locale={locale} />
      <Process locale={locale} />
      <Contact locale={locale} />
      <Footer locale={locale} />
    </main>
  );
}
