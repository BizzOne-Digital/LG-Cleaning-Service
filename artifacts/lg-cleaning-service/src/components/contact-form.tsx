import { useState, type FormEvent } from 'react';
import { ArrowRight, Check } from 'lucide-react';

interface ContactValues {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const initialContact: ContactValues = { name: '', email: '', phone: '', message: '' };

/**
 * Simple contact enquiry form. Like the booking form, submission resolves
 * locally; swap the `submit` body for an API call when a backend exists.
 */
export function ContactForm() {
  const [form, setForm] = useState<ContactValues>(initialContact);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const update = (field: keyof ContactValues, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please add your name, email, and a short message.');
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
      <div className="form-success form-success-compact" data-testid="status-message-sent">
        <span className="success-icon"><Check size={24} /></span>
        <p className="eyebrow">Message sent</p>
        <h3>Thanks, {form.name.split(' ')[0]}.</h3>
        <p>Your message is on its way to LG Cleaning Service. We will get back to you as soon as we can.</p>
        <button
          type="button"
          className="text-link text-button"
          onClick={() => { setForm(initialContact); setSubmitted(false); }}
        >
          Send another message <ArrowRight size={16} />
        </button>
      </div>
    );
  }

  return (
    <form className="request-form request-form-compact" onSubmit={submit} noValidate data-testid="form-contact">
      <div className="form-grid">
        <label className="field">
          <span>Name <b>*</b></span>
          <input value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" autoComplete="name" data-testid="input-contact-name" required />
        </label>
        <label className="field">
          <span>Email <b>*</b></span>
          <input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" autoComplete="email" data-testid="input-contact-email" required />
        </label>
        <label className="field field-wide">
          <span>Phone</span>
          <input type="tel" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+1 337 000 0000" autoComplete="tel" data-testid="input-contact-phone" />
        </label>
        <label className="field field-wide">
          <span>Message <b>*</b></span>
          <textarea value={form.message} onChange={(e) => update('message', e.target.value)} placeholder="How can we help?" rows={5} data-testid="input-contact-message" required />
        </label>
      </div>
      {error && <p className="form-error" role="alert" data-testid="status-contact-error">{error}</p>}
      <div className="form-submit-row">
        <button type="submit" className="button button-primary" data-testid="button-submit-contact">Send message</button>
      </div>
    </form>
  );
}
