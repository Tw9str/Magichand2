import { Hero } from './components/Hero';
import { Metrics } from './components/Metrics';
import { Services } from './components/Services';
import { Standards } from './components/Standards';
import { Partners } from './components/Partners';
import { Testimonials } from './components/Testimonials';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-shell">
      <Hero />
      <Metrics />
      <Services />
      <Standards />
      <Partners />
      <Testimonials />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}
