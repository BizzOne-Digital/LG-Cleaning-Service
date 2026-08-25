import { Link } from 'wouter';
import { ArrowRight, Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_HREF } from '@/lib/business';

interface CtaBandProps {
  eyebrow?: string;
  title: string;
  copy?: string;
}

/** Dark conversion band used at the bottom of pages. */
export function CtaBand({ eyebrow = 'Ready when you are', title, copy }: CtaBandProps) {
  return (
    <section className="cta-band">
      <div className="page-width cta-band-inner">
        <div className="cta-band-copy">
          <p className="eyebrow eyebrow-light">{eyebrow}</p>
          <h2>{title}</h2>
          {copy && <p className="cta-band-sub">{copy}</p>}
        </div>
        <div className="cta-band-actions">
          <Link href="/booking" className="button button-light" data-testid="link-cta-band-booking">
            Book Your Cleaning <ArrowRight size={16} strokeWidth={2} />
          </Link>
          <a href={PHONE_HREF} className="text-link text-link-light" data-testid="link-cta-band-phone">
            <Phone size={15} /> Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
