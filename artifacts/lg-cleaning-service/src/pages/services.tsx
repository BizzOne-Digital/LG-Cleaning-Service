import { Link } from 'wouter';
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Check,
  Home,
  Repeat,
  Sparkles,
  Store,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import { usePageMeta } from '@/hooks/use-page-meta';
import {
  BUSINESS_NAME,
  COMMERCIAL_SERVICES,
  PAGE_IMAGES,
  RESIDENTIAL_SERVICES,
  type ServiceOffering,
} from '@/lib/business';
import { CtaBand } from '@/components/cta-band';
import { FaqSection } from '@/components/faq-section';
import { HowItWorks } from '@/components/how-it-works';
import { PageHero } from '@/components/page-hero';

const SERVICE_ICONS: Record<string, LucideIcon> = {
  'home-cleaning': Home,
  'deep-cleaning': Sparkles,
  'recurring-cleaning': Repeat,
  'move-in-move-out': Truck,
  'office-cleaning': Building2,
  'business-cleaning': Store,
  'commercial-maintenance': CalendarClock,
};

function ServiceCard({ service }: { service: ServiceOffering }) {
  const Icon = SERVICE_ICONS[service.slug] ?? Sparkles;
  return (
    <article className="service-card" data-testid={`card-service-${service.slug}`}>
      <span className="overview-icon"><Icon size={21} strokeWidth={1.7} /></span>
      <h3>{service.name}</h3>
      <p className="service-tagline">{service.tagline}</p>
      <p className="service-desc">{service.description}</p>
      <ul>
        {service.includes.map((item) => (
          <li key={item}><Check size={13} /> {item}</li>
        ))}
      </ul>
      <Link href="/booking" className="text-link" data-testid={`link-book-${service.slug}`}>
        Book this service <ArrowRight size={15} />
      </Link>
    </article>
  );
}

export default function ServicesPage() {
  usePageMeta(
    `Cleaning Services | Residential & Commercial — ${BUSINESS_NAME}`,
    'Explore residential cleaning (home, deep, recurring, move-in/move-out) and commercial cleaning (offices, businesses, maintenance) across Lafayette and Acadiana.',
  );

  return (
    <main>
      <PageHero
        eyebrow="Our services"
        title={<>Professional cleaning,<br />residential &amp; commercial</>}
        lede="Every space is different, so every visit is built around what your home or business needs most. Choose a service below — or tell us your priorities when you book."
        image={PAGE_IMAGES.servicesHero}
      />

      <section className="section" id="residential">
        <div className="page-width">
          <div className="split-heading">
            <div>
              <p className="eyebrow"><Home size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />Residential</p>
              <h2>For your home</h2>
            </div>
            <p>Consistent, detailed cleaning that makes coming home the best part of the day.</p>
          </div>
          <div className="cards-grid">
            {RESIDENTIAL_SERVICES.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <section className="section section-tinted" id="commercial">
        <div className="page-width">
          <div className="split-heading">
            <div>
              <p className="eyebrow"><Building2 size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />Commercial</p>
              <h2>For your business</h2>
            </div>
            <p>A cleaner workplace supports your team and impresses every visitor.</p>
          </div>
          <div className="cards-grid">
            {COMMERCIAL_SERVICES.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="page-width">
          <div className="split-heading">
            <div>
              <p className="eyebrow">Our standard</p>
              <h2>Included in every visit</h2>
            </div>
            <p>Whichever service you choose, these fundamentals are always part of the clean.</p>
          </div>
          <ul className="checklist-cols">
            {[
              'Dusting throughout',
              'Floors vacuumed & mopped',
              'Kitchens cleaned',
              'Bathrooms refreshed',
              'High-touch spots wiped',
              'Trash & recycling out',
              'Rooms straightened',
              'Final quality walkthrough',
            ].map((item) => (
              <li key={item}><Check size={15} /> {item}</li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection />

      <HowItWorks tinted />

      <CtaBand
        eyebrow="Get started"
        title="Ready for a cleaner space?"
        copy="Book online in minutes or call to talk through what your space needs."
      />
    </main>
  );
}
