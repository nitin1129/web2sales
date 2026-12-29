import { BUNDLE_IDS, buildCheckout, getOffer, priceText, rupees } from '@/data/offers.js';

// What each bundle replaces, as single offers (see the bundle table in the brief).
export const BUNDLE_ITEMS = {
  'clinic-growth-package': [
    'website',
    'google-business-profile',
    'whatsapp-booking',
    'review-management',
    'website-maintenance'
  ],
  'local-business-starter': ['website', 'google-business-profile', 'review-management'],
  'growth-retainer': ['google-business-profile', 'seo', 'social-media-starter']
};

/** Totals for a list of offer ids: one-time and setup, monthly, and due today. */
export const planTotals = (ids) =>
  ids.map(getOffer).reduce(
    (sum, offer) => ({
      once: sum.once + (offer.oneTime || offer.setup || 0),
      monthly: sum.monthly + (offer.monthly || 0),
      // The 3 original checkouts charge in full; the rest take the first payment due.
      today:
        sum.today + (offer.existingCheckout ? offer.oneTime || offer.monthly : buildCheckout(offer.id).total)
    }),
    { once: 0, monthly: 0, today: 0 }
  );

/** The bundle that covers the most of this selection for less, or null. */
export const bestBundle = (ids) => {
  const options = BUNDLE_IDS.filter((id) => BUNDLE_ITEMS[id].every((item) => ids.includes(item))).map((id) => {
    const apart = planTotals(BUNDLE_ITEMS[id]);
    const bundle = getOffer(id);
    return { id, once: apart.once - (bundle.setup || 0), monthly: apart.monthly - bundle.monthly };
  });
  return options.sort((a, b) => BUNDLE_ITEMS[b.id].length - BUNDLE_ITEMS[a.id].length || b.monthly - a.monthly)[0] || null;
};

export const withBundle = (ids, bundleId) => [
  bundleId,
  ...ids.filter((id) => !BUNDLE_ITEMS[bundleId].includes(id))
];

export const planMessage = (ids) => {
  const { once, monthly } = planTotals(ids);
  const lines = ids.map((id) => `• ${getOffer(id).name}: ${priceText(getOffer(id))}`);
  const total = [once && `${rupees(once)} one-time and setup`, monthly && `${rupees(monthly)} a month`]
    .filter(Boolean)
    .join(' + ');
  return `Hi Web2Sales, I’m interested in this plan:\n${lines.join('\n')}\nTotal: ${total}, incl. GST.`;
};
