import type { Locale } from './locales';
import { defaultLocale } from './locales';
import { prisma } from './db';

export type SiteSettings = {
  businessName: string;
  tagline: string;
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string;
  whatsappText: string;
  email: string;
  hours: string;
  serviceArea: string;
};

export const defaultSettings: SiteSettings = {
  businessName: 'Magic Hand',
  tagline: 'Cleaning services',
  phone: '+15550147622',
  phoneDisplay: '+1 (555) 014-7622',
  whatsappNumber: '15550147622',
  whatsappText: 'Hello Magic Hand, I would like a cleaning quote.',
  email: 'hello@magichand.cleaning',
  hours: 'Mon-Sat, 7:00 AM-7:00 PM',
  serviceArea: 'Residential and commercial routes',
};

export type ContentDefinition = {
  key: string;
  kind: 'text' | 'longtext' | 'link' | 'image' | 'rating';
  label: string;
  section: string;
  value: string;
  hint?: string;
};

/** Compact helper so the definition list below stays readable. */
function define(
  section: string,
  key: string,
  kind: ContentDefinition['kind'],
  label: string,
  value: string,
  hint?: string,
): ContentDefinition {
  return { key, kind, label, section, value, hint };
}

/**
 * Every editable piece of copy on the public site. The admin UI renders a
 * form from this list; DB rows override the default values. Add an entry
 * here and it becomes editable in /admin/content.
 */
