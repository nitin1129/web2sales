/**
 * Every price on the site comes from this file. All amounts are in rupees and
 * INCLUDE 18% GST, as approved in the pricing catalogue (Dec 26, 2026).
 * Don't change a figure without Nitin's approval.
 *
 * Fields:
 *   oneTime / setup / monthly   the amounts shown on the card
 *   from                        show "From ₹…"
 *   minTerm                     minimum term in months
 *   includes                    3 to 5 lines for the pricing card
 *   separately                  costs the client pays at cost
 *   plans                       checkout choices that change what is due today
 *   existingCheckout            one of the 3 original checkouts: charged in full,
 *                               defined in contexts/AuthContext.jsx
 */
export const OFFERS = {
  audit: {
    service: 'website-audit',
    name: 'Website sales and performance audit',
    promise: 'Find out in 5 days why your website isn’t bringing enquiries.',
    oneTime: 2360,
    delivery: '5 days',
    includes: [
      'Speed, mobile, SEO and lead-capture check',
      'Recorded video walkthrough',
      'Prioritised fix list',
      '30-minute call',
      'Fee credited if you buy a website or CRO within 30 days'
    ],
    existingCheckout: true
  },
  website: {
    service: 'lead-generating-website',
    name: 'Lead-generating website, Standard',
    tier: 'Standard',
    promise: 'A fast website that turns visitors into calls and WhatsApp enquiries.',
    oneTime: 14160,
    delivery: '10 days',
    includes: [
      'Mobile-first design, up to 6 pages',
      'Enquiry form, WhatsApp and call buttons, Google Maps',
      'Basic on-page SEO and speed setup',
      'Google Analytics and Search Console',
      '2 revision rounds and 1 month of free care'
    ],
    separately: ['Domain and hosting, billed at cost'],
    existingCheckout: true
  },
  'website-pro': {
    service: 'lead-generating-website',
    name: 'Lead-generating website, Pro',
    tier: 'Pro',
    promise: 'A bigger site with a blog, team profiles and online booking.',
    oneTime: 29500,
    delivery: '21 days',
    includes: [
      'Everything in Standard, up to 12 pages',
      'A blog',
      'Doctor or team profiles and an online booking widget',
      'Copywriting for every page',
      '3 revision rounds'
    ],
    separately: ['Domain and hosting, billed at cost']
  },
  seo: {
    service: 'seo-blog-writing',
    name: 'Monthly SEO blog writing, Starter',
    tier: 'Starter',
    promise: 'Four Google-ready blog posts a month that bring free visitors.',
    monthly: 5900,
    delivery: 'First posts in 7 days',
    includes: [
      '4 posts a month of about 1,000 words',
      'Keyword research',
      'Meta titles and internal links',
      'A cover image for every post'
    ],
    existingCheckout: true
  },
  'seo-growth': {
    service: 'seo-blog-writing',
    name: 'Monthly SEO blog writing, Growth',
    tier: 'Growth',
    promise: 'Eight posts a month, plus fixes to the pages you already have.',
    monthly: 11800,
    delivery: 'First posts in 7 days',
    includes: [
      'Everything in Starter, with 8 posts a month',
      'On-page fixes to 5 existing pages',
      'Monthly keyword ranking report'
    ]
  },
  'google-business-profile': {
    service: 'google-business-profile',
    name: 'Google Business Profile and local SEO',
    promise: 'Show up on Google Maps when people nearby search for you.',
    setup: 3540,
    monthly: 4720,
    priceNote: 'Setup is free with a 6-month commitment',
    delivery: 'Setup in 5 days',
    includes: [
      'Profile claimed or cleaned up, with services, hours and booking link',
      '10 to 15 new photos and 4 posts a month',
      'Replies to every review and question',
      '10 local citations in the first month',
      'Monthly report of calls, direction requests and searches'
    ],
    plans: [
      { id: 'monthly', label: 'Monthly', detail: 'Setup fee applies' },
      {
        id: '6-months',
        label: '6-month commitment',
        detail: 'Setup is free',
        freeSetup: true,
        minTerm: 6
      }
    ]
  },
  'google-meta-ads': {
    service: 'google-meta-ads',
    name: 'Google and Meta ads management',
    promise: 'Ads on Google and Instagram that bring enquiries, with a flat monthly fee.',
    setup: 5900,
    monthly: 8260,
    priceNote: 'Ad spend extra. Covers ad spend up to ₹50,000 a month; 15% of spend above that',
    delivery: 'Live in 7 days',
    includes: [
      'Account and conversion tracking setup',
      '1 Google search campaign and 1 Meta lead campaign',
      '4 ad creatives a month, with ad copy',
      'Weekly bid and budget checks',
      'Monthly report of leads and cost per lead'
    ],
    separately: ['Ad spend, paid straight to Google or Meta']
  },
  'review-management': {
    service: 'review-management',
    name: 'Review management',
    promise: 'More Google reviews after every visit, and a reply to each one.',
    monthly: 2950,
    delivery: 'Live in 5 days',
    includes: [
      'Review-request link and QR card for your reception desk',
      'Review requests by WhatsApp or SMS after each visit',
      'Replies to every Google review within 48 hours',
      'Monthly count of new reviews and average rating'
    ]
  },
  'email-newsletters': {
    service: 'email-newsletters',
    name: 'Email newsletters',
    promise: 'Two newsletters a month that keep customers coming back.',
    setup: 3540,
    monthly: 4720,
    delivery: 'First send in 10 days',
    includes: [
      'Brevo account, sign-up form and double opt-in',
      'A branded template',
      '2 newsletters a month, written and designed',
      'Monthly open and click report'
    ],
    separately: ['A paid Brevo plan, only if your list outgrows the free one']
  },
  'website-maintenance': {
    service: 'website-maintenance',
    name: 'Website care and maintenance',
    promise: 'Backups, updates and small edits, so your site never breaks.',
    monthly: 1770,
    yearly: 17700,
    priceNote: '2 months free when you pay yearly',
    delivery: 'Starts at once',
    includes: [
      'Weekly backups',
      'Plugin, theme and security updates',
      'Uptime checks',
      'Up to 1 hour of content changes a month',
      'Renewal reminders for domain and hosting'
    ],
    separately: ['Domain and hosting renewals'],
    plans: [
      { id: 'monthly', label: 'Monthly', detail: '₹1,770 a month' },
      { id: 'yearly', label: 'Yearly', detail: '₹17,700 a year, 2 months free', yearly: true }
    ]
  },
  'social-media-starter': {
    service: 'social-media-reels',
    name: 'Social media and Reels, Starter',
    tier: 'Starter',
    promise: 'Posts and Reels every week, shot, edited and published for you.',
    monthly: 11800,
    delivery: 'First posts in 7 days',
    includes: [
      '12 posts a month on Instagram and Facebook, 4 of them Reels',
      'Captions and hashtags',
      'Monthly content calendar for your approval',
      'One 2-hour shoot at your place each month'
    ],
    separately: ['Ad boosts']
  },
  'social-media-growth': {
    service: 'social-media-reels',
    name: 'Social media and Reels, Growth',
    tier: 'Growth',
    promise: 'More posts, more Reels, a third platform and replies handled for you.',
    monthly: 21240,
    delivery: 'First posts in 7 days',
    includes: [
      '20 posts a month with 8 Reels',
      'A third platform: YouTube Shorts or LinkedIn',
      'Replies to comments and messages on working days',
      'Monthly performance report',
      'Calendar, captions and monthly shoot, as in Starter'
    ],
    separately: ['Ad boosts']
  },
  'conversion-optimisation': {
    service: 'conversion-optimisation',
    name: 'Conversion rate optimisation',
    promise: 'More enquiries from the visitors you already have.',
    monthly: 11800,
    minTerm: 3,
    delivery: 'First changes in 14 days',
    includes: [
      'Heatmap and analytics setup',
      '2 page or form changes tested each month',
      'Monthly report showing enquiry rate before and after'
    ]
  },
  'ai-chatbot': {
    service: 'ai-chatbot',
    name: 'AI chatbot',
    promise: 'A chatbot that answers questions and collects enquiries day and night.',
    setup: 11800,
    monthly: 2360,
    priceNote: 'Monthly fee covers hosting, updates and up to 1,000 chats',
    delivery: '7 to 10 days',
    includes: [
      'Trained on your services, prices, timings and FAQs',
      'Lead capture to email or Google Sheets',
      'Handover to WhatsApp or a phone call',
      'Monthly chat log review'
    ]
  },
  'whatsapp-booking': {
    service: 'whatsapp-booking',
    name: 'WhatsApp booking and reminders',
    promise: 'Patients and customers book on WhatsApp and get reminders automatically.',
    setup: 17700,
    monthly: 2950,
    delivery: '10 to 14 days',
    includes: [
      'WhatsApp Business API number, and green-tick application where eligible',
      'Booking flow with doctor, date and slot',
      'Confirmation, 24-hour and 2-hour reminders',
      'Post-visit follow-up and review request',
      'A Google Sheet or dashboard of bookings'
    ],
    separately: ['The WhatsApp platform plan and Meta’s message fees, paid at cost']
  },
  logo: {
    service: 'branding-graphics',
    name: 'Branding: logo',
    tier: 'Logo',
    promise: 'A logo that makes you look as good as you are.',
    oneTime: 8850,
    delivery: '7 days',
    includes: ['3 concepts', '2 revision rounds', 'Final files in PNG, SVG and PDF']
  },
  'brand-kit': {
    service: 'branding-graphics',
    name: 'Branding: brand kit',
    tier: 'Brand kit',
    promise: 'Your logo plus everything you need to look consistent everywhere.',
    oneTime: 23600,
    delivery: '14 days',
    includes: [
      'Everything in Logo',
      'Colour palette, fonts and a 1-page brand guide',
      'Business card and letterhead',
      'WhatsApp and Google profile images',
      '10 editable social post templates'
    ]
  },
  'shopify-store': {
    service: 'shopify-store',
    name: 'Shopify store build',
    promise: 'A Shopify store with payments, shipping and GST set up, ready to sell.',
    oneTime: 35400,
    from: true,
    priceNote: 'For up to 50 products; larger catalogues are quoted',
    delivery: '15 to 21 days',
    includes: [
      'Theme setup and branding',
      'Up to 50 products loaded',
      'Payment gateway, shipping and GST settings',
      'WhatsApp and email order alerts',
      'Basic SEO and a training video'
    ],
    separately: ['The Shopify plan and any paid apps']
  },
  'clinic-growth-package': {
    bundle: true,
    href: '/industries/healthcare/clinics',
    name: 'Clinic Growth Package',
    promise: 'Your website, Google listing, WhatsApp booking and reviews, set up and run for you.',
    setup: 29500,
    monthly: 9440,
    minTerm: 6,
    was: { setup: 35400, monthly: 12390 },
    priceNote: 'WhatsApp platform and Meta message fees are paid at cost',
    delivery: '10 to 14 working days',
    includes: [
      'Standard website, up to 6 pages',
      'Google Business Profile setup and monthly care',
      'WhatsApp booking and reminders',
      'Review management',
      'Website care and maintenance'
    ],
    separately: ['WhatsApp platform and Meta message fees, paid at cost', 'Domain and hosting, billed at cost']
  },
  'local-business-starter': {
    bundle: true,
    href: '/industries/local-businesses',
    name: 'Local Business Starter',
    promise: 'A website, a Google listing and a steady flow of reviews.',
    setup: 15340,
    monthly: 6490,
    minTerm: 3,
    was: { setup: 17700, monthly: 7670 },
    delivery: 'Website in 10 days, Google profile in 5 days',
    includes: [
      'Standard website, up to 6 pages',
      'Google Business Profile setup and monthly care',
      'Review management'
    ],
    separately: ['Domain and hosting, billed at cost']
  },
  'growth-retainer': {
    bundle: true,
    href: '/services/brand-and-content',
    name: 'Growth Retainer',
    promise: 'Google, blogs and social media, looked after every month.',
    monthly: 18880,
    minTerm: 3,
    was: { monthly: 22420 },
    delivery: 'First posts in 7 days',
    includes: [
      'Google Business Profile care',
      'SEO blogs Starter: 4 posts a month',
      'Social media Starter: 12 posts a month, 4 of them Reels'
    ],
    separately: ['Ad boosts']
  }
};

