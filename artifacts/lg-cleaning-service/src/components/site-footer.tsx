import { Link } from 'wouter';
import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import {
  BUSINESS_NAME,
  EMAIL,
  EMAIL_HREF,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LOGO_SRC,
  NAV_LINKS,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREAS,
} from '@/lib/business';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-brand">
          <Link href="/" className="wordmark wordmark-light" aria-label={`${BUSINESS_NAME} home`}>
            <span className="brand-badge" aria-hidden="true">
              <img src={LOGO_SRC} alt="" width={88} height={88} decoding="async" />
            </span>
            <span className="wordmark-copy">
              <strong>LG</strong>
              <small>Cleaning Service</small>
            </span>
          </Link>
          <p>
            Professional residential and commercial cleaning for homes and businesses across the
            Acadiana region of Louisiana.
          </p>
        </div>

        <div className="footer-col">
          <span className="footer-label">Explore</span>
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} data-testid={`link-footer-${link.label.toLowerCase().replaceAll(' ', '-')}`}>
              {link.label}
            </Link>
          ))}
          <Link href="/booking" data-testid="link-footer-booking">Book Now</Link>
        </div>

        <div className="footer-col">
          <span className="footer-label">Contact</span>
          <a href={PHONE_HREF} data-testid="link-footer-phone">
            <Phone size={14} /> {PHONE_DISPLAY}
          </a>
          <a href={EMAIL_HREF} data-testid="link-footer-email">
            <Mail size={14} /> {EMAIL}
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" data-testid="link-footer-instagram">
            <Instagram size={14} /> {INSTAGRAM_HANDLE}
          </a>
           <a href={'https://www.facebook.com/share/1YUs7R2mfx/?mibextid=wwXIfr'} target="_blank" rel="noreferrer" data-testid="link-footer-facebook">
            <Facebook size={14} /> {"Facebook"}
          </a>
        </div>

        <div className="footer-col footer-areas">
          <span className="footer-label">Service Areas</span>
          <p>
            <MapPin size={14} /> {SERVICE_AREAS.join(', ')}
          </p>
        </div>
      </div>

      <div className="page-width footer-bottom">
        <span>© {year} {BUSINESS_NAME}. All rights reserved.</span>
        <span>Lafayette, Louisiana &amp; the Acadiana region</span>
        <Link href="/booking" className="footer-bottom-cta">
          Book your cleaning <ArrowUpRight size={14} />
        </Link>
      </div>
    </footer>
  );
}
