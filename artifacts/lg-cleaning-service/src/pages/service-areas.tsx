import { Link } from 'wouter';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { usePageMeta } from '@/hooks/use-page-meta';
import {
  BUSINESS_NAME,
  PAGE_IMAGES,
  PHONE_DISPLAY,
  PHONE_HREF,
  REGION_LABEL,
  SERVICE_AREAS,
} from '@/lib/business';
import { CtaBand } from '@/components/cta-band';
import { PageHero } from '@/components/page-hero';

export default function ServiceAreasPage() {
  usePageMeta(
    `Service Areas | ${BUSINESS_NAME} — Serving Acadiana, Louisiana`,
    `${BUSINESS_NAME} serves Lafayette, Youngsville, Maurice, Scott, Carencro, Saint Martinville, Broussard, Duson, Rayne, Abbeville, Sunset, and Cankton.`,
  );

  return (
    <main>
      <PageHero
        eyebrow="Service areas"
        title={<>Serving homes &amp; businesses<br />across Acadiana</>}
        lede="Based in Lafayette, we proudly clean homes and businesses in the following communities. Not sure if you are in our service area? Give us a call — we are happy to check."
        image={PAGE_IMAGES.areasHero}
      />

      <section className="section">
        <div className="page-width">
          <div className="areas-grid-lg" data-testid="list-service-areas">
            {SERVICE_AREAS.map((area) => (
              <article className="area-card" key={area} data-testid={`text-service-area-${area.toLowerCase().replaceAll(' ', '-')}`}>
                <span className="value-icon"><MapPin size={19} strokeWidth={1.8} /></span>
                <div>
                  <h3>
                    {area}
                    {area === 'Lafayette' && <span className="area-tag">Home base</span>}
                  </h3>
                  <p>Residential &amp; commercial cleaning in {area}, Louisiana.</p>
                </div>
              </article>
            ))}
          </div>
          <p className="areas-note">
            Serving {REGION_LABEL} · Don't see your town? Call{' '}
            <a href={PHONE_HREF} data-testid="link-areas-phone">{PHONE_DISPLAY}</a> and ask.
          </p>
          <div className="center-row">
            <Link href="/booking" className="button button-primary" data-testid="link-areas-booking">
              Book Your Cleaning <ArrowRight size={16} strokeWidth={2} />
            </Link>
            <a href={PHONE_HREF} className="text-link" data-testid="link-areas-call">
              <Phone size={15} /> Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Your neighborhood"
        title="Local cleaning, done right"
        copy="Wherever you are in the Acadiana area, LG Cleaning Service is ready to help."
      />
    </main>
  );
}
