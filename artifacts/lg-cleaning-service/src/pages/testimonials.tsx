import { Link } from 'wouter';
import { ArrowRight, Star } from 'lucide-react';
import { usePageMeta } from '@/hooks/use-page-meta';
import { BUSINESS_NAME, PAGE_IMAGES, TESTIMONIALS } from '@/lib/business';
import { CtaBand } from '@/components/cta-band';
import { PageHero } from '@/components/page-hero';

export default function TestimonialsPage() {
  usePageMeta(
    `Testimonials | ${BUSINESS_NAME}`,
    `See what customers say about residential and commercial cleaning by ${BUSINESS_NAME} in Lafayette and surrounding communities.`,
  );

  return (
    <main>
      <PageHero
        eyebrow="Testimonials"
        title={<>Kind words from<br />the spaces we serve</>}
        lede={`A look at what working with ${BUSINESS_NAME} feels like for homeowners and businesses across the Acadiana area.`}
        image={PAGE_IMAGES.testimonialsHero}
      />

      <section className="section">
        <div className="page-width">
          <div className="testimonial-grid">
            {TESTIMONIALS.map((t) => (
              <article className="testimonial-card" key={t.author} data-testid={`card-testimonial-${t.author.split(' ')[0].toLowerCase()}`}>
                <span className="stars" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
                  ))}
                </span>
                <blockquote>“{t.quote}”</blockquote>
                <footer>
                  <strong>{t.author}</strong>
                  <span>{t.service} · {t.location}</span>
                </footer>
              </article>
            ))}
          </div>
          <p className="testimonial-disclaimer">
            Testimonials shown are illustrative examples of the experience we aim to deliver on every
            visit — not verified third-party reviews.
          </p>
          <div className="invite-card overview-card">
            <h3>Worked with us?</h3>
            <p>
              We are building a collection of real customer stories. If LG Cleaning Service has
              cleaned your home or business, we would love to hear about it.
            </p>
            <Link href="/contact" className="button button-outline" data-testid="link-testimonials-share">
              Share your experience
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Book now"
        title="Ready to experience the LG Cleaning Service difference?"
        copy="Book online or give us a call — we would love to earn your kind words too."
      />
    </main>
  );
}