export const contentDefinitions: ContentDefinition[] = [
  // --- Header ---------------------------------------------------------------
  define(
    'Header',
    'header.navServices',
    'text',
    'Nav link 1 — Services',
    'Services',
  ),
  define(
    'Header',
    'header.navClients',
    'text',
    'Nav link 2 — Clients',
    'Clients',
  ),
  define(
    'Header',
    'header.navReviews',
    'text',
    'Nav link 3 — Reviews',
    'Reviews',
  ),
  define(
    'Header',
    'header.navStandards',
    'text',
    'Nav link 4 — Standards',
    'Standards',
  ),
  define(
    'Header',
    'header.navContact',
    'text',
    'Nav link 5 — Contact',
    'Contact',
  ),
  define(
    'Header',
    'header.whatsappCta',
    'text',
    'WhatsApp button label',
    'WhatsApp us',
  ),
  define('Header', 'header.callCta', 'text', 'Call button label', 'Call us'),

  // --- Footer ---------------------------------------------------------------
  define('Footer', 'footer.terms', 'text', 'Terms link label', 'Terms'),
  define('Footer', 'footer.privacy', 'text', 'Privacy link label', 'Privacy'),
  define(
    'Footer',
    'footer.rights',
    'text',
    'Copyright suffix',
    'All rights reserved.',
  ),
  define(
    'Legal pages',
    'legal.backHome',
    'text',
    'Back home link',
    'Back to home',
  ),

  // --- Hero -------------------------------------------------------------
  define(
    'Hero',
    'hero.badge',
    'text',
    'Top badge',
    'Premium cleaning for homes, offices, and buildings',
  ),
  define(
    'Hero',
    'hero.heading',
    'text',
    'Main heading',
    'Fresh spaces, handled with a Magic Hand.',
  ),
  define(
    'Hero',
    'hero.subheading',
    'longtext',
    'Subheading',
    'A modern cleaning company with trained crews, transparent service plans, and spotless routines for the places people depend on every day.',
  ),
  define(
    'Hero',
    'hero.primaryCtaLabel',
    'text',
    'Primary button label',
    'Get a free estimate',
  ),
  define(
    'Hero',
    'hero.primaryCtaHref',
    'link',
    'Primary button link',
    '#contact',
  ),
  define(
    'Hero',
    'hero.secondaryCtaLabel',
    'text',
    'Secondary button label',
    'View services',
  ),
  define(
    'Hero',
    'hero.secondaryCtaHref',
    'link',
    'Secondary button link',
    '#services',
  ),
  define(
    'Hero',
    'hero.ratingValue',
    'rating',
    'Rating number',
    'auto',
    'With Auto on, the number is the live average of published reviews. Turn Auto off to type it manually.',
  ),
  define(
    'Hero',
    'hero.ratingCaption',
    'text',
    'Rating caption',
    'average rating from recurring clients',
    'Text shown after the rating number.',
  ),
  define(
    'Hero',
    'hero.cardTeam',
    'text',
    'Floating card — team badge',
    'Magic Hand team on site',
  ),
  define(
    'Hero',
    'hero.cardInsured',
    'text',
    'Floating card — insured badge',
    'Insured crews',
  ),
  define(
    'Hero',
    'hero.cardRouteTitle',
    'text',
    'Floating card — route title',
    "Today's route",
  ),
  define(
    'Hero',
    'hero.cardRouteText',
    'longtext',
    'Floating card — route text',
    '7 crews active across homes, offices, and shared spaces.',
  ),
  define(
    'Hero',
    'hero.backgroundImage',
    'image',
    'Section background image',
    'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1800&q=84',
  ),
  define(
    'Hero',
    'hero.photoImage',
    'image',
    'Main photo',
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1100&q=86',
  ),

  // --- Metrics ----------------------------------------------------------
  define('Metrics', 'metrics.value1', 'text', 'Metric 1 — value', '12k+'),
  define(
    'Metrics',
    'metrics.label1',
    'text',
    'Metric 1 — label',
    'Spaces cleaned',
  ),
  define('Metrics', 'metrics.value2', 'text', 'Metric 2 — value', '24 hr'),
  define(
    'Metrics',
    'metrics.label2',
    'text',
    'Metric 2 — label',
    'Quote response',
  ),
  define('Metrics', 'metrics.value3', 'text', 'Metric 3 — value', '98%'),
  define(
    'Metrics',
    'metrics.label3',
    'text',
    'Metric 3 — label',
    'Client retention',
  ),
  define('Metrics', 'metrics.value4', 'text', 'Metric 4 — value', '35'),
  define(
    'Metrics',
    'metrics.label4',
    'text',
    'Metric 4 — label',
    'Trained specialists',
  ),

  // --- Services ---------------------------------------------------------
  define(
    'Services',
    'services.badge',
    'text',
    'Section badge',
    'What we clean',
  ),
  define(
    'Services',
    'services.heading',
    'text',
    'Section heading',
    'Designed for high-traffic spaces and carefully lived-in homes.',
  ),
  define(
    'Services',
    'services.card1Title',
    'text',
    'Card 1 — title',
    'Residential Reset',
  ),
  define(
    'Services',
    'services.card1Text',
    'longtext',
    'Card 1 — text',
    'Detailed room-by-room cleaning, linen refresh, kitchens, baths, glass, and finishing touches.',
  ),
  define(
    'Services',
    'services.card2Title',
    'text',
    'Card 2 — title',
    'Office Care',
  ),
  define(
    'Services',
    'services.card2Text',
    'longtext',
    'Card 2 — text',
    'Daily or weekly cleaning for desks, meeting rooms, lobbies, floors, restrooms, and break areas.',
  ),
  define(
    'Services',
    'services.card3Title',
    'text',
    'Card 3 — title',
    'Deep Sanitizing',
  ),
  define(
    'Services',
    'services.card3Text',
    'longtext',
    'Card 3 — text',
    'High-touch disinfection, appliance detailing, grout work, post-renovation dust, and move-in cleans.',
  ),
  define(
    'Services',
    'services.card4Title',
    'text',
    'Card 4 — title',
    'Eco Programs',
  ),
  define(
    'Services',
    'services.card4Text',
    'longtext',
    'Card 4 — text',
    'Low-scent products, water-wise methods, HEPA vacuums, and safer routines for busy families and teams.',
  ),

  // --- Standards --------------------------------------------------------
  define(
    'Standards',
    'standards.badge',
    'text',
    'Section badge',
    'Magic Hand standard',
  ),
  define(
    'Standards',
    'standards.heading',
    'text',
    'Section heading',
    'Professional crews, modern checklists, and visible results.',
  ),
  define(
    'Standards',
    'standards.text',
    'longtext',
    'Section paragraph',
    'Every visit follows a clear operating checklist, room notes, product preferences, and a final inspection so your space feels consistent after every clean.',
  ),
  define(
    'Standards',
    'standards.point1',
    'text',
    'Checklist item 1',
    'Bonded and insured teams',
  ),
  define(
    'Standards',
    'standards.point2',
    'text',
    'Checklist item 2',
    'Same-week availability',
  ),
  define(
    'Standards',
    'standards.point3',
    'text',
    'Checklist item 3',
    'Supplies and equipment included',
  ),
  define(
    'Standards',
    'standards.point4',
    'text',
    'Checklist item 4',
    'Residential and commercial plans',
  ),
  define(
    'Standards',
    'standards.image',
    'image',
    'Section photo',
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=84',
  ),

  // --- Partners ---------------------------------------------------------
  define(
    'Partners',
    'partners.badge',
    'text',
    'Section badge',
    'Customers and partnerships',
  ),
  define(
    'Partners',
    'partners.heading',
    'text',
    'Section heading',
    'Trusted by property teams, offices, clinics, and busy homes.',
  ),
  define(
    'Partners',
    'partners.introTitle',
    'text',
    'Panel title',
    'Built for recurring partnerships.',
  ),
  define(
    'Partners',
    'partners.introText',
    'longtext',
    'Panel text',
    'Magic Hand supports residential clients and commercial operators with repeatable cleaning plans, site notes, and flexible scheduling.',
  ),
  define('Partners', 'partners.name1', 'text', 'Partner 1', 'Oakline Offices'),
  define(
    'Partners',
    'partners.name2',
    'text',
    'Partner 2',
    'Blue Harbor Residences',
  ),
  define('Partners', 'partners.name3', 'text', 'Partner 3', 'Northstar Clinic'),
  define(
    'Partners',
    'partners.name4',
    'text',
    'Partner 4',
    'GreenPoint Retail',
  ),
  define('Partners', 'partners.name5', 'text', 'Partner 5', 'Meridian Tower'),
  define('Partners', 'partners.name6', 'text', 'Partner 6', 'CityStay Suites'),

  // --- Testimonials -----------------------------------------------------
  define(
    'Testimonials',
    'reviews.badge',
    'text',
    'Section badge',
    'Client feedback',
  ),
  define(
    'Testimonials',
    'reviews.heading',
    'text',
    'Section heading',
    'Clean spaces, clear communication, and teams people trust.',
  ),

  // --- Process ----------------------------------------------------------
  define('Process', 'process.badge', 'text', 'Section badge', 'Simple booking'),
  define(
    'Process',
    'process.heading',
    'text',
    'Section heading',
    'From walkthrough to sparkling handoff.',
  ),
  define(
    'Process',
    'process.step1Title',
    'text',
    'Step 1 — title',
    'Walkthrough and quote',
  ),
  define(
    'Process',
    'process.step1Text',
    'longtext',
    'Step 1 — text',
    'We review your space, priorities, timing, and any product preferences before pricing.',
  ),
  define(
    'Process',
    'process.step2Title',
    'text',
    'Step 2 — title',
    'Dedicated Magic Hand crew',
  ),
  define(
    'Process',
    'process.step2Text',
    'longtext',
    'Step 2 — text',
    'A trained crew arrives with supplies, equipment, and a visit plan built around your space.',
  ),
  define(
    'Process',
    'process.step3Title',
    'text',
    'Step 3 — title',
    'Quality check before we leave',
  ),
  define(
    'Process',
    'process.step3Text',
    'longtext',
    'Step 3 — text',
    'Supervisors inspect high-touch zones, surfaces, floors, and presentation details.',
  ),

  // --- Contact ----------------------------------------------------------
  define(
    'Contact',
    'contact.badge',
    'text',
    'Section badge',
    'Ready when you are',
  ),
  define(
    'Contact',
    'contact.heading',
    'text',
    'Heading',
    'Request a quote without the back-and-forth.',
  ),
  define(
    'Contact',
    'contact.subheading',
    'longtext',
    'Subheading',
    "Share the basics once and we'll reply with the right crew, service level, and available visit times. Prefer to talk? Reach us directly:",
  ),
  define(
    'Contact',
    'contact.whatsappValue',
    'text',
    'WhatsApp card caption',
    'Chat now — fastest response',
  ),
  define(
    'Contact',
    'contact.whatsappLabel',
    'text',
    'WhatsApp card label',
    'WhatsApp',
  ),
  define('Contact', 'contact.callLabel', 'text', 'Call card label', 'Call'),
  define('Contact', 'contact.emailLabel', 'text', 'Email card label', 'Email'),
  define(
    'Contact',
    'contact.backgroundImage',
    'image',
    'Section background image',
    'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=82',
  ),

  // --- Contact form -------------------------------------------------------
  define(
    'Contact form',
    'contactForm.title',
    'text',
    'Form title',
    'Send an inquiry',
  ),
  define(
    'Contact form',
    'contactForm.subtitle',
    'text',
    'Form subtitle',
    'We will reply with availability and a clear estimate.',
  ),
  define(
    'Contact form',
    'contactForm.nameLabel',
    'text',
    'Name — label',
    'Full name',
  ),
  define(
    'Contact form',
    'contactForm.namePlaceholder',
    'text',
    'Name — placeholder',
    'Your name',
  ),
  define(
    'Contact form',
    'contactForm.phoneLabel',
    'text',
    'Phone — label',
    'Phone',
  ),
  define(
    'Contact form',
    'contactForm.phonePlaceholder',
    'text',
    'Phone — placeholder',
    'Your phone',
  ),
  define(
    'Contact form',
    'contactForm.emailLabel',
    'text',
    'Email — label',
    'Email',
  ),
  define(
    'Contact form',
    'contactForm.emailPlaceholder',
    'text',
    'Email — placeholder',
    'you@email.com',
  ),
  define(
    'Contact form',
    'contactForm.serviceLabel',
    'text',
    'Service — label',
    'Service needed',
  ),
  define(
    'Contact form',
    'contactForm.serviceOptions',
    'longtext',
    'Service — dropdown options',
    'Residential Reset\nOffice Care\nDeep Sanitizing\nEco Programs\nCommercial partnership',
    'One option per line. The first line is preselected.',
  ),
  define(
    'Contact form',
    'contactForm.detailsLabel',
    'text',
    'Details — label',
    'Cleaning details',
  ),
  define(
    'Contact form',
    'contactForm.detailsPlaceholder',
    'longtext',
    'Details — placeholder',
    'Tell us the property type, location, rooms, preferred day, and anything important.',
  ),
  define(
    'Contact form',
    'contactForm.whatsappButton',
    'text',
    'WhatsApp button label',
    'Send via WhatsApp',
  ),
  define(
    'Contact form',
    'contactForm.emailButton',
    'text',
    'Email button label',
    'Email instead',
  ),
  define(
    'Contact form',
    'contactForm.successMessage',
    'text',
    'Success message',
    'WhatsApp opened with your inquiry details ready to send.',
  ),
  define(
    'Contact form',
    'contactForm.msgIntro',
    'text',
    'Message — first line',
    'Hello {business}, I would like a cleaning quote.',
    'First line of the WhatsApp / email message. {business} becomes the business name.',
  ),
  define(
    'Contact form',
    'contactForm.emailSubject',
    'text',
    'Message — email subject',
    '{business} cleaning inquiry',
    '{business} becomes the business name.',
  ),
  define(
    'Contact form',
    'contactForm.msgName',
    'text',
    'Message — name prefix',
    'Name',
  ),
  define(
    'Contact form',
    'contactForm.msgPhone',
    'text',
    'Message — phone prefix',
    'Phone',
  ),
  define(
    'Contact form',
    'contactForm.msgEmail',
    'text',
    'Message — email prefix',
    'Email',
  ),
  define(
    'Contact form',
    'contactForm.msgService',
    'text',
    'Message — service prefix',
    'Service',
  ),
  define(
    'Contact form',
    'contactForm.msgDetails',
    'text',
    'Message — details prefix',
    'Details',
  ),
  define(
    'Contact form',
    'contactForm.msgEmpty',
    'text',
    'Message — empty field text',
    'Not provided',
    'Used when the customer leaves a field blank.',
  ),

  // --- Review form --------------------------------------------------------
  define(
    'Review form',
    'reviewForm.heading',
    'text',
    'Page heading',
    'How did we do?',
  ),
  define(
    'Review form',
    'reviewForm.subheading',
    'longtext',
    'Page subheading',
    'Thanks for choosing {business}. Your feedback takes a minute and helps us a lot.',
    '{business} becomes the business name.',
  ),
  define(
    'Review form',
    'reviewForm.ratingLabel',
    'text',
    'Rating — label',
    'Your rating',
  ),
  define(
    'Review form',
    'reviewForm.nameLabel',
    'text',
    'Name — label',
    'Your name',
  ),
  define(
    'Review form',
    'reviewForm.roleLabel',
    'text',
    'Context — label',
    'Company or context (optional)',
  ),
  define(
    'Review form',
    'reviewForm.rolePlaceholder',
    'text',
    'Context — placeholder',
    'e.g. Office manager, Oakline Offices',
  ),
  define(
    'Review form',
    'reviewForm.quoteLabel',
    'text',
    'Review — label',
    'Your review',
  ),
  define(
    'Review form',
    'reviewForm.quotePlaceholder',
    'text',
    'Review — placeholder',
    'What was the service like?',
  ),
  define(
    'Review form',
    'reviewForm.submitButton',
    'text',
    'Submit button label',
    'Submit review',
  ),
  define(
    'Review form',
    'reviewForm.ratingHint',
    'text',
    'Rating required hint',
    'Pick a star rating to enable submit',
  ),
  define(
    'Review form',
    'reviewForm.successMessage',
    'longtext',
    'Success message',
    'Thank you! Your review was submitted and will appear once approved.',
  ),
  define(
    'Review form',
    'reviewForm.invalidHeading',
    'text',
    'Used link — heading',
    'This link is no longer active',
  ),
  define(
    'Review form',
    'reviewForm.invalidText',
    'longtext',
    'Used link — text',
    "It may have already been used. If you'd still like to share feedback, message us on WhatsApp — we'd love to hear from you.",
  ),

  // --- Terms page ---------------------------------------------------------
  define('Terms page', 'terms.badge', 'text', 'Top badge', 'Legal'),
  define('Terms page', 'terms.title', 'text', 'Page title', 'Terms of Service'),
  define(
    'Terms page',
    'terms.body',
    'longtext',
    'Page body',
    `These terms explain the basic conditions for requesting, scheduling, and receiving cleaning services from Magic Hand. They are a practical website template and should be reviewed by local counsel before use in a real business.

## Service Requests
Submitting a form, email, phone call, or WhatsApp message is a request for information and does not guarantee availability, pricing, or a confirmed appointment. A booking is confirmed only after Magic Hand accepts the scope, date, and price.

## Access and Site Conditions
Customers are responsible for providing safe access, accurate property details, parking or entry instructions, and notice of fragile items, restricted areas, pets, hazards, or special product requirements.

## Pricing and Changes
Estimates may change if the property size, condition, requested tasks, or required labor differs from the information provided. Any material scope changes should be approved before additional work begins.

## Cancellations
Cancellation, rescheduling, and lockout fees may apply when a confirmed appointment is changed with short notice or when the team cannot access the property at the scheduled time.

## Limitations
Magic Hand may decline unsafe work, biohazards, pest infestations, heavy lifting, exterior height work, or tasks outside the agreed cleaning scope. Service results may vary based on age, wear, staining, damage, or maintenance history of surfaces.

## Contact
Questions about these terms can be sent to hello@magichand.cleaning or by WhatsApp using the contact options on the website.`,
    'Start a line with ## for a section heading, or - for a bullet point. Blank lines separate paragraphs.',
  ),

  // --- Privacy page -------------------------------------------------------
  define('Privacy page', 'privacy.badge', 'text', 'Top badge', 'Legal'),
  define(
    'Privacy page',
    'privacy.title',
    'text',
    'Page title',
    'Privacy Policy',
  ),
  define(
    'Privacy page',
    'privacy.body',
    'longtext',
    'Page body',
    `This policy explains how Magic Hand may collect and use information submitted through the website, email, phone, or WhatsApp. It is a practical website template and should be reviewed by local counsel before use in a real business.

## Information We Collect
We may collect contact details, property details, requested service type, preferred schedule, messages, and communication history needed to respond to inquiries or provide cleaning services.

## How We Use Information
- Respond to quote requests and customer questions.
- Schedule walkthroughs, visits, and recurring service plans.
- Prepare estimates, invoices, service notes, and follow-up messages.
- Improve service quality, communication, and customer support.

## WhatsApp and Email
If you contact Magic Hand by WhatsApp or email, your message is handled by those third-party communication providers according to their own privacy practices. Do not send sensitive information through these channels unless necessary.

## Sharing
We do not sell customer information. Information may be shared with staff, contractors, scheduling tools, payment providers, or service providers only as needed to operate the business or comply with law.

## Retention and Choices
We keep inquiry and service information only as long as reasonably needed for business, accounting, legal, and customer-service purposes. You may request updates or deletion by contacting Magic Hand.

## Contact
Privacy questions can be sent to hello@magichand.cleaning or through the WhatsApp contact option on the website.`,
    'Start a line with ## for a section heading, or - for a bullet point. Blank lines separate paragraphs.',
  ),
];

