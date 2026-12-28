import { getOffer } from '@/data/offers.js';
import { getService } from '@/data/services.js';
import { INDUSTRY_CONTENT } from '@/data/industries.js';

// `wa.me` requires the international number with no '+' or spaces.
export const WHATSAPP_PHONE = '918595113841';
export const WHATSAPP_DISPLAY = '+91 85951 13841';
export const BOOK_CALL_PATH = '/contact?action=schedule';

const GREETING = 'Hi Web2Sales, ';

/** The prefilled message for a page, so Nitin knows what the person was viewing. */
export const whatsappMessage = (pathname = '/', search = '') => {
  const [section, slug] = pathname.split('/').filter(Boolean);

  if (section === 'checkout' && slug === 'thank-you') {
    const offer = getOffer(new URLSearchParams(search).get('offer') || '');
    return `${GREETING}I’ve paid for ${offer ? offer.name : 'my service'}. Here is my payment screenshot.`;
  }
  if (section === 'industries' && slug === 'healthcare') {
    return `${GREETING}I run a clinic and want to know about the Clinic Growth Package.`;
  }
  if (section === 'industries' && Object.hasOwn(INDUSTRY_CONTENT, slug || '')) {
    return GREETING + INDUSTRY_CONTENT[slug].whatsapp;
  }
  if (section === 'services' && getService(slug || '')) {
    return `${GREETING}I’m interested in ${getService(slug).name}.`;
  }
  if (section === 'pricing') return `${GREETING}I have a question about your prices.`;
  return `${GREETING}I’d like to chat about growing my business online.`;
};

export const whatsappUrl = (pathname, search) =>
  `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(whatsappMessage(pathname, search))}`;

/**
 * Sends a Google Analytics event for every WhatsApp and Book a free call click,
 * with the page it happened on. Listens once for the whole site, so new buttons
 * are tracked without extra code. Returns the clean-up function.
 */
export const trackContactClicks = () => {
  const onClick = (event) => {
    const link = event.target.closest?.('a[href]');
    if (!link || typeof window.gtag !== 'function') return;
    const href = link.getAttribute('href');
    const name = href.includes('wa.me/')
      ? 'whatsapp_click'
      : href.includes('action=schedule')
        ? 'book_call_click'
        : null;
    if (!name) return;
    window.gtag('event', name, {
      page_path: window.location.pathname,
      link_text: (link.innerText || link.getAttribute('aria-label') || '').trim().slice(0, 80)
    });
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
};
