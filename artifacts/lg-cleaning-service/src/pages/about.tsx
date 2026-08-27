import { Link } from 'wouter';
import { ArrowRight, HeartHandshake, ListChecks, CalendarCheck, Building2 } from 'lucide-react';
import { usePageMeta } from '@/hooks/use-page-meta';
import { BUSINESS_NAME, IMAGES, INSTAGRAM_HANDLE, INSTAGRAM_URL, REGION_LABEL } from '@/lib/business';
import { CtaBand } from '@/components/cta-band';
import { PageHero } from '@/components/page-hero';

const VALUES = [
  { icon: CalendarCheck, title: 'Reliability', copy: 'We show up when we say we will, communicate clearly, and follow through on every request.' },
  { icon: ListChecks, title: 'Attention to detail', copy: 'Edges, corners, handles, high-touch surfaces — the details are the difference between tidy and truly clean.' },
  { icon: Building2, title: 'Professional service', copy: 'Respectful of your time, your privacy, and your space — at your home or your place of business.' },
  { icon: HeartHandshake, title: 'Your satisfaction', copy: 'Our goal is simple: a clean, healthy space and the peace of mind that comes with it.' },
];

export default function AboutPage() {
  usePageMeta(
    `About ${BUSINESS_NAME} | Detail-Driven Cleaning in Acadiana`,
    `Learn about ${BUSINESS_NAME}: a professional, reliable, detail-focused cleaning company serving Lafayette, LA and surrounding communities.`,
  );

  return (
    <main>
      <PageHero
        eyebrow="About us"
        title={<>Cleaning done right,<br />with care in the details</>}
        image={IMAGES.moveInOut}
      />

      <section className="mission-band">
        <div className="page-width">
          <blockquote className="mission-quote">
            “A clean, healthy space should also feel cozy — that is the standard behind every visit.”
            <footer>— The LG Cleaning Service promise</footer>
          </blockquote>
        </div>
      </section>

      <section className="section about-grid">
        <div className="about-image">
          <img src={IMAGES.residential} alt="A spotless, sunlit interior cleaned by LG Cleaning Service" loading="lazy" />
        </div>
        <div className="about-copy">
          <h2>Our mission</h2>
          <p>
            At {BUSINESS_NAME}, our mission is to transform every space into a clean, healthy, and cozy
            place by offering a professional, reliable, and detailed service.
          </p>
          <p>
            We strive to exceed our customers' expectations by taking care of every detail — providing
            the peace of mind of knowing your home or business is in good hands.
          </p>
          <p>
            Based in Lafayette, Louisiana, we proudly serve homes and businesses throughout{' '}
            {REGION_LABEL}. Whether it is a one-time deep clean or ongoing visits, you can expect the
            same careful standard every time.
          </p>
          <div className="mb-4">
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="text-link" data-testid="link-about-instagram">
              Follow along on Instagram ({INSTAGRAM_HANDLE}) <ArrowRight size={16} />
            </a>
          </div>
          <div>
            <a href={'https://www.facebook.com/share/1YUs7R2mfx/?mibextid=wwXIfr'} target="_blank" rel="noreferrer" className="text-link" data-testid="link-about-facebook">
              Follow along on Facebook ({"Facebook"}) <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="page-width">
          <div className="split-heading">
            <div>
              <p className="eyebrow">What we stand for</p>
              <h2>The values behind every visit</h2>
            </div>
            <p>Four commitments guide how we work in every home and business we serve.</p>
          </div>
          <div className="value-grid">
            {VALUES.map(({ icon: Icon, title, copy }) => (
              <article className="value-card" key={title}>
                <span className="value-icon"><Icon size={20} strokeWidth={1.8} /></span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Work with us"
        title="Experience the difference detail makes"
        copy="See what a professionally cleaned space can do for your home or business."
      />
    </main>
  );
}
