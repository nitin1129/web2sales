import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, CalendarClock, MessageCircle } from 'lucide-react';
import { checkoutPath } from '@/data/offers.js';
import { BOOK_CALL_PATH, whatsappUrl } from '@/lib/whatsapp.js';

// The three buttons that repeat across the site. Clicks on the first two are
// tracked site-wide by trackContactClicks() in lib/whatsapp.js.

export const BookCallButton = ({ label = 'Book a free call', className = 'btn-primary', icon = true }) => (
  <Link to={BOOK_CALL_PATH} className={className}>
    {icon && <CalendarClock className="mr-2 h-4 w-4 flex-shrink-0" />}
    {label}
  </Link>
);

export const WhatsAppUsButton = ({ label = 'WhatsApp us', className = 'btn-secondary' }) => {
  const { pathname, search } = useLocation();
  return (
    <a
      href={whatsappUrl(pathname, search)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <MessageCircle className="mr-2 h-4 w-4 flex-shrink-0" />
      {label}
    </a>
  );
};

export const BuyNowButton = ({ offerId, name, className = 'btn-primary' }) => (
  <Link
    to={checkoutPath(offerId)}
    className={className}
    aria-label={name ? `Buy now: ${name}` : undefined}
  >
    Buy now
    <ArrowRight className="ml-2 h-4 w-4 flex-shrink-0" />
  </Link>
);

export const FinalCta = ({
  eyebrow = 'Next step',
  title = 'Ready to get more enquiries?',
  copy = 'Tell us about your business on a free call, or message us on WhatsApp. No obligation.',
  bookLabel
}) => (
  <section className="pb-24 lg:pb-32">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="dark-section rounded-[2.5rem] px-6 py-14 sm:px-12 lg:px-16 text-center">
        <span className="eyebrow-light">{eyebrow}</span>
        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight max-w-3xl mx-auto">
          {title}
        </h2>
        <p className="mt-5 text-slate-300 leading-relaxed max-w-2xl mx-auto">{copy}</p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <BookCallButton label={bookLabel} />
          <WhatsAppUsButton className="btn-ghost-light" />
        </div>
      </div>
    </div>
  </section>
);
