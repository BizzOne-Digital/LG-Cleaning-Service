/**
 * Single source of truth for LG Cleaning Service business information.
 * Update values here and they propagate across the entire site.
 */

export const BUSINESS_NAME = 'LG Cleaning Service';

/** Client logo — optimized 640×640 PNG with transparent background (public/images/logo.png). */
export const LOGO_SRC = `${import.meta.env.BASE_URL}images/logo.png`;

export const PHONE_DISPLAY = '+1 337-255-2900';
export const PHONE_HREF = 'tel:+13372552900';

export const EMAIL = 'lizagonzalez0614@gmail.com';
export const EMAIL_HREF = 'mailto:lizagonzalez0614@gmail.com';

export const INSTAGRAM_HANDLE = '@lg_cleaning1';
export const INSTAGRAM_URL = 'https://instagram.com/lg_cleaning1';

/** All communities served across Acadiana. */
export const SERVICE_AREAS = [
  'Lafayette',
  'Youngsville',
  'Maurice',
  'Scott',
  'Carencro',
  'Saint Martinville',
  'Broussard',
  'Duson',
  'Rayne',
  'Abbeville',
  'Sunset',
  'Cankton',
] as const;

export const REGION_LABEL = 'Acadiana, Louisiana';

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Service Areas', href: '/service-areas' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type ServiceAudience = 'residential' | 'commercial';

export interface ServiceOffering {
  /** Stable identifier, also used to pick an icon in the UI layer. */
  slug: string;
  name: string;
  audience: ServiceAudience;
  /** One-line summary shown on cards. */
  tagline: string;
  /** Short supporting description. */
  description: string;
  /** What is typically included. */
  includes: string[];
}

export const SERVICES: ServiceOffering[] = [
  {
    slug: 'home-cleaning',
    name: 'Home Cleaning',
    audience: 'residential',
    tagline: 'A thorough, dependable clean for everyday living.',
    description:
      'Kitchens, bathrooms, bedrooms, and living spaces refreshed room by room, so your home feels consistently clean and welcoming.',
    includes: ['Kitchen & bathrooms', 'Dusting & surfaces', 'Floors & vacuuming', 'Trash & tidying'],
  },
  {
    slug: 'deep-cleaning',
    name: 'Deep Cleaning',
    audience: 'residential',
    tagline: 'For spaces that need extra care and detail.',
    description:
      'A detailed top-to-bottom clean that reaches buildup, corners, and high-touch areas a routine visit can skip.',
    includes: ['Baseboards & corners', 'Fixtures & switches', 'Appliance exteriors', 'Grime & buildup'],
  },
  {
    slug: 'recurring-cleaning',
    name: 'Recurring Cleaning',
    audience: 'residential',
    tagline: 'Stay consistently clean on a schedule that fits.',
    description:
      'Weekly, bi-weekly, or monthly visits that keep your home guest-ready, with a checklist tailored to your priorities.',
    includes: ['Weekly or monthly', 'Consistent results', 'Priority scheduling', 'Custom checklist'],
  },
  {
    slug: 'move-in-move-out',
    name: 'Move-In / Move-Out Cleaning',
    audience: 'residential',
    tagline: 'Start clean, whether arriving or handing over keys.',
    description:
      'An empty-space reset covering cabinets, floors, fixtures, and final touches so the next chapter starts spotless.',
    includes: ['Inside cabinets', 'Floors throughout', 'Fixtures & hardware', 'Final walkthrough'],
  },
  {
    slug: 'office-cleaning',
    name: 'Office Cleaning',
    audience: 'commercial',
    tagline: 'A fresher workspace for your team and visitors.',
    description:
      'Workstations, meeting rooms, break areas, and restrooms cleaned with care, on the schedule your office needs.',
    includes: ['Workstations', 'Break rooms', 'Restrooms', 'High-touch points'],
  },
  {
    slug: 'business-cleaning',
    name: 'Business Cleaning',
    audience: 'commercial',
    tagline: 'Retail, studios, and client-facing spaces.',
    description:
      'Clean floors, glass, and entryways that make the right first impression on every customer who walks in.',
    includes: ['Entryways & glass', 'Sales floors', 'Waiting areas', 'Restrooms'],
  },
  {
    slug: 'commercial-maintenance',
    name: 'Commercial Maintenance Cleaning',
    audience: 'commercial',
    tagline: 'Ongoing upkeep, handled with quiet consistency.',
    description:
      'Scheduled maintenance cleaning that keeps your facility presentable day after day, with reliable communication.',
    includes: ['Scheduled visits', 'Consistent checklist', 'Common areas', 'Flexible hours'],
  },
];

