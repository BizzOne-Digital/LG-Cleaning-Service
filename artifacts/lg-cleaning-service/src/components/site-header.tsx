import { useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BUSINESS_NAME, LOGO_SRC, NAV_LINKS } from '@/lib/business';

function isActiveRoute(current: string, href: string) {
  return href === '/' ? current === '/' : current.startsWith(href);
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  // Close the mobile menu after any navigation.
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  // Close the drawer with the Escape key.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link href="/" className="wordmark" aria-label={`${BUSINESS_NAME} home`} data-testid="link-wordmark">
          <span className="brand-badge" aria-hidden="true">
            <img src={LOGO_SRC} alt="" width={88} height={88} decoding="async" />
          </span>
          <span className="wordmark-copy">
            <strong>LG</strong>
            <small>Cleaning Service</small>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link${isActiveRoute(location, link.href) ? ' nav-link-active' : ''}`}
              aria-current={isActiveRoute(location, link.href) ? 'page' : undefined}
              data-testid={`link-nav-${link.label.toLowerCase().replaceAll(' ', '-')}`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/booking" className="button button-primary button-small nav-cta" data-testid="link-nav-booking">
            Book Now <ArrowUpRight size={15} strokeWidth={2} />
          </Link>
        </nav>

        {/* Mobile bar: compact CTA + hamburger */}
        <div className="header-mobile-bar">
          <Link href="/booking" className="button button-primary button-small mobile-mini-cta" data-testid="link-mobile-mini-booking">
            Book Now
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            data-testid="button-mobile-menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Dimmed backdrop — tap to close */}
      <div
        className={`drawer-backdrop${menuOpen ? ' drawer-backdrop-show' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Right-side slide-in drawer */}
      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? ' mobile-nav-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-nav-head">
          <span className="brand-badge" aria-hidden="true">
            <img src={LOGO_SRC} alt="" width={88} height={88} decoding="async" />
          </span>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={22} />
          </button>
        </div>
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`mobile-nav-link${isActiveRoute(location, link.href) ? ' mobile-nav-link-active' : ''}`}
            aria-current={isActiveRoute(location, link.href) ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
            data-testid={`link-mobile-${link.label.toLowerCase().replaceAll(' ', '-')}`}
          >
            {link.label}
            <ArrowUpRight size={16} />
          </Link>
        ))}
        <Link href="/booking" className="button button-primary mobile-nav-button" onClick={() => setMenuOpen(false)} data-testid="link-mobile-booking">
          Book Your Cleaning <ArrowUpRight size={16} strokeWidth={2} />
        </Link>
      </nav>
    </header>
  );
}
