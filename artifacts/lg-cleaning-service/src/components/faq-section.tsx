import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { SERVICE_AREAS } from '@/lib/business';

const FAQS = [
  {
    q: 'Which areas do you serve?',
    a: `We are based in Lafayette and serve homes and businesses across Acadiana, including ${SERVICE_AREAS.slice(1).join(', ')}. If you are just outside these areas, call us — we may still be able to help.`,
  },
  {
    q: 'Do you clean both homes and businesses?',
    a: 'Yes. LG Cleaning Service handles residential cleaning (homes, deep cleans, recurring visits, move-in/move-out) as well as commercial cleaning (offices, businesses, and scheduled maintenance).',
  },
  {
    q: 'How often can I schedule recurring cleaning?',
    a: 'Weekly, bi-weekly, or monthly — whatever fits your routine. During booking, tell us what you have in mind and we will help you choose a schedule that keeps your space consistently clean.',
  },
  {
    q: 'Do I need to be home during the cleaning?',
    a: 'That is entirely up to you. Many clients go about their day while we work. We will arrange access and any special instructions in whatever way you are most comfortable.',
  },
  {
    q: 'How do I get a quote?',
    a: 'Send a request through our booking form or give us a call at +1 337-255-2900. We follow up personally to talk through your space and confirm the details before anything is scheduled.',
  },
  {
    q: 'What if I need to reschedule?',
    a: 'Life happens — no problem. Reach out as early as you can by phone or email and we will find a new time that works for you.',
  },
];

/** Frequently asked questions, styled with the existing accordion primitive. */
export function FaqSection() {
  return (
    <section className="section">
      <div className="page-width faq-wrap">
        <div className="split-heading">
          <div>
            <p className="eyebrow">FAQ</p>
            <h2>Questions, answered</h2>
          </div>
          <p>Everything you might want to know before booking. Still curious? Just ask.</p>
        </div>
        <Accordion type="single" collapsible className="faq-list">
          {FAQS.map((item) => (
            <AccordionItem key={item.q} value={item.q}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent className="faq-answer">{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
