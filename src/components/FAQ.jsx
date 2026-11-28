import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import Reveal from './ui/Reveal';
import WhatsAppIcon from './ui/WhatsAppIcon';
import { faqs } from '../data/content';
import { buildWhatsAppUrl } from '../utils/whatsapp';

function FaqItem({ item, index, open, onToggle }) {
  const buttonId = `faq-button-${index}`;
  const panelId = `faq-panel-${index}`;
  return (
    <div className="border-b border-line">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-[18px] font-medium text-ink transition-colors hover:text-brand-700"
        >
          {item.q}
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors ${
              open ? 'border-accent-500 bg-accent-500 text-white' : 'border-line text-ink'
            }`}
          >
            {open ? <Minus className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="min-h-0 overflow-hidden" aria-hidden={!open}>
          <p className="max-w-2xl pb-6 pr-12 leading-relaxed text-ink-soft">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y">
      <div className="container-x grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
        <Reveal variant="left" className="lg:sticky lg:top-32 lg:self-start">
          <p className="kicker">FAQ</p>
          <h2 id="faq-title" className="section-title mt-4">
            Questions, <span className="accent-serif text-accent-600">answered.</span>
          </h2>
          <p className="section-lead">
            Common questions about our healthcare programs. For fees, duration and admissions, our team will
            share the latest details.
          </p>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 font-semibold text-brand-700 underline-offset-4 hover:underline"
          >
            <WhatsAppIcon className="h-5 w-5 text-whatsapp-dark" /> Ask us on WhatsApp
          </a>
        </Reveal>

        <Reveal variant="right" className="border-t border-line">
          {faqs.map((item, i) => (
            <FaqItem
              key={item.q}
              item={item}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