Object.entries(OFFERS).forEach(([id, offer]) => {
  offer.id = id;
});

export const getOffer = (id) => (Object.hasOwn(OFFERS, id) ? OFFERS[id] : null);
export const BUNDLE_IDS = ['clinic-growth-package', 'local-business-starter', 'growth-retainer'];
export const STARTER_IDS = ['audit', 'website', 'seo'];

export const checkoutPath = (id) => `/checkout/${id}`;
export const rupees = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

const joinPrice = ({ setup, monthly }) =>
  [setup && `${rupees(setup)} setup`, monthly && `${rupees(monthly)} a month`]
    .filter(Boolean)
    .join(' + ');

/** "₹3,540 setup + ₹4,720 a month", "₹2,360 one-time", "From ₹35,400" … */
export const priceText = (offer) => {
  if (offer.oneTime) return `${offer.from ? 'From ' : ''}${rupees(offer.oneTime)}${offer.from ? '' : ' one-time'}`;
  if (offer.yearly) return `${rupees(offer.monthly)} a month or ${rupees(offer.yearly)} a year`;
  return joinPrice(offer);
};

/** "Bought separately" price for a bundle. */
export const separatePriceText = (offer) => (offer.was ? joinPrice(offer.was) : '');

const GST_RATE = 0.18;

