import Image from 'next/image';
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Check,
  ClipboardCheck,
  Clock3,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  SprayCan,
  Star,
  Users,
  Waves,
} from 'lucide-react';

const services = [
  {
    title: 'Residential Reset',
    copy: 'Detailed room-by-room cleaning, linen refresh, kitchens, baths, glass, and finishing touches.',
    icon: Sparkles,
  },
  {
    title: 'Office Care',
    copy: 'Daily or weekly cleaning for desks, meeting rooms, lobbies, floors, restrooms, and break areas.',
    icon: Building2,
  },
  {
    title: 'Deep Sanitizing',
    copy: 'High-touch disinfection, appliance detailing, grout work, post-renovation dust, and move-in cleans.',
    icon: SprayCan,
  },
  {
    title: 'Eco Programs',
    copy: 'Low-scent products, water-wise methods, HEPA vacuums, and safer routines for busy families and teams.',
    icon: Leaf,
  },
];

const steps = [
  'Walkthrough and quote',
  'Dedicated Magic Hand crew',
  'Quality check before we leave',
];

const proof = [
  'Bonded and insured teams',
  'Same-week availability',
  'Supplies and equipment included',
  'Residential and commercial plans',
];

export default function Home() {
  return (
    <main className="site-shell">
      <section className="hero-section" id="home">
        <header className="site-header" aria-label="Magic Hand navigation">
          <a className="brand" href="#home" aria-label="Magic Hand home">
            <Image src="/logo.svg" alt="" width={52} height={52} priority />
            <span>
              <strong>Magic Hand</strong>
              <small>Cleaning services</small>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#services">Services</a>
            <a href="#standards">Standards</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="header-action" href="tel:+15550147622">
            <Phone size={18} aria-hidden="true" />
            Book a visit
          </a>
        </header>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">
              <Sparkles size={18} aria-hidden="true" />
              Premium cleaning for homes, offices, and buildings
            </p>
            <h1>Fresh spaces, handled with a Magic Hand.</h1>
            <p className="hero-lede">
              A modern cleaning company with trained crews, transparent service
              plans, and spotless routines for the places people depend on every
              day.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#contact">
                Get a free estimate
                <ArrowRight size={19} aria-hidden="true" />
              </a>
              <a className="secondary-button" href="#services">
                View services
              </a>
            </div>

            <div className="trust-row" aria-label="Magic Hand customer rating">
              <span className="stars" aria-hidden="true">
                <Star size={17} fill="currentColor" />
                <Star size={17} fill="currentColor" />
                <Star size={17} fill="currentColor" />
                <Star size={17} fill="currentColor" />
                <Star size={17} fill="currentColor" />
              </span>
              <span>4.9 average rating from recurring clients</span>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Magic Hand team preparing a modern office lobby"
          >
            <div className="hero-photo" />
            <div className="team-label">
              <Users size={20} aria-hidden="true" />
              Magic Hand team on site
            </div>
            <div className="schedule-panel">
              <div>
                <span className="panel-icon">
                  <CalendarCheck size={22} aria-hidden="true" />
                </span>
              </div>
              <div>
                <strong>Today&apos;s route</strong>
                <p>7 crews active across homes, offices, and shared spaces.</p>
              </div>
            </div>
            <div className="quality-badge">
              <ShieldCheck size={22} aria-hidden="true" />
              Insured crews
            </div>
          </div>
        </div>
      </section>

      <section className="metrics-strip" aria-label="Company highlights">
        <div>
          <strong>12k+</strong>
          <span>Spaces cleaned</span>
        </div>
        <div>
          <strong>24 hr</strong>
          <span>Quote response</span>
        </div>
        <div>
          <strong>98%</strong>
          <span>Client retention</span>
        </div>
        <div>
          <strong>35</strong>
          <span>Trained specialists</span>
        </div>
      </section>

      <section className="section service-section" id="services">
        <div className="section-heading">
          <p className="eyebrow">What we clean</p>
          <h2>
            Designed for high-traffic spaces and carefully lived-in homes.
          </h2>
        </div>

        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article className="service-card" key={service.title}>
                <span className="service-icon">
                  <Icon size={25} aria-hidden="true" />
                </span>
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="standards-section" id="standards">
        <div
          className="standards-image"
          aria-label="Clean modern company building lobby"
        />
        <div className="standards-copy">
          <p className="eyebrow">Magic Hand standard</p>
          <h2>Professional crews, modern checklists, and visible results.</h2>
          <p>
            Every visit follows a clear operating checklist, room notes, product
            preferences, and a final inspection so your space feels consistent
            after every clean.
          </p>

          <div className="proof-grid">
            {proof.map((item) => (
              <span key={item}>
                <Check size={18} aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="section-heading compact">
          <p className="eyebrow">Simple booking</p>
          <h2>From walkthrough to sparkling handoff.</h2>
        </div>

        <div className="process-grid">
          {steps.map((step, index) => (
            <article className="process-card" key={step}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {index === 0 && <ClipboardCheck size={28} aria-hidden="true" />}
              {index === 1 && <Users size={28} aria-hidden="true" />}
              {index === 2 && <Waves size={28} aria-hidden="true" />}
              <h3>{step}</h3>
              <p>
                {index === 0 &&
                  'We review your space, priorities, timing, and any product preferences before pricing.'}
                {index === 1 &&
                  'A trained crew arrives with supplies, equipment, and a visit plan built around your space.'}
                {index === 2 &&
                  'Supervisors inspect high-touch zones, surfaces, floors, and presentation details.'}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="eyebrow">Ready when you are</p>
          <h2>Bring Magic Hand to your next cleaning day.</h2>
          <p>
            Tell us about your home, office, or building and we&apos;ll match
            the right crew, schedule, and service level.
          </p>
        </div>

        <div className="contact-card">
          <a href="tel:+15550147622">
            <Phone size={20} aria-hidden="true" />
            +1 (555) 014-7622
          </a>
          <a href="mailto:hello@magichand.cleaning">
            <Mail size={20} aria-hidden="true" />
            hello@magichand.cleaning
          </a>
          <span>
            <MapPin size={20} aria-hidden="true" />
            Residential and commercial routes
          </span>
          <span>
            <Clock3 size={20} aria-hidden="true" />
            Mon-Sat, 7:00 AM-7:00 PM
          </span>
        </div>
      </section>
    </main>
  );
}
