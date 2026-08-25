import type { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  lede?: string;
  /** Optional full-bleed background image for the hero. */
  image?: string;
  /** Optional extra content rendered under the lede (links, pills, etc.). */
  children?: ReactNode;
}

/** Shared inner-page hero: full-bleed background image with copy overlaid. */
export function PageHero({ eyebrow, title, lede, image, children }: PageHeroProps) {
  return (
    <section className="page-hero">
      {image && (
        <div className="page-hero-media" aria-hidden="true">
          <img src={image} alt="" loading="eager" />
          <div className="page-hero-overlay" />
        </div>
      )}
      <div className="page-width">
        <div className="page-hero-copy">
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {lede && <p className="page-lede">{lede}</p>}
          {children}
        </div>
      </div>
    </section>
  );
}
