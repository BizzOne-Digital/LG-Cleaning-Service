import { Link } from 'wouter';
import {
  ArrowRight,
  CalendarCheck,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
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

export default function ContactPage() {
  usePageMeta(
    `Contact ${BUSINESS_NAME} | Phone, Email & Free Quotes`,
    `Contact ${BUSINESS_NAME} at +1 337-255-2900 or ${EMAIL}. Residential and commercial cleaning across Lafayette and Acadiana.`,
  );

  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title={<>Let's talk about<br />your space</>}
        lede="Questions about services, scheduling, or your area? Reach out — we respond personally to every message."
        image={IMAGES.residential}
      />

      <section className="section contact-shortcuts">
        <div className="page-width">
          <div className="overview-grid">
            <Link href="/booking" className="overview-card" data-testid="link-contact-quick-booking">
              <span className="overview-icon"><CalendarCheck size={22} strokeWidth={1.7} /></span>
              <h3>Ready to book?</h3>
              <p>Send a cleaning request in minutes — we confirm personally.</p>
              <span className="text-link">Book now <ArrowRight size={16} /></span>
            </Link>
            <Link href="/services" className="overview-card" data-testid="link-contact-quick-services">
              <span className="overview-icon"><Sparkles size={22} strokeWidth={1.7} /></span>
              <h3>Browse services</h3>
              <p>Residential and commercial options for every kind of space.</p>
              <span className="text-link">View services <ArrowRight size={16} /></span>
            </Link>
            <Link href="/service-areas" className="overview-card" data-testid="link-contact-quick-areas">
              <span className="overview-icon"><MapPin size={22} strokeWidth={1.7} /></span>
              <h3>Check your area</h3>
              <p>We cover Lafayette and 11 surrounding Acadiana communities.</p>
              <span className="text-link">View service areas <ArrowRight size={16} /></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-width">
          <div className="contact-details" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', marginBottom: '40px' }}>
              <div className="contact-block" style={{ borderBottom: 'none', margin: 0, padding: 0 }}>
                <p className="eyebrow" style={{ justifyContent: 'center' }}>Call or text</p>
                <a className="contact-big-link" href={PHONE_HREF} data-testid="link-contact-phone">
                  <Phone size={18} /> {PHONE_DISPLAY}
                </a>
                <p style={{ margin: '10px auto 0' }}>A quick conversation can often answer the important questions.</p>
              </div>

              <div className="contact-block" style={{ borderBottom: 'none', margin: 0, padding: 0 }}>
                <p className="eyebrow" style={{ justifyContent: 'center' }}>Email</p>
                <a className="contact-big-link contact-email" href={EMAIL_HREF} data-testid="link-contact-email">
                  <Mail size={18} /> {EMAIL}
                </a>
                <p style={{ margin: '10px auto 0' }}>Send your details and we will reply with next steps or a quote.</p>
              </div>

              <div className="contact-block" style={{ borderBottom: 'none', margin: 0, padding: 0 }}>
                <p className="eyebrow" style={{ justifyContent: 'center' }}>Follow along</p>
                <a className="contact-big-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" data-testid="link-contact-instagram">
                  <Instagram size={18} /> {INSTAGRAM_HANDLE}
                </a>
                <p style={{ margin: '10px auto 0' }}>See our work and keep up with LG Cleaning Service.</p>
              </div>

              <div className="contact-block" style={{ borderBottom: 'none', margin: 0, padding: 0 }}>
                <p className="eyebrow" style={{ justifyContent: 'center' }}>Follow along</p>
                <a className="contact-big-link" href={'https://www.facebook.com/share/1YUs7R2mfx/?mibextid=wwXIfr'} target="_blank" rel="noreferrer" data-testid="link-contact-facebook">
                  <Facebook size={18} /> {"Facebook"}
                </a>
                <p style={{ margin: '10px auto 0' }}>See our work and keep up with LG Cleaning Service.</p>
              </div>
            </div>

            <div className="contact-block" style={{ borderTop: '1px solid hsl(var(--border))', paddingTop: '30px', textAlign: 'center' }}>
              <p className="eyebrow" style={{ justifyContent: 'center' }}><MapPin size={13} style={{ verticalAlign: '-2px', marginRight: 6 }} />Service area</p>
              <p className="areas-inline" style={{ margin: '0 auto' }}>{SERVICE_AREAS.join(' · ')}</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <Link href="/booking" className="button button-primary contact-book" data-testid="link-contact-booking" style={{ maxWidth: '300px' }}>
                Book Your Cleaning <ArrowRight size={16} strokeWidth={2} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
