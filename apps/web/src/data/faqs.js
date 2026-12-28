import { buildCheckout, getOffer, rupees } from '@/data/offers.js';
import { WHATSAPP_DISPLAY } from '@/lib/whatsapp.js';

// Answers come from the approved change brief and pricing catalogue.

export const FAQ_GST = { q: 'Are prices inclusive of GST?', a: 'Yes. Every price on this site includes 18% GST.' };

export const FAQ_CONTRACT = {
  q: 'Is there a contract?',
  a: 'Monthly services run month to month after any minimum term, with 30 days’ notice to stop.'
};

export const FAQ_START = {
  q: 'How do I start after paying?',
  a: `Send your payment screenshot on WhatsApp to ${WHATSAPP_DISPLAY}. We start as soon as it arrives.`
};

export const PRICING_FAQS = [
  FAQ_GST,
  {
    q: 'What is ad spend?',
    a: 'It is the money you pay straight to Google or Meta to show your ads. It is separate from our fee.'
  },
  FAQ_CONTRACT,
  {
    q: 'How do payments work?',
    a: 'One-time work is 50% before kickoff and 50% before go-live. Monthly fees are paid in advance on the 1st.'
  },
  FAQ_START,
  { q: 'Do you give refunds?', a: 'Please read our', link: { to: '/refund-policy', label: 'refund policy.' } }
];

const paidToday = (offer) => {
  const amount = offer.existingCheckout ? offer.oneTime || offer.monthly : buildCheckout(offer.id).total;
  return `${offer.tier ? `${offer.tier}: ` : ''}${rupees(amount)}`;
};

/** 3 to 5 questions for a service page, built from its offers. */
export const serviceFaqs = (service) => {
  const offers = service.offers.map(getOffer);
  const separately = [...new Set(offers.flatMap((o) => o.separately || []))];
  const timing = offers
    .map((o) => `${o.tier && offers.length > 1 ? `${o.tier}: ` : ''}${o.delivery}`)
    .filter((text, i, all) => all.findIndex((t) => t.endsWith(offers[i].delivery)) === i || offers.length === 1);

  return [
    {
      q: 'How long does it take?',
      a: `${timing.join('. ')}. The clock starts once you’ve sent the access and content we ask for, not on the day of payment.`
    },
    separately.length > 0 && { q: 'What do I pay separately?', a: `${separately.join('. ')}.` },
    {
      q: 'What do I pay today?',
      a: `${offers.map(paidToday).join('. ')}, incl. GST. The checkout page shows the full breakdown before you pay.`
    },
    offers.some((o) => o.monthly) && FAQ_CONTRACT,
    FAQ_START
  ].filter(Boolean);
};
