import { CalendarCheck, Phone, Sparkles } from 'lucide-react';

const STEPS = [
  {
    icon: CalendarCheck,
    title: 'Request your clean',
    copy: 'Fill out the booking form or give us a call. Tell us about your space and what matters most to you.',
  },
  {
    icon: Phone,
    title: 'We confirm the details',
    copy: 'Your request is reviewed personally. We reach out to confirm scope, timing, and answer any questions.',
  },
  {
    icon: Sparkles,
    title: 'Enjoy a fresh space',
    copy: 'We arrive as scheduled and leave your home or business detailed, fresh, and easy to maintain.',
  },
];

/** Three-step process explainer — the classic cleaning-service journey. */
export function HowItWorks({ tinted = false }: { tinted?: boolean }) {
  return (
    <section className={`section${tinted ? ' section-tinted' : ''}`}>
      <div className="page-width">
        <div className="split-heading">
          <div>
            <p className="eyebrow">How it works</p>
            <h2>Booking with us is simple</h2>
          </div>
          <p>Three easy steps between you and a cleaner space.</p>
        </div>
        <ol className="how-grid">
          {STEPS.map(({ icon: Icon, title, copy }, index) => (
            <li className="how-step" key={title}>
              <span className="how-num">{String(index + 1).padStart(2, '0')}</span>
              <span className="overview-icon"><Icon size={21} strokeWidth={1.7} /></span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
