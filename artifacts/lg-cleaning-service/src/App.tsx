import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Instagram,
  Mail,
  Menu,
  Phone,
  Sparkles,
  X,
} from 'lucide-react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Link, Route, Switch, Router as WouterRouter, useLocation } from 'wouter';

const queryClient = new QueryClient();

const phone = '+1 337-255-2900';
const phoneHref = 'tel:+13372552900';
const email = 'lizagonzalez0614@gmail.com';
const instagram = 'https://instagram.com/lg_cleaning1';

const serviceAreas = [
  'Lafayette',
  'Broussard',
  'Carencro',
  'Youngsville',
  'Scott',
  'Milton',
  'Duson',
  'Breaux Bridge',
  'St. Martinville',
  'New Iberia',
  'Opelousas',
  'Rayne',
];

const services = [
  {
    number: '01',
    title: 'Residential cleaning',
    copy: 'A considered reset for the rooms you live in most. We take care of the details so home feels lighter.',
    detail: 'Kitchens · baths · living spaces · bedrooms',
    image:
      'https://images.pexels.com/photos/4108715/pexels-photo-4108715.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    number: '02',
    title: 'Commercial cleaning',
    copy: 'A polished, welcoming environment for your team and the people you serve, handled with quiet consistency.',
    detail: 'Offices · retail · studios · common areas',
    image:
      'https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
  {
    number: '03',
    title: 'Move-in / move-out',
    copy: 'A fresh start for an empty space, whether you are handing over the keys or making a new place yours.',
    detail: 'Cabinets · floors · fixtures · final touches',
    image:
      'https://images.pexels.com/photos/4239037/pexels-photo-4239037.jpeg?auto=compress&cs=tinysrgb&w=1200',
  },
];

function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', description);
  }, [description, title]);
}

function Wordmark({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`wordmark ${light ? 'wordmark-light' : ''}`}
      data-testid="link-wordmark"
      aria-label="LG Cleaning Service home"
    >
      <span className="wordmark-mark" aria-hidden="true">
        LG
      </span>
      <span className="wordmark-copy">
        <strong>LG</strong>
        <small>Cleaning Service</small>
      </span>
    </Link>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();
  const links = [
    { label: 'Services', href: '/#services' },
    { label: 'Our approach', href: '/#approach' },
    { label: 'Service areas', href: '/#areas' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <header className="site-header">
      <div className="header-inner">
        <Wordmark />
        <nav className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${location === link.href ? 'nav-link-active' : ''}`}
              data-testid={`link-nav-${link.label.toLowerCase().replaceAll(' ', '-')}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/booking" className="button button-small button-dark nav-booking" data-testid="link-nav-booking">
            Request an appointment <ArrowUpRight size={15} strokeWidth={1.8} />
          </Link>
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          data-testid="button-mobile-menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {menuOpen && (
        <div className="mobile-nav">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="mobile-nav-link"
              data-testid={`link-mobile-${link.label.toLowerCase().replaceAll(' ', '-')}`}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}
          <Link href="/booking" className="button button-dark mobile-nav-button" data-testid="link-mobile-booking" onClick={() => setMenuOpen(false)}>
            Request an appointment <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`eyebrow ${light ? 'eyebrow-light' : ''}`}>{children}</p>;
}

