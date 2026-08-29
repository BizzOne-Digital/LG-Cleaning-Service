import { Check, Clock3, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { usePageMeta } from '@/hooks/use-page-meta';
import {
  BUSINESS_NAME,
  EMAIL,
  EMAIL_HREF,
  IMAGES,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREAS,
} from '@/lib/business';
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
        lede="Reach out by phone, text, or email and we will be in touch to confirm details and availability."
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
        <div className="page-width">
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            {/* What happens next */}
            <aside className="booking-aside" style={{ position: 'static', marginBottom: '48px' }}>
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
                  Requests are reviewed during business hours. Reach out and we will confirm your appointment personally.
                </span>
              </div>
            </aside>

            {/* Contact details grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', marginBottom: '40px', textAlign: 'center' }}>
              <div className="contact-block" style={{ borderBottom: 'none', margin: 0, padding: 0 }}>
                <p className="eyebrow" style={{ justifyContent: 'center' }}>Call or text</p>
                <a className="contact-big-link" href={PHONE_HREF} data-testid="link-booking-phone-grid">
                  <Phone size={18} /> {PHONE_DISPLAY}
                </a>
                <p style={{ margin: '10px auto 0', color: 'hsl(var(--muted-foreground))', fontSize: '12.5px', lineHeight: '1.65' }}>A quick conversation can often answer the important questions.</p>
              </div>

              <div className="contact-block" style={{ borderBottom: 'none', margin: 0, padding: 0 }}>
                <p className="eyebrow" style={{ justifyContent: 'center' }}>Email</p>
                <a className="contact-big-link contact-email" href={EMAIL_HREF} data-testid="link-booking-email-grid">
                  <Mail size={18} /> {EMAIL}
                </a>
                <p style={{ margin: '10px auto 0', color: 'hsl(var(--muted-foreground))', fontSize: '12.5px', lineHeight: '1.65' }}>Send your details and we will reply with next steps or a quote.</p>
              </div>

              <div className="contact-block" style={{ borderBottom: 'none', margin: 0, padding: 0 }}>
                <p className="eyebrow" style={{ justifyContent: 'center' }}>Follow along</p>
                <a className="contact-big-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" data-testid="link-booking-instagram">
                  <Instagram size={18} /> {INSTAGRAM_HANDLE}
                </a>
                <p style={{ margin: '10px auto 0', color: 'hsl(var(--muted-foreground))', fontSize: '12.5px', lineHeight: '1.65' }}>See our work and keep up with LG Cleaning Service.</p>
              </div>

              <div className="contact-block" style={{ borderBottom: 'none', margin: 0, padding: 0 }}>
                <p className="eyebrow" style={{ justifyContent: 'center' }}>Follow along</p>
                <a className="contact-big-link" href={'https://www.facebook.com/share/1YUs7R2mfx/?mibextid=wwXIfr'} target="_blank" rel="noreferrer" data-testid="link-booking-facebook">
                  <Facebook size={18} /> {"Facebook"}
                </a>
                <p style={{ margin: '10px auto 0', color: 'hsl(var(--muted-foreground))', fontSize: '12.5px', lineHeight: '1.65' }}>See our work and keep up with LG Cleaning Service.</p>
              </div>
            </div>

            <div style={{ textAlign: 'center', borderTop: '1px solid hsl(var(--border))', paddingTop: '30px' }}>
              <p className="eyebrow" style={{ justifyContent: 'center' }}><MapPin size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />Service area</p>
              <p className="areas-inline">{SERVICE_AREAS.join(' · ')}</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