/** Subset of a content map whose keys start with `prefix` (kept as-is). */
export function pickContent(content: ContentMap, prefix: string): ContentMap {
  return Object.fromEntries(
    Object.entries(content).filter(([key]) => key.startsWith(prefix)),
  );
}

export type ContentMap = Record<string, string>;

const defaultContent: ContentMap = Object.fromEntries(
  contentDefinitions.map((definition) => [definition.key, definition.value]),
);

/**
 * Dutch fallback copy. The English `contentDefinitions[].value` stays the base
 * for every locale, so any key omitted here (images, links, numbers, brand and
 * partner names, etc.) falls back to English automatically. DB rows saved in
 * the admin still override these per locale.
 */
const dutchContent: ContentMap = {
  // Header
  'header.navServices': 'Diensten',
  'header.navClients': 'Klanten',
  'header.navReviews': 'Beoordelingen',
  'header.navStandards': 'Standaarden',
  'header.navContact': 'Contact',
  'header.whatsappCta': 'WhatsApp ons',
  'header.callCta': 'Bel ons',

  // Footer
  'footer.terms': 'Voorwaarden',
  'footer.privacy': 'Privacy',
  'footer.rights': 'Alle rechten voorbehouden.',
  'legal.backHome': 'Terug naar home',

  // Hero
  'hero.badge': 'Premium schoonmaak voor woningen, kantoren en gebouwen',
  'hero.heading': 'Frisse ruimtes, verzorgd met een Magic Hand.',
  'hero.subheading':
    'Een modern schoonmaakbedrijf met getrainde teams, transparante serviceplannen en vlekkeloze routines voor de plekken waar mensen elke dag op vertrouwen.',
  'hero.primaryCtaLabel': 'Vraag een gratis offerte aan',
  'hero.secondaryCtaLabel': 'Bekijk diensten',
  'hero.ratingCaption': 'gemiddelde beoordeling van vaste klanten',
  'hero.cardTeam': 'Magic Hand-team op locatie',
  'hero.cardInsured': 'Verzekerde teams',
  'hero.cardRouteTitle': 'Route van vandaag',
  'hero.cardRouteText':
    '7 teams actief in woningen, kantoren en gedeelde ruimtes.',

  // Metrics
  'metrics.label1': 'Ruimtes schoongemaakt',
  'metrics.value2': '24 u',
  'metrics.label2': 'Reactie op offerte',
  'metrics.label3': 'Klantbehoud',
  'metrics.label4': 'Getrainde specialisten',

  // Services
  'services.badge': 'Wat we schoonmaken',
  'services.heading':
    'Ontworpen voor drukke ruimtes en zorgvuldig bewoonde huizen.',
  'services.card1Title': 'Woning-reset',
  'services.card1Text':
    'Gedetailleerde schoonmaak kamer voor kamer, verschoning van linnengoed, keukens, badkamers, glas en de finishing touch.',
  'services.card2Title': 'Kantoorzorg',
  'services.card2Text':
    'Dagelijkse of wekelijkse schoonmaak van bureaus, vergaderruimtes, lobby’s, vloeren, toiletten en pauzeruimtes.',
  'services.card3Title': 'Diepe desinfectie',
  'services.card3Text':
    'Desinfectie van veelgebruikte oppervlakken, detaillering van apparaten, voegwerk, stof na renovatie en opleverschoonmaak.',
  'services.card4Title': 'Eco-programma’s',
  'services.card4Text':
    'Geurarme producten, waterbesparende methodes, HEPA-stofzuigers en veiligere routines voor drukke gezinnen en teams.',

  // Standards
  'standards.badge': 'Magic Hand-standaard',
  'standards.heading':
    'Professionele teams, moderne checklists en zichtbare resultaten.',
  'standards.text':
    'Elk bezoek volgt een duidelijke checklist, kamernotities, productvoorkeuren en een eindinspectie, zodat uw ruimte na elke schoonmaakbeurt consistent aanvoelt.',
  'standards.point1': 'Verzekerde en gewaarborgde teams',
  'standards.point2': 'Beschikbaar binnen dezelfde week',
  'standards.point3': 'Materialen en apparatuur inbegrepen',
  'standards.point4': 'Plannen voor woningen en bedrijven',

  // Partners
  'partners.badge': 'Klanten en samenwerkingen',
  'partners.heading':
    'Vertrouwd door vastgoedteams, kantoren, klinieken en drukke huishoudens.',
  'partners.introTitle': 'Gebouwd voor terugkerende samenwerkingen.',
  'partners.introText':
    'Magic Hand ondersteunt particuliere klanten en zakelijke opdrachtgevers met herhaalbare schoonmaakplannen, locatienotities en flexibele planning.',

  // Testimonials
  'reviews.badge': 'Klantfeedback',
  'reviews.heading':
    'Schone ruimtes, heldere communicatie en teams die mensen vertrouwen.',

  // Process
  'process.badge': 'Eenvoudig boeken',
  'process.heading': 'Van rondgang tot stralende oplevering.',
  'process.step1Title': 'Rondgang en offerte',
  'process.step1Text':
    'We bekijken uw ruimte, prioriteiten, timing en eventuele productvoorkeuren voordat we prijzen.',
  'process.step2Title': 'Toegewijd Magic Hand-team',
  'process.step2Text':
    'Een getraind team arriveert met materialen, apparatuur en een bezoekplan afgestemd op uw ruimte.',
  'process.step3Title': 'Kwaliteitscontrole voordat we vertrekken',
  'process.step3Text':
    'Supervisors inspecteren veelgebruikte zones, oppervlakken, vloeren en presentatiedetails.',

  // Contact
  'contact.badge': 'Klaar wanneer u dat bent',
  'contact.heading': 'Vraag een offerte aan zonder heen-en-weer gedoe.',
  'contact.subheading':
    'Deel eenmalig de basisgegevens en wij reageren met het juiste team, serviceniveau en beschikbare bezoektijden. Liever bellen? Bereik ons direct:',
  'contact.whatsappValue': 'Chat nu — snelste reactie',
  'contact.callLabel': 'Bellen',
  'contact.emailLabel': 'E-mail',

  // Contact form
  'contactForm.title': 'Stuur een aanvraag',
  'contactForm.subtitle':
    'We reageren met beschikbaarheid en een duidelijke offerte.',
  'contactForm.nameLabel': 'Volledige naam',
  'contactForm.namePlaceholder': 'Uw naam',
  'contactForm.phoneLabel': 'Telefoon',
  'contactForm.phonePlaceholder': 'Uw telefoonnummer',
  'contactForm.emailLabel': 'E-mail',
  'contactForm.serviceLabel': 'Gewenste dienst',
  'contactForm.serviceOptions':
    'Woning-reset\nKantoorzorg\nDiepe desinfectie\nEco-programma’s\nZakelijke samenwerking',
  'contactForm.detailsLabel': 'Schoonmaakdetails',
  'contactForm.detailsPlaceholder':
    'Vertel ons het type pand, locatie, kamers, gewenste dag en al het belangrijke.',
  'contactForm.whatsappButton': 'Verstuur via WhatsApp',
  'contactForm.emailButton': 'Liever e-mailen',
  'contactForm.successMessage':
    'WhatsApp geopend met uw aanvraaggegevens klaar om te versturen.',
  'contactForm.msgIntro':
    'Hallo {business}, ik wil graag een schoonmaakofferte.',
  'contactForm.emailSubject': '{business} schoonmaakaanvraag',
  'contactForm.msgName': 'Naam',
  'contactForm.msgPhone': 'Telefoon',
  'contactForm.msgEmail': 'E-mail',
  'contactForm.msgService': 'Dienst',
  'contactForm.msgDetails': 'Details',
  'contactForm.msgEmpty': 'Niet opgegeven',

  // Review form
  'reviewForm.heading': 'Hoe hebben we het gedaan?',
  'reviewForm.subheading':
    'Bedankt dat u voor {business} koos. Uw feedback kost een minuutje en helpt ons enorm.',
  'reviewForm.ratingLabel': 'Uw beoordeling',
  'reviewForm.nameLabel': 'Uw naam',
  'reviewForm.roleLabel': 'Bedrijf of context (optioneel)',
  'reviewForm.rolePlaceholder': 'bijv. Kantoormanager, Oakline Offices',
  'reviewForm.quoteLabel': 'Uw review',
  'reviewForm.quotePlaceholder': 'Hoe was de service?',
  'reviewForm.submitButton': 'Review versturen',
  'reviewForm.ratingHint': 'Kies een sterbeoordeling om te kunnen versturen',
  'reviewForm.successMessage':
    'Bedankt! Uw review is verstuurd en verschijnt zodra deze is goedgekeurd.',
  'reviewForm.invalidHeading': 'Deze link is niet meer actief',
  'reviewForm.invalidText':
    'Mogelijk is deze al gebruikt. Wilt u toch feedback delen? Stuur ons een bericht op WhatsApp — we horen graag van u.',

  // Terms page
  'terms.badge': 'Juridisch',
  'terms.title': 'Servicevoorwaarden',
  'terms.body': `Deze voorwaarden leggen de basisvoorwaarden uit voor het aanvragen, plannen en ontvangen van schoonmaakdiensten van Magic Hand. Het is een praktische websitesjabloon en moet door een lokale juridische adviseur worden beoordeeld voordat het in een echt bedrijf wordt gebruikt.

## Serviceaanvragen
Het versturen van een formulier, e-mail, telefoongesprek of WhatsApp-bericht is een aanvraag voor informatie en garandeert geen beschikbaarheid, prijs of bevestigde afspraak. Een boeking is pas bevestigd nadat Magic Hand de omvang, datum en prijs heeft geaccepteerd.

## Toegang en locatieomstandigheden
Klanten zijn verantwoordelijk voor het bieden van veilige toegang, juiste pandgegevens, parkeer- of toegangsinstructies en het melden van breekbare items, afgesloten ruimtes, huisdieren, gevaren of speciale producteisen.

## Prijzen en wijzigingen
Offertes kunnen wijzigen als de grootte, staat, gevraagde taken of benodigde arbeid van het pand afwijkt van de verstrekte informatie. Belangrijke wijzigingen in de omvang moeten worden goedgekeurd voordat extra werk begint.

## Annuleringen
Kosten voor annulering, verzetten en buitensluiting kunnen van toepassing zijn wanneer een bevestigde afspraak op korte termijn wordt gewijzigd of wanneer het team het pand op het geplande tijdstip niet kan betreden.

## Beperkingen
Magic Hand kan onveilig werk, biologische gevaren, ongedierteplagen, zwaar tilwerk, werk op hoogte aan de buitenkant of taken buiten de afgesproken schoonmaakomvang weigeren. Serviceresultaten kunnen variëren op basis van ouderdom, slijtage, vlekken, schade of onderhoudsgeschiedenis van oppervlakken.

## Contact
Vragen over deze voorwaarden kunt u sturen naar hello@magichand.cleaning of via WhatsApp met de contactopties op de website.`,

  // Privacy page
  'privacy.badge': 'Juridisch',
  'privacy.title': 'Privacybeleid',
  'privacy.body': `Dit beleid legt uit hoe Magic Hand informatie kan verzamelen en gebruiken die via de website, e-mail, telefoon of WhatsApp wordt verstrekt. Het is een praktische websitesjabloon en moet door een lokale juridische adviseur worden beoordeeld voordat het in een echt bedrijf wordt gebruikt.

## Informatie die we verzamelen
We kunnen contactgegevens, pandgegevens, gevraagd servicetype, gewenste planning, berichten en communicatiegeschiedenis verzamelen die nodig zijn om op aanvragen te reageren of schoonmaakdiensten te leveren.

## Hoe we informatie gebruiken
- Reageren op offerteaanvragen en klantvragen.
- Rondgangen, bezoeken en terugkerende serviceplannen inplannen.
- Offertes, facturen, servicenotities en opvolgberichten opstellen.
- Servicekwaliteit, communicatie en klantenondersteuning verbeteren.

## WhatsApp en e-mail
Als u contact opneemt met Magic Hand via WhatsApp of e-mail, wordt uw bericht verwerkt door die externe communicatieaanbieders volgens hun eigen privacypraktijken. Verstuur geen gevoelige informatie via deze kanalen tenzij nodig.

## Delen
We verkopen geen klantgegevens. Informatie kan worden gedeeld met medewerkers, aannemers, planningstools, betaalproviders of dienstverleners, alleen voor zover nodig om het bedrijf te runnen of om aan de wet te voldoen.

## Bewaring en keuzes
We bewaren aanvraag- en service-informatie alleen zo lang als redelijkerwijs nodig is voor zakelijke, boekhoudkundige, juridische en klantenservicedoeleinden. U kunt wijzigingen of verwijdering aanvragen door contact op te nemen met Magic Hand.

## Contact
Privacyvragen kunt u sturen naar hello@magichand.cleaning of via de WhatsApp-contactoptie op de website.`,
};