export const RESIDENTIAL_SERVICES = SERVICES.filter((s) => s.audience === 'residential');
export const COMMERCIAL_SERVICES = SERVICES.filter((s) => s.audience === 'commercial');

/** Options for the booking form's service selector. */
export const BOOKING_SERVICE_OPTIONS = [...SERVICES.map((s) => s.name), 'Not sure yet'];

/* ------------------------------------------------------------------ */
/* Testimonials                                                        */
/* ------------------------------------------------------------------ */

export interface Testimonial {
  quote: string;
  /** First name + last initial only. */
  author: string;
  location: string;
  service: string;
  rating: number;
}

/**
 * Sample testimonials for illustration. The client has not supplied verified
 * customer reviews yet — the testimonials page labels these accordingly.
 */
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'They cleaned our house before a family gathering and every room felt fresh and cared for. The attention to detail really stood out.',
    author: 'Maria D.',
    location: 'Lafayette',
    service: 'Home Cleaning',
    rating: 5,
  },
  {
    quote:
      'Reliable, friendly, and thorough. Our office looks forward to cleaning days because the space always feels brand new afterward.',
    author: 'James R.',
    location: 'Broussard',
    service: 'Office Cleaning',
    rating: 5,
  },
  {
    quote:
      'We hired LG Cleaning Service for a move-out clean and the cabinets and floors looked amazing. It made handover day completely stress-free.',
    author: 'Ashley T.',
    location: 'Youngsville',
    service: 'Move-In / Move-Out',
    rating: 5,
  },
  {
    quote:
      'Scheduling was easy and communication was clear from the first phone call. It is reassuring to have a cleaning team you can count on.',
    author: 'Kevin B.',
    location: 'Carencro',
    service: 'Recurring Cleaning',
    rating: 5,
  },
  {
    quote:
      'The deep clean made our bathrooms and kitchen shine. They took their time and did not miss the little things that usually get skipped.',
    author: 'Natalie S.',
    location: 'Scott',
    service: 'Deep Cleaning',
    rating: 5,
  },
  {
    quote:
      'Our boutique always feels spotless for customers. Professional, discreet, and consistent — exactly what a small business needs.',
    author: 'Claire M.',
    location: 'Rayne',
    service: 'Business Cleaning',
    rating: 5,
  },
];

/* ------------------------------------------------------------------ */
/* Imagery                                                             */
/* ------------------------------------------------------------------ */

/** Professional cleaning-related photography (Pexels CDN). */
export const IMAGES = {
  heroTidyLivingRoom:
    'https://images.pexels.com/photos/4107120/pexels-photo-4107120.jpeg?auto=compress&cs=tinysrgb&w=1600',
  residential:
    'https://images.pexels.com/photos/4108715/pexels-photo-4108715.jpeg?auto=compress&cs=tinysrgb&w=1200',
  commercial:
    'https://images.pexels.com/photos/3768131/pexels-photo-3768131.jpeg?auto=compress&cs=tinysrgb&w=1200',
  moveInOut:
    'https://images.pexels.com/photos/4239037/pexels-photo-4239037.jpeg?auto=compress&cs=tinysrgb&w=1200',
  detailing:
    'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=1400',
} as const;

/** Imagery supplied by the client for inner-page heroes. */
export const PAGE_IMAGES = {
  servicesHero:
    'https://img.magnific.com/free-photo/professional-cleaning-service-person-cleaning-office_23-2150520628.jpg?semt=ais_hybrid&w=740&q=80',
  areasHero:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWTWSkFX675T6g7lwJMa5iLwKW4cuJTDIAQf5XGuH6tQ&s=10',
  testimonialsHero:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj2hC714_3Bzwgt-4lVomAvzf5fyKQj3orz6XH4etEbzYi2ue1qzdInRMr&s=10',
} as const;

/** Formats a date input value into a readable string for form summaries. */
export function formatDate(value: string): string {
  if (!value) return '';
  try {
    return new Date(`${value}T12:00:00`).toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return value;
  }
}