function Home() {
  usePageMeta(
    'LG Cleaning Service | Lafayette, Louisiana',
    'Thoughtful residential and commercial cleaning for Lafayette and surrounding Louisiana communities. Request an appointment with LG Cleaning Service.',
  );

  return (
    <div className="site-shell">
      <Header />
      <main>
        <section className="hero-section">
          <div className="hero-content page-width">
            <div className="hero-copy reveal-up">
              <Eyebrow>Residential & commercial cleaning · Acadiana</Eyebrow>
              <h1>
                The room
                <br />
                <em>exhales.</em>
              </h1>
              <p className="hero-lede">
                Thoughtful cleaning for homes and businesses across Lafayette and the communities that make
                South Louisiana feel like home.
              </p>
              <div className="hero-actions">
                <Link href="/booking" className="button button-dark" data-testid="link-hero-booking">
                  Request an appointment <ArrowUpRight size={17} strokeWidth={1.8} />
                </Link>
                <a href="#services" className="text-link" data-testid="link-hero-services">
                  Explore services <ArrowDown size={16} strokeWidth={1.6} />
                </a>
              </div>
              <div className="hero-note">
                <span className="status-dot" />
                <span>Serving Lafayette and 11 surrounding communities</span>
              </div>
            </div>
            <div className="hero-visual reveal-fade">
              <div className="hero-image-wrap">
                <img
                  src="https://images.pexels.com/photos/4107120/pexels-photo-4107120.jpeg?auto=compress&cs=tinysrgb&w=1600"
                  alt="Sunlit, tidy living room with a soft linen sofa and warm wood details"
                  fetchPriority="high"
                />
                <div className="hero-image-caption">
                  <span>Clean, with care</span>
                  <span className="caption-line" />
                  <span>LG / 01</span>
                </div>
              </div>
              <div className="hero-stamp" aria-hidden="true">
                <Sparkles size={19} strokeWidth={1.2} />
                <span>Make space<br />for living</span>
              </div>
            </div>
          </div>
          <div className="hero-scroll" aria-hidden="true">
            <span>Scroll to discover</span>
            <ArrowDown size={15} />
          </div>
        </section>

        <section className="statement-section page-width">
          <div className="statement-number">A note from LG</div>
          <div className="statement-copy">
            <h2>
              A clean home is not
              <br />
              <em>just a clean home.</em>
            </h2>
            <p>
              It is the first deep breath when you walk through the door. It is a clear desk before a big
              day. It is one less thing to carry. We bring a careful eye and a warm, human standard to every
              space we enter.
            </p>
            <a href="#approach" className="text-link" data-testid="link-statement-approach">
              See our approach <ArrowRight size={16} strokeWidth={1.6} />
            </a>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="page-width">
            <div className="section-heading split-heading">
              <div>
                <Eyebrow>What we do</Eyebrow>
                <h2>Care, down<br /><em>to the corners.</em></h2>
              </div>
              <p>From a weekly reset to a once-in-a-lifetime move, the work is precise and the feeling is always the same: room to breathe.</p>
            </div>
            <div className="services-list">
              {services.map((service) => (
                <article className="service-row" key={service.number} data-testid={`card-service-${service.number}`}>
                  <div className="service-number">{service.number}</div>
                  <div className="service-image">
                    <img src={service.image} alt={`${service.title} cleaning service in a bright, welcoming interior`} loading="lazy" />
                  </div>
                  <div className="service-content">
                    <h3>{service.title}</h3>
                    <p>{service.copy}</p>
                    <span className="service-detail">{service.detail}</span>
                  </div>
                  <Link href="/booking" className="round-arrow" aria-label={`Request an appointment for ${service.title}`} data-testid={`link-service-booking-${service.number}`}>
                    <ArrowUpRight size={20} strokeWidth={1.5} />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="approach-section" id="approach">
          <div className="page-width approach-grid">
            <div className="approach-image">
              <img
                src="https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=1400"
                alt="Hands carefully wiping a clean glass surface"
                loading="lazy"
              />
              <div className="image-annotation">The LG standard<br /><span>quietly thorough</span></div>
            </div>
            <div className="approach-copy">
              <Eyebrow>Our approach</Eyebrow>
              <h2>Good work<br /><em>feels different.</em></h2>
              <p className="approach-intro">
                You should not have to wonder if your cleaner noticed the little things. We work methodically,
                communicate clearly, and leave your space feeling cared for—not processed.
              </p>
              <div className="principles">
                <div className="principle">
                  <span className="principle-icon"><Check size={16} /></span>
                  <div><strong>Detail-led</strong><p>We notice the edges, handles, corners, and high-touch places that change how a room feels.</p></div>
                </div>
                <div className="principle">
                  <span className="principle-icon"><Clock3 size={16} /></span>
                  <div><strong>Considered timing</strong><p>Tell us what your space needs and we will talk through the right next step—without a rushed promise.</p></div>
                </div>
                <div className="principle">
                  <span className="principle-icon"><Sparkles size={16} /></span>
                  <div><strong>A fresh finish</strong><p>Clean should feel fresh, never harsh. Our aim is a space that feels good to return to.</p></div>
                </div>
              </div>
              <Link href="/contact" className="button button-outline" data-testid="link-approach-contact">
                Talk with LG <ArrowRight size={16} strokeWidth={1.8} />
              </Link>
            </div>
          </div>
        </section>

        <section className="areas-section" id="areas">
          <div className="page-width areas-grid">
            <div className="areas-intro">
              <Eyebrow>Where we work</Eyebrow>
              <h2>Close to<br /><em>home.</em></h2>
              <p>Our route begins in Lafayette and reaches the surrounding communities of Acadiana.</p>
              <Link href="/booking" className="text-link" data-testid="link-areas-booking">
                Check your address <ArrowUpRight size={16} />
              </Link>
            </div>
            <div className="area-list" data-testid="list-service-areas">
              {serviceAreas.map((area, index) => (
                <div className="area-item" key={area} data-testid={`text-service-area-${index}`}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{area}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonial-section">
          <div className="page-width testimonial-inner">
            <div className="quote-mark" aria-hidden="true">“</div>
            <Eyebrow light>Kind words</Eyebrow>
            <blockquote data-testid="text-testimonial-placeholder">
              We are looking forward to sharing what our customers have to say.
            </blockquote>
            <p className="testimonial-note">Customer feedback coming soon.</p>
          </div>
        </section>

        <section className="final-cta-section">
          <div className="page-width final-cta">
            <div>
              <Eyebrow>Ready when you are</Eyebrow>
              <h2>Let your space<br /><em>feel like yours.</em></h2>
            </div>
            <div className="final-cta-side">
              <p>Share a few details about your home or business. We will review your request and be in touch to talk through availability.</p>
              <Link href="/booking" className="button button-dark" data-testid="link-final-booking">
                Request an appointment <ArrowUpRight size={17} strokeWidth={1.8} />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

type FormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  address: string;
  preferredDate: string;
  message: string;
};

const initialForm: FormValues = {
  name: '',
  email: '',
  phone: '',
  service: '',
  address: '',
  preferredDate: '',
  message: '',
};

function RequestForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState<FormValues>(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const update = (field: keyof FormValues, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.service) {
      setError('Please add your name, email, and the service you are interested in.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-success" data-testid="status-request-received">
        <span className="success-icon"><Check size={24} /></span>
        <Eyebrow>Request received</Eyebrow>
        <h3>Thank you, {form.name.split(' ')[0]}.</h3>
        <p>Your request is with LG Cleaning Service. We will be in touch to talk through details and availability. This is not an automatic appointment confirmation.</p>
        <button type="button" className="text-link text-button" onClick={() => { setForm(initialForm); setSubmitted(false); }} data-testid="button-send-another-request">
          Send another request <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <form className={`request-form ${compact ? 'request-form-compact' : ''}`} onSubmit={submit} noValidate data-testid="form-appointment-request">
      <div className="form-intro">
        <Eyebrow>{compact ? 'Start here' : 'Tell us about your space'}</Eyebrow>
        {!compact && <p>A few details help us understand what you need. We will follow up personally to discuss your request.</p>}
      </div>
      <div className="form-grid">
        <label className="field"><span>Your name <b>*</b></span><input value={form.name} onChange={(event) => update('name', event.target.value)} placeholder="First and last name" data-testid="input-name" required /></label>
        <label className="field"><span>Email <b>*</b></span><input type="email" value={form.email} onChange={(event) => update('email', event.target.value)} placeholder="you@example.com" data-testid="input-email" required /></label>
        <label className="field"><span>Phone</span><input type="tel" value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder="+1 337..." data-testid="input-phone" /></label>
        <label className="field"><span>Service <b>*</b></span>
          <select value={form.service} onChange={(event) => update('service', event.target.value)} data-testid="select-service" required>
            <option value="">Choose a service</option>
            <option>Residential cleaning</option>
            <option>Commercial cleaning</option>
            <option>Move-in / move-out cleaning</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="field field-wide"><span>Address or area</span><input value={form.address} onChange={(event) => update('address', event.target.value)} placeholder="Street, city, or service area" data-testid="input-address" /></label>
        <label className="field"><span>Preferred date</span><input type="date" value={form.preferredDate} onChange={(event) => update('preferredDate', event.target.value)} data-testid="input-preferred-date" /></label>
        <label className="field field-wide"><span>Anything we should know?</span><textarea value={form.message} onChange={(event) => update('message', event.target.value)} placeholder="Tell us a little about your space or timing." rows={4} data-testid="input-message" /></label>
      </div>
      {error && <p className="form-error" role="alert" data-testid="status-form-error">{error}</p>}
      <div className="form-submit-row">
        <button type="submit" className="button button-dark" data-testid="button-submit-request">Send request <ArrowUpRight size={17} strokeWidth={1.8} /></button>
        <span>We will respond personally.<br />No automatic booking is made.</span>
      </div>
    </form>
  );
}

function Booking() {
  usePageMeta('Request an appointment | LG Cleaning Service', 'Tell LG Cleaning Service what your home or business needs. Request an appointment in Lafayette and surrounding Louisiana communities.');
  return (
    <div className="site-shell">
      <Header />
      <main className="inner-page">
        <section className="inner-hero page-width">
          <div>
            <Eyebrow>Request an appointment</Eyebrow>
            <h1>Make space<br /><em>for better days.</em></h1>
            <p>Tell us what you have in mind and we will be in touch to talk through the details. Every request is reviewed personally.</p>
          </div>
          <div className="inner-hero-side">
            <span className="side-label">Prefer to talk?</span>
            <a href={phoneHref} className="phone-link" data-testid="link-booking-phone"><Phone size={17} /> {phone}</a>
            <span className="side-note">Monday — Friday<br />Please leave a message if we miss you.</span>
          </div>
        </section>
        <section className="booking-body page-width">
          <div className="booking-aside">
            <div className="aside-index">01 / 02</div>
            <h2>A little about<br /><em>your space.</em></h2>
            <p>There is no perfect way to fill this out. Give us what you know, and we will help with the rest.</p>
            <div className="aside-rule" />
            <div className="aside-contact">
              <span>Direct contact</span>
              <a href={`mailto:${email}`} data-testid="link-booking-email">{email}</a>
            </div>
          </div>
          <RequestForm />
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Contact() {
  usePageMeta('Contact LG Cleaning Service | Lafayette, Louisiana', 'Contact LG Cleaning Service by phone, email, or Instagram. Serving Lafayette and surrounding Acadiana communities.');
  return (
    <div className="site-shell">
      <Header />
      <main className="inner-page contact-page">
        <section className="contact-hero page-width">
          <Eyebrow>Say hello</Eyebrow>
          <h1>Let’s make<br /><em>room to talk.</em></h1>
          <p>Questions about a service, your area, or what to expect? We are happy to help you find the right next step.</p>
        </section>
        <section className="contact-grid page-width">
          <div className="contact-details">
            <div className="contact-block">
              <Eyebrow>Call or text</Eyebrow>
              <a className="contact-big-link" href={phoneHref} data-testid="link-contact-phone">{phone}</a>
              <p>A quick conversation can often answer the important questions.</p>
            </div>
            <div className="contact-block">
              <Eyebrow>Email</Eyebrow>
              <a className="contact-big-link contact-email" href={`mailto:${email}`} data-testid="link-contact-email">{email}</a>
            </div>
            <div className="contact-block">
              <Eyebrow>Follow along</Eyebrow>
              <a className="social-link" href={instagram} target="_blank" rel="noreferrer" data-testid="link-contact-instagram"><Instagram size={18} /> @lg_cleaning1 <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="contact-form-card">
            <RequestForm compact />
          </div>
        </section>
        <section className="contact-bottom page-width">
          <div>
            <Eyebrow>Serving Acadiana</Eyebrow>
            <p>Lafayette · Broussard · Carencro · Youngsville · Scott · Milton · Duson · Breaux Bridge · St. Martinville · New Iberia · Opelousas · Rayne</p>
          </div>
          <Link href="/booking" className="button button-outline" data-testid="link-contact-full-booking">Request an appointment <ArrowRight size={16} /></Link>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-brand">
          <Wordmark light />
          <p>A considered clean<br />for the spaces you love.</p>
        </div>
        <div className="footer-nav">
          <div><span className="footer-label">Explore</span><Link href="/#services" data-testid="link-footer-services">Services</Link><Link href="/#approach" data-testid="link-footer-approach">Our approach</Link><Link href="/#areas" data-testid="link-footer-areas">Service areas</Link></div>
          <div><span className="footer-label">Connect</span><a href={phoneHref} data-testid="link-footer-phone">{phone}</a><a href={`mailto:${email}`} data-testid="link-footer-email">{email}</a><a href={instagram} target="_blank" rel="noreferrer" data-testid="link-footer-instagram">@lg_cleaning1</a></div>
        </div>
        <Link href="/booking" className="footer-cta" data-testid="link-footer-booking"><span>Request an<br /><em>appointment</em></span><ArrowUpRight size={21} /></Link>
      </div>
      <div className="page-width footer-bottom"><span>© {new Date().getFullYear()} LG Cleaning Service</span><span>Lafayette, Louisiana & surrounding communities</span><span>Made for a little more breathing room.</span></div>
    </footer>
  );
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/booking" component={Booking} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;