/** Hardcoded fallback copy per locale (English base + optional translations). */
const localeDefaults: Record<Locale, ContentMap> = {
  en: defaultContent,
  nl: { ...defaultContent, ...dutchContent },
};

function baseContent(locale: Locale): ContentMap {
  return localeDefaults[locale] ?? defaultContent;
}

export async function getSettings(): Promise<SiteSettings> {
  try {
    const row = await prisma.siteSettings.findUnique({ where: { id: 1 } });
    return row ?? defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export async function getContent(
  locale: Locale = defaultLocale,
): Promise<ContentMap> {
  const base = baseContent(locale);
  try {
    const rows = await prisma.contentEntry.findMany({
      where: { locale },
    });
    const overrides = Object.fromEntries(
      rows.map((row) => [row.key, row.value]),
    );
    // Locale-specific hardcoded defaults act as the base, so untranslated keys
    // fall back to English predictably instead of leaking another language.
    return { ...base, ...overrides };
  } catch {
    return { ...base };
  }
}

/**
 * When any content row under `prefix` (e.g. "terms") was last saved. Used for
 * the auto "Last updated" line on the legal pages; null when nothing has been
 * edited yet (fresh install still showing default copy).
 */
export async function getContentUpdatedAt(
  prefix: string,
  locale: Locale = defaultLocale,
): Promise<Date | null> {
  try {
    const row = await prisma.contentEntry.findFirst({
      where: { locale, key: { startsWith: `${prefix}.` } },
      orderBy: { updatedAt: 'desc' },
      select: { updatedAt: true },
    });
    return row?.updatedAt ?? null;
  } catch {
    return null;
  }
}

export type PublicReview = {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
};

/** Shown until real published reviews exist in the database. */
export const fallbackReviews: PublicReview[] = [
  {
    id: 'fallback-1',
    quote:
      'Magic Hand transformed our lobby program. The team is consistent, careful with finishes, and fast to communicate.',
    name: 'Nadia Romero',
    role: 'Property manager, Meridian Tower',
    rating: 5,
  },
  {
    id: 'fallback-2',
    quote:
      'Our office finally feels ready every Monday morning. The checklists and follow-up notes make the service feel premium.',
    name: 'Omar Ellison',
    role: 'Operations lead, Oakline Offices',
    rating: 5,
  },
  {
    id: 'fallback-3',
    quote:
      'They handled our move-in deep clean beautifully. Clear pricing, kind staff, and the house looked brand new.',
    name: 'Leah Grant',
    role: 'Residential client',
    rating: 4,
  },
];

export async function getPublishedReviews(): Promise<PublicReview[]> {
  try {
    const rows = await prisma.review.findMany({
      where: { status: 'PUBLISHED' },
      orderBy: { createdAt: 'desc' },
      take: 9,
      select: { id: true, name: true, role: true, rating: true, quote: true },
    });
    return rows.length > 0 ? rows : fallbackReviews;
  } catch {
    return fallbackReviews;
  }
}

const fallbackAverage =
  fallbackReviews.reduce((sum, review) => sum + review.rating, 0) /
  fallbackReviews.length;

/**
 * Average rating of published reviews, one decimal. While no real reviews
 * are published (or the DB is offline) it matches the fallback testimonials
 * shown on the site.
 */
export async function getAverageRating(): Promise<string> {
  try {
    const result = await prisma.review.aggregate({
      where: { status: 'PUBLISHED' },
      _avg: { rating: true },
    });
    if (result._avg.rating !== null) {
      return result._avg.rating.toFixed(1);
    }
  } catch {
    // fall through to the fallback average
  }
  return fallbackAverage.toFixed(1);
}

export function buildWhatsAppUrl(settings: SiteSettings, text?: string) {
  const message = encodeURIComponent(text ?? settings.whatsappText);
  return `https://wa.me/${settings.whatsappNumber}?text=${message}`;
}