/**
 * What a new checkout charges today: 50% of any one-time or setup fee, plus the
 * first month of any monthly fee (or the full year on a yearly plan). Returns
 * the shape CheckoutPage and initiatePayment expect.
 */
export const buildCheckout = (offerId, planId) => {
  const offer = getOffer(offerId);
  if (!offer || offer.existingCheckout) return null;

  const plan = offer.plans?.find((p) => p.id === planId) || offer.plans?.[0] || null;
  const setup = plan?.freeSetup ? 0 : offer.setup || 0;
  const minTerm = plan?.minTerm || offer.minTerm;
  const dueNow = [];
  const dueLater = [];

  if (offer.oneTime) {
    dueNow.push({ label: `50% of ${rupees(offer.oneTime)}`, amount: offer.oneTime / 2 });
    dueLater.push(`${rupees(offer.oneTime / 2)} before go-live`);
  }
  if (setup) {
    dueNow.push({ label: `50% of ${rupees(setup)} setup`, amount: setup / 2 });
    dueLater.push(`${rupees(setup / 2)} setup balance before go-live`);
  }
  if (plan?.yearly) {
    dueNow.push({ label: 'First year', amount: offer.yearly });
  } else if (offer.monthly) {
    dueNow.push({ label: 'First month', amount: offer.monthly });
    dueLater.push(`${rupees(offer.monthly)} a month, in advance on the 1st`);
  }
  if (minTerm) dueLater.push(`${minTerm}-month minimum, then monthly with 30 days’ notice to stop`);

  const total = dueNow.reduce((sum, row) => sum + row.amount, 0);
  const price = Math.round(total / (1 + GST_RATE));

  return {
    id: offer.id,
    name: plan && plan !== offer.plans[0] ? `${offer.name} (${plan.label})` : offer.name,
    description: offer.promise,
    price,
    gst: total - price,
    total,
    timeline: offer.delivery,
    includes: offer.includes,
    excludes: offer.separately || [],
    priceText: priceText(offer),
    dueNow,
    dueLater,
    plans: offer.plans || null,
    planId: plan?.id || null
  };
};
