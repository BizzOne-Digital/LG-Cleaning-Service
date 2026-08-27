import { Link } from 'wouter';
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  Check,
  Facebook,
  HeartHandshake,
  Home,
  Instagram,
  ListChecks,
  Mail,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import { usePageMeta } from '@/hooks/use-page-meta';
import { HowItWorks } from '@/components/how-it-works';
import {
  BUSINESS_NAME,
  COMMERCIAL_SERVICES,
  EMAIL,
  EMAIL_HREF,
  IMAGES,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  PHONE_HREF,
  RESIDENTIAL_SERVICES,
  SERVICE_AREAS,
  TESTIMONIALS,
} from '@/lib/business';
import { CtaBand } from '@/components/cta-band';

const VALUE_PROPS = [
  { icon: CalendarCheck, title: 'Reliable service', copy: 'Professional and dependable cleaning for your home or business.' },
  { icon: ListChecks, title: 'Attention to detail', copy: 'We focus on the details that make a space feel truly clean.' },
  { icon: Building2, title: 'Residential & commercial', copy: 'Cleaning solutions for both homes and businesses.' },
  { icon: HeartHandshake, title: 'Customer focused', copy: 'Our goal is a clean space and your peace of mind.' },
];

export default function HomePage() {
  usePageMeta(
    `${BUSINESS_NAME} | Professional Residential & Commercial Cleaning`,
    'LG Cleaning Service provides reliable residential and commercial cleaning in Lafayette, LA and surrounding Acadiana communities. Book your cleaning today.',
  );

  return (
    <main>
      {/* 1. Hero — full-bleed background video */}
      <section className="hero-section">
        <div className="hero-media" aria-hidden="true">
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            ref={(el) => { if (el) el.muted = true; }}
            data-testid="video-hero-background"
          >
            <source src={`${import.meta.env.BASE_URL}hero-video.mp4`} type="video/mp4" />
          </video>
          <div className="hero-overlay" />
        </div>
        <div className="page-width">
          <div className="hero-copy reveal-up">
            <p className="eyebrow">Residential &amp; commercial cleaning · Acadiana</p>
            <h1>Professional Cleaning. Fresh Spaces. Peace of Mind.</h1>
            <p className="hero-lede">
              {BUSINESS_NAME} delivers reliable, detailed cleaning for homes and businesses across
              Lafayette and the surrounding communities — so you can spend time on what matters most.
            </p>
            <div className="hero-actions">
              <Link href="/booking" className="button button-primary" data-testid="link-hero-booking">
                Book Your Cleaning <ArrowRight size={16} strokeWidth={2} />
              </Link>
              <Link href="/services" className="button button-outline button-outline-light" data-testid="link-hero-services">
                View Our Services
              </Link>
            </div>
            <ul className="hero-points">
              <li><Check size={15} /> Homes &amp; businesses</li>
              <li><Check size={15} /> Flexible scheduling</li>
              <li><Check size={15} /> Personal follow-up</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <section className="trust-strip" aria-label="Why choose us at a glance">
        <div className="page-width trust-grid">
          {VALUE_PROPS.map(({ icon: Icon, title, copy }) => (
            <div className="trust-item" key={title}>
              <span className="trust-icon"><Icon size={19} strokeWidth={1.8} /></span>
              <strong>{title}</strong>
              <p>{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Services overview */}
      <section className="section">
        <div className="page-width">
          <div className="split-heading">
            <div>
              <p className="eyebrow">What we do</p>
              <h2>Cleaning services for every space</h2>
            </div>
            <p>From routine home cleaning to ongoing commercial maintenance — one trusted team for both.</p>
          </div>
          <div className="overview-grid">
            <article className="overview-card">
              <span className="overview-icon"><Home size={22} strokeWidth={1.7} /></span>
              <h3>Residential Cleaning</h3>
              <p>{RESIDENTIAL_SERVICES.length} services including home cleaning, deep cleaning, recurring visits, and move-in / move-out.</p>
              <Link href="/services" className="text-link" data-testid="link-home-residential">
                Explore residential <ArrowRight size={16} />
              </Link>
            </article>
            <article className="overview-card">
              <span className="overview-icon"><Building2 size={22} strokeWidth={1.7} /></span>
              <h3>Commercial Cleaning</h3>
              <p>{COMMERCIAL_SERVICES.length} services covering offices, businesses, and scheduled maintenance cleaning.</p>
              <Link href="/services" className="text-link" data-testid="link-home-commercial">
                Explore commercial <ArrowRight size={16} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Why choose us */}
      <section className="section section-tinted">
        <div className="page-width">
          <div className="split-heading">
            <div>
              <p className="eyebrow">Why choose us</p>
              <h2>Why Choose {BUSINESS_NAME}</h2>
            </div>
            <p>The standards we hold ourselves to on every visit, in every space.</p>
          </div>
          <div className="value-grid">
            {VALUE_PROPS.map(({ icon: Icon, title, copy }) => (
              <article className="value-card" key={title}>
                <span className="value-icon"><Icon size={20} strokeWidth={1.8} /></span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How it works */}
      <HowItWorks />

      {/* 6. About preview */}
      <section className="section">
        <div className="page-width about-grid">
          <div className="about-image">
            <img src={IMAGES.detailing} alt="Careful hands cleaning a glass surface until it shines" loading="lazy" />
          </div>
          <div className="about-copy">
            <p className="eyebrow">About LG Cleaning Service</p>
            <h2>Clean, healthy spaces — handled with care</h2>
            <p>
              At {BUSINESS_NAME}, our mission is to transform every space into a clean, healthy, and
              cozy place by offering a professional, reliable, and detailed service.
            </p>
            <p>
              We strive to exceed our customers' expectations, taking care of every detail and providing
              the peace of mind of knowing your home or business is in good hands.
            </p>
            <Link href="/about" className="text-link" data-testid="link-home-about">
              Learn more about us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Service areas strip */}
      <section className="section section-tinted areas-strip">
        <div className="page-width">
          <div className="split-heading">
            <div>
              <p className="eyebrow">Where we work</p>
              <h2>Serving homes &amp; businesses across Acadiana</h2>
            </div>
            <Link href="/service-areas" className="text-link" data-testid="link-home-areas">
              View all service areas <ArrowRight size={16} />
            </Link>
          </div>
          <ul className="area-chips" data-testid="list-service-areas">
            {SERVICE_AREAS.map((area) => (
              <li key={area}><MapPin size={13} /> {area}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Testimonials preview */}
      <section className="section">
        <div className="page-width">
          <div className="split-heading">
            <div>
              <p className="eyebrow">Testimonials</p>
              <h2>What working with us feels like</h2>
            </div>
            <Link href="/testimonials" className="text-link" data-testid="link-home-testimonials">
              Read more testimonials <ArrowRight size={16} />
            </Link>
          </div>
          <div className="testimonial-grid">
            {TESTIMONIALS.slice(0, 3).map((t) => (
              <article className="testimonial-card" key={t.author}>
                <span className="stars" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}
                </span>
                <blockquote>“{t.quote}”</blockquote>
                <footer><strong>{t.author}</strong><span>{t.service} · {t.location}</span></footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Booking CTA */}
      <CtaBand
        eyebrow="Book today"
        title="Ready for a cleaner space?"
        copy="Tell us about your home or business and we will confirm availability — usually the same day you reach out."
      />

      {/* 9. Contact strip */}
      <section className="section contact-strip">
        <div className="page-width contact-strip-inner">
          <a href={PHONE_HREF} className="contact-pill" data-testid="link-home-phone">
            <Phone size={17} /> {PHONE_DISPLAY}
          </a>
          <a href={EMAIL_HREF} className="contact-pill" data-testid="link-home-email">
            <Mail size={17} /> {EMAIL}
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="contact-pill" data-testid="link-home-instagram">
            <Instagram size={17} /> {INSTAGRAM_HANDLE}
          </a>

          <a href={"https://www.facebook.com/share/1YUs7R2mfx/?mibextid=wwXIfr"} target="_blank" rel="noreferrer" className="contact-pill" data-testid="link-home-facebook">
            <Facebook size={17} /> {"Facebook"}
          </a>
          
        </div>
      </section>
    </main>
  );
}


