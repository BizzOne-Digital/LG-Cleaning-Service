import { useState, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  BOOKING_SERVICE_OPTIONS,
  COMMERCIAL_SERVICES,
  EMAIL,
  formatDate,
  RESIDENTIAL_SERVICES,
} from '@/lib/business';

type PropertyType = 'residential' | 'commercial';

interface BookingValues {
  name: string;
  email: string;
  phone: string;
  propertyType: PropertyType;
  service: string;
  preferredDate: string;
  preferredTime: string;
  address: string;
  details: string;
}

const initialBooking: BookingValues = {
  name: '',
  email: '',
  phone: '',
  propertyType: 'residential',
  service: '',
  preferredDate: '',
  preferredTime: '',
  address: '',
  details: '',
};

const TIME_OPTIONS = [
  'Morning (8:00 – 11:00)',
  'Midday (11:00 – 2:00)',
  'Afternoon (2:00 – 5:00)',
];

/**
 * Primary booking form.
 *
 * Submission currently resolves locally so the UX is complete without a
 * backend. To connect a real system later, replace the body of `submit()`
 * with a POST to your endpoint (e.g. POST /api/bookings) and keep the
 * success state as the response handler.
 */
export function BookingForm({ compact = false }: { compact?: boolean }) {
  const [form, setForm] = useState<BookingValues>(initialBooking);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const update = (field: keyof BookingValues, value: string) =>
    setForm((current) => ({ ...current, [field]: value }) as BookingValues);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.service || !form.address.trim()) {
      setError('Please fill in your name, phone, email, service, and address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    // TODO: replace with a real API call when a backend is available.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-success" data-testid="status-request-received">
        <span className="success-icon"><Check size={24} /></span>
        <p className="eyebrow">Request received</p>
        <h3>Thank you, {form.name.split(' ')[0]}.</h3>
        <p>
          Your {form.propertyType} cleaning request{form.preferredDate ? ` for ${formatDate(form.preferredDate)}` : ''} is
          with LG Cleaning Service. We will reach out shortly to confirm availability and details — this is
          not an automatic appointment confirmation.
        </p>
        <button
          type="button"
          className="text-link text-button"
          onClick={() => { setForm(initialBooking); setSubmitted(false); }}
          data-testid="button-send-another-request"
        >
          Send another request <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <form className={`request-form${compact ? ' request-form-compact' : ''}`} onSubmit={submit} noValidate data-testid="form-booking-request">
      <div className="form-intro">
        <p className="eyebrow">Book your cleaning</p>
        {!compact && (
          <p>A few quick details help us prepare an accurate quote. We follow up personally to confirm.</p>
        )}
      </div>

      <div className="form-grid">
        <label className="field">
          <span>Full name <b>*</b></span>
          <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="First and last name" autoComplete="name" data-testid="input-name" required />
        </label>

        <label className="field">
          <span>Email <b>*</b></span>
          <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" autoComplete="email" data-testid="input-email" required />
        </label>

        <label className="field">
          <span>Phone <b>*</b></span>
          <input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+1 337 000 0000" autoComplete="tel" data-testid="input-phone" required />
        </label>

        <fieldset className="field field-wide radio-field">
          <legend>Property type <b>*</b></legend>
          <div className="radio-row" role="radiogroup" aria-label="Property type">
            {(['residential', 'commercial'] as PropertyType[]).map((type) => (
              <label key={type} className={`radio-pill${form.propertyType === type ? ' radio-pill-active' : ''}`}>
                <input
                  type="radio"
                  name="propertyType"
                  value={type}
                  checked={form.propertyType === type}
                  onChange={() => update('propertyType', type)}
                />
                {type === 'residential' ? 'Residential' : 'Commercial'}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="field field-wide">
          <span>Service needed <b>*</b></span>
          <select value={form.service} onChange={(e) => update('service', e.target.value)} data-testid="select-service" required>
            <option value="">Choose a service</option>
            <optgroup label="Residential">
              {RESIDENTIAL_SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}
            </optgroup>
            <optgroup label="Commercial">
              {COMMERCIAL_SERVICES.map((s) => <option key={s.slug}>{s.name}</option>)}
            </optgroup>
            <option>{BOOKING_SERVICE_OPTIONS[BOOKING_SERVICE_OPTIONS.length - 1]}</option>
          </select>
        </label>

        <label className="field">
          <span>Preferred date</span>
          <input type="date" value={form.preferredDate} min={new Date().toISOString().split('T')[0]} onChange={(e) => update('preferredDate', e.target.value)} data-testid="input-preferred-date" />
        </label>

        <label className="field">
          <span>Preferred time</span>
          <select value={form.preferredTime} onChange={(e) => update('preferredTime', e.target.value)} data-testid="select-preferred-time">
            <option value="">Any time</option>
            {TIME_OPTIONS.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>

        <label className="field field-wide">
          <span>Property / business address <b>*</b></span>
          <input value={form.address} onChange={(e) => update('address', e.target.value)} placeholder="Street, city, and ZIP" autoComplete="street-address" data-testid="input-address" required />
        </label>

        <label className="field field-wide">
          <span>Additional details</span>
          <textarea value={form.details} onChange={(e) => update('details', e.target.value)} placeholder="Size of the space, pets, parking, anything we should know." rows={4} data-testid="input-details" />
        </label>
      </div>

      {error && <p className="form-error" role="alert" data-testid="status-form-error">{error}</p>}

      <div className="form-submit-row">
        <button type="submit" className="button button-primary" data-testid="button-submit-booking">
          Book Your Cleaning <ArrowUpRight size={17} strokeWidth={2} />
        </button>
        <span>We respond personally.<br />No automatic booking is made.</span>
      </div>
      {!compact && (
        <p className="form-footnote">Prefer email? Reach us at {EMAIL} and include your details there.</p>
      )}
    </form>
  );
}

