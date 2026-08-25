import { Check, Clock3, Mail, Phone } from 'lucide-react';
import { usePageMeta } from '@/hooks/use-page-meta';
import {
  BUSINESS_NAME,
  EMAIL,
  EMAIL_HREF,
  IMAGES,
  PHONE_DISPLAY,
  PHONE_HREF,
} from '@/lib/business';
import { BookingForm } from '@/components/booking-form';
import { PageHero } from '@/components/page-hero';

const BOOKING_POINTS = [
  'We confirm every request personally by phone or email.',
  'Residential and commercial cleaning across Acadiana.',
  'Recurring schedules available for ongoing care.',
];

export default function BookingPage() {
  usePageMeta(
    `Book Your Cleaning | ${BUSINESS_NAME}`,
    `Book residential or commercial cleaning with ${BUSINESS_NAME}. Fast, simple requests in Lafayette and surrounding Louisiana communities.`,
  );

  return (
    <main>
      <PageHero
        eyebrow="Book now"
        title="Book your cleaning"
        lede="Tell us a little about your home or business and we will be in touch to confirm details and availability. Prefer to talk? Reach us directly below."
        image={IMAGES.commercial}
      >
        <div className="hero-contact-pills">
          <a href={PHONE_HREF} className="contact-pill" data-testid="link-booking-phone">
            <Phone size={16} /> Call or text {PHONE_DISPLAY}
          </a>
          <a href={EMAIL_HREF} className="contact-pill" data-testid="link-booking-email">
            <Mail size={16} /> {EMAIL}
          </a>
        </div>
      </PageHero>

      <section className="section booking-body">
        <div className="page-width booking-grid">
          <aside className="booking-aside">
            <h2>What happens next</h2>
            <ul className="booking-points">
              {BOOKING_POINTS.map((point) => (
                <li key={point}><Check size={15} /> {point}</li>
              ))}
            </ul>
            <ul className="area-chips" aria-label="Cleaning types available">
              <li><Check size={13} /> Residential</li>
              <li><Check size={13} /> Commercial</li>
              <li><Check size={13} /> One-time or recurring</li>
            </ul>
            <div className="aside-rule" />
            <div className="aside-note">
              <Clock3 size={16} />
              <span>
                Requests are reviewed during business hours. This form is not an automatic
                appointment confirmation.
              </span>
            </div>
          </aside>
          <div className="booking-form-wrap">
            <BookingForm />
          </div>
        </div>
      </section>
    </main>
  );
}